import { NextResponse } from 'next/server';
import { google } from 'googleapis';
import path from 'path';
import fs from 'fs';
import { getResultTextForCRM } from '@/utils/getResultText';

// Отримуємо ID таблиці з змінних оточення
const SPREADSHEET_ID = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
// Використовуємо перший лист (gid=0)
const SHEET_NAME = 'Sheet1';

interface SaveDataRequest {
  formData?: {
    name: string;
    phone: string;
    telegram: string;
    instagram: string;
  };
  answers: Record<number, string>; // questionId -> answer value
  score?: number; // Результат тесту
  /** completed | failed_step_1 | … для CRM / аналітики */
  outcome?: string;
  testVersion?: number;
  leadId?: number; // ID ліда з CRM
  utmParams?: {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_content?: string;
    utm_term?: string;
  };
}

export async function POST(request: Request) {
  try {
    if (!SPREADSHEET_ID) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'GOOGLE_SHEETS_SPREADSHEET_ID is not configured' 
        },
        { status: 500 }
      );
    }

    const body: SaveDataRequest = await request.json();
    const { formData, answers, score, outcome, leadId, utmParams, testVersion } = body;
    const isV3 = Number(testVersion) === 3;
    const questionCount = isV3 ? 32 : 30;

    // Логування для дебагу
    console.log('[Sheets Save API] Request received:', {
      hasFormData: !!formData,
      formDataName: formData?.name,
      formDataPhone: formData?.phone,
      score,
      leadId,
      utmParams,
      willCreateLead: !leadId && formData && (formData.name || formData.phone) && typeof score === 'number',
    });

    // Отримуємо дані з CRM, якщо є leadId
    let crmData: {
      leadId?: number;
      name?: string;
      phone?: string;
      email?: string;
    } = {};

    if (leadId) {
      try {
        const CRM_API_KEY = process.env.CRM_API_KEY;
        if (CRM_API_KEY) {
          const crmResponse = await fetch(
            `https://openapi.keycrm.app/v1/pipelines/cards/${leadId}?include=contact.client,products.offer,manager,status,payments,custom_fields`,
            {
              headers: {
                Authorization: `Bearer ${CRM_API_KEY}`,
                Accept: 'application/json',
              },
            }
          );

          if (crmResponse.ok) {
            const crmLeadData = await crmResponse.json();
            crmData.leadId = leadId;
            
            // Отримуємо контактні дані
            const contact = crmLeadData.contact;
            if (contact) {
              crmData.name = contact.name || '';
              crmData.phone = contact.phone?.[0]?.value || '';
              crmData.email = contact.email?.[0]?.value || '';
            }
          }
        }
      } catch (error) {
        console.error('Error fetching CRM data:', error);
        // Продовжуємо навіть якщо не вдалося отримати дані з CRM
      }
    }

    // Завантажуємо credentials
    const credentialsPath = path.join(process.cwd(), 'credentials.json');
    const credentials = JSON.parse(fs.readFileSync(credentialsPath, 'utf8'));

    // Авторизуємося
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // Отримуємо інформацію про листи, щоб знайти правильну назву
    const spreadsheetInfo = await sheets.spreadsheets.get({
      spreadsheetId: SPREADSHEET_ID,
    });

    // Знаходимо перший лист (gid=0)
    const firstSheet = spreadsheetInfo.data.sheets?.[0];
    const actualSheetName = firstSheet?.properties?.title || 'Sheet1';

    // Формуємо рядок даних
    // Використовуємо дані з CRM, якщо є, інакше дані з форми
    const row: (string | undefined)[] = [
      crmData.leadId ? crmData.leadId.toString() : '', // A: ID в CRM
      crmData.name || formData?.name || '', // B: Ім'я (з CRM або форми)
      crmData.phone || formData?.phone || '', // C: Телефон (з CRM або форми)
      formData?.telegram || '', // D: Telegram (тільки з форми)
      formData?.instagram || '', // E: Instagram (тільки з форми)
      crmData.email || '', // F: Email (тільки з CRM)
    ];

    // Старий тест: 30 питань (G-AJ). Новий тест v3: 32 питання (G-AL).
    for (let i = 1; i <= questionCount; i++) {
      row.push(answers[i] || '');
    }

    // Результат і outcome одразу після відповідей
    row.push(score !== undefined ? score.toString() : '');
    row.push(outcome || '');

    const appendResponse = await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: isV3 ? `${actualSheetName}!A:AN` : `${actualSheetName}!A:AL`,
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [row],
      },
    });

    // Форматуємо персональні дані як жирний текст
    if (formData) {
      const updatedRange = appendResponse.data.updates?.updatedRange;
      if (updatedRange) {
        // Отримуємо номер рядка з updatedRange (наприклад, "Sheet1!A2:Z2")
        const rowMatch = updatedRange.match(/(\d+)/);
        if (rowMatch) {
          const rowNumber = parseInt(rowMatch[1], 10);
          
          // Форматуємо колонки B, C, D, E (персональні дані) як жирний текст
          const requests = [];
          if (formData.name) {
            requests.push({
              repeatCell: {
                range: {
                  sheetId: firstSheet?.properties?.sheetId,
                  startRowIndex: rowNumber - 1,
                  endRowIndex: rowNumber,
                  startColumnIndex: 1, // Колонка B
                  endColumnIndex: 2,
                },
                cell: {
                  userEnteredFormat: {
                    textFormat: {
                      bold: true,
                    },
                  },
                },
                fields: 'userEnteredFormat.textFormat.bold',
              },
            });
          }
          if (formData.phone) {
            requests.push({
              repeatCell: {
                range: {
                  sheetId: firstSheet?.properties?.sheetId,
                  startRowIndex: rowNumber - 1,
                  endRowIndex: rowNumber,
                  startColumnIndex: 2, // Колонка C
                  endColumnIndex: 3,
                },
                cell: {
                  userEnteredFormat: {
                    textFormat: {
                      bold: true,
                    },
                  },
                },
                fields: 'userEnteredFormat.textFormat.bold',
              },
            });
          }
          if (formData.telegram) {
            requests.push({
              repeatCell: {
                range: {
                  sheetId: firstSheet?.properties?.sheetId,
                  startRowIndex: rowNumber - 1,
                  endRowIndex: rowNumber,
                  startColumnIndex: 3, // Колонка D
                  endColumnIndex: 4,
                },
                cell: {
                  userEnteredFormat: {
                    textFormat: {
                      bold: true,
                    },
                  },
                },
                fields: 'userEnteredFormat.textFormat.bold',
              },
            });
          }
          if (formData.instagram) {
            requests.push({
              repeatCell: {
                range: {
                  sheetId: firstSheet?.properties?.sheetId,
                  startRowIndex: rowNumber - 1,
                  endRowIndex: rowNumber,
                  startColumnIndex: 4, // Колонка E
                  endColumnIndex: 5,
                },
                cell: {
                  userEnteredFormat: {
                    textFormat: {
                      bold: true,
                    },
                  },
                },
                fields: 'userEnteredFormat.textFormat.bold',
              },
            });
          }
          // Форматуємо колонку з email (колонка F) як жирний текст
          if (crmData.email) {
            requests.push({
              repeatCell: {
                range: {
                  sheetId: firstSheet?.properties?.sheetId,
                  startRowIndex: rowNumber - 1,
                  endRowIndex: rowNumber,
                  startColumnIndex: 5, // Колонка F (Email)
                  endColumnIndex: 6,
                },
                cell: {
                  userEnteredFormat: {
                    textFormat: {
                      bold: true,
                    },
                  },
                },
                fields: 'userEnteredFormat.textFormat.bold',
              },
            });
          }
          // Старий тест: бал у AK (36). Новий тест: бал у AM (38).
          if (score !== undefined) {
            const scoreColumnIndex = isV3 ? 38 : 36;
            requests.push({
              repeatCell: {
                range: {
                  sheetId: firstSheet?.properties?.sheetId,
                  startRowIndex: rowNumber - 1,
                  endRowIndex: rowNumber,
                  startColumnIndex: scoreColumnIndex,
                  endColumnIndex: scoreColumnIndex + 1,
                },
                cell: {
                  userEnteredFormat: {
                    textFormat: {
                      bold: true,
                    },
                  },
                },
                fields: 'userEnteredFormat.textFormat.bold',
              },
            });
          }
          // Форматуємо колонку з ID в CRM (колонка A) як жирний текст
          if (crmData.leadId) {
            requests.push({
              repeatCell: {
                range: {
                  sheetId: firstSheet?.properties?.sheetId,
                  startRowIndex: rowNumber - 1,
                  endRowIndex: rowNumber,
                  startColumnIndex: 0, // Колонка A (ID в CRM)
                  endColumnIndex: 1,
                },
                cell: {
                  userEnteredFormat: {
                    textFormat: {
                      bold: true,
                    },
                  },
                },
                fields: 'userEnteredFormat.textFormat.bold',
              },
            });
          }

          if (requests.length > 0) {
            await sheets.spreadsheets.batchUpdate({
              spreadsheetId: SPREADSHEET_ID,
              requestBody: {
                requests,
              },
            });
          }
        }
      }
    }

    // Якщо це новий користувач (немає leadId), є форма та результат тесту,
    // створюємо нового ліда в KeyCRM.
    const hasValidFormData =
      !!formData && !!(formData.name?.trim() || formData.phone?.trim());
    if (!leadId && hasValidFormData && typeof score === 'number') {
      try {
        // Лог для дебагу створення ліда в CRM
        console.log('[CRM] Creating new lead from test form', {
          hasFormData: !!formData,
          formDataName: formData?.name,
          formDataPhone: formData?.phone,
          score,
          leadId,
        });

        const CRM_API_KEY = process.env.CRM_API_KEY;
        if (CRM_API_KEY) {
          const crmHeaders = {
            Authorization: `Bearer ${CRM_API_KEY}`,
            Accept: 'application/json',
            'Content-Type': 'application/json',
          };

          const resultText = getResultTextForCRM(score, outcome, testVersion);

          // Level Up 8: pipeline 29, статус "Новий" = 526
          const placementPipelineId = parseInt(
            process.env.CRM_PLACEMENT_FORM_PIPELINE_ID || '29',
            10
          );
          const placementStatusNewId = parseInt(
            process.env.CRM_PLACEMENT_FORM_STATUS_NEW_ID || '526',
            10
          );

          const basePayload: Record<string, unknown> = {
            title: formData.name || 'Лід з тесту',
            source_id: 32,
            contact: {
              full_name: formData.name || '',
              phone: formData.phone || '',
            },
            custom_fields: [
              {
                uuid: 'LD_1026',
                value: resultText,
              },
            ],
          };

          // Додаємо UTM безпосередньо на верхньому рівні
          if (utmParams) {
            if (utmParams.utm_source) basePayload.utm_source = utmParams.utm_source;
            if (utmParams.utm_medium) basePayload.utm_medium = utmParams.utm_medium;
            if (utmParams.utm_campaign) basePayload.utm_campaign = utmParams.utm_campaign;
            if (utmParams.utm_content) basePayload.utm_content = utmParams.utm_content;
            if (utmParams.utm_term) basePayload.utm_term = utmParams.utm_term;
          }

          const payloadAttempts: Record<string, unknown>[] = [
            {
              ...basePayload,
              pipeline_id: placementPipelineId,
              status_id: placementStatusNewId,
            },
          ];

          let leadCreated = false;
          for (let i = 0; i < payloadAttempts.length; i++) {
            const attemptPayload = payloadAttempts[i];
            console.log(
              `[CRM] Create attempt ${i + 1}/${payloadAttempts.length}:`,
              JSON.stringify(attemptPayload, null, 2)
            );

            const crmResponse = await fetch('https://openapi.keycrm.app/v1/pipelines/cards', {
              method: 'POST',
              headers: crmHeaders,
              body: JSON.stringify(attemptPayload),
            });

            if (crmResponse.ok) {
              const data = await crmResponse.json().catch(() => null);
              console.log('[CRM] Lead created successfully from test form', data);
              leadCreated = true;
              break;
            }

            const errorText = await crmResponse.text().catch(() => '');
            console.error(
              `[CRM] Lead create attempt ${i + 1} failed:`,
              crmResponse.status,
              errorText
            );
          }

          if (!leadCreated) {
            console.error('[CRM] All lead create attempts failed');
          }
        } else {
          console.error('[CRM] CRM_API_KEY is not configured on server, lead not created');
        }
      } catch (error) {
        console.error('Error creating CRM lead:', error);
        // Не блокуємо користувача, якщо CRM недоступний
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Data saved successfully',
    });
  } catch (error: any) {
    console.error('Error saving data:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Failed to save data' 
      },
      { status: 500 }
    );
  }
}
