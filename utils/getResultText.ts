import type { PlacementOutcome } from '@/lib/placementQuizData';
import {
  PLACEMENT_TOTAL_QUESTIONS,
  crmSummaryFromPlacement,
} from '@/lib/placementQuizData';
import {
  PLACEMENT_TOTAL_QUESTIONS as PLACEMENT_V3_TOTAL_QUESTIONS,
  crmSummaryFromPlacement as crmSummaryFromPlacementV3,
} from '@/lib/placementQuizDataV3';

/** Текст одним рядком у поле результату CRM */
export function getResultTextForCRM(
  score: number,
  outcome?: PlacementOutcome | string,
  testVersion?: number | string
): string {
  if (Number(testVersion) === 3) {
    const max = PLACEMENT_V3_TOTAL_QUESTIONS;
    const summary = crmSummaryFromPlacementV3(score, outcome);
    return `Placement Level Up: ${score}/${max} — ${summary}`;
  }

  const max = PLACEMENT_TOTAL_QUESTIONS;
  const summary = crmSummaryFromPlacement(score, outcome);
  return `Placement Level Up (B1/B2/C1): ${score}/${max} — ${summary}`;
}
