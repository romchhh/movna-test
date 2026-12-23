/** Placement test: 32 questions, score-based result bands. */

export const PLACEMENT_TOTAL_QUESTIONS = 32;
export const PLACEMENT_STEP_COUNT = 4;

export type QuizOption = { label: string; value: string };

export type Question = {
  id: number;
  text: string;
  options: QuizOption[];
  description?: string;
};

export type QuizStep = {
  stepNumber: number;
  title: string;
  sectionDescription: string;
  questions: Question[];
};

/** Outcome for CRM / results page */
export type PlacementOutcome = 'completed';

const notSure = { label: 'Not sure', value: 'not-sure' };

export const correctAnswers: Record<number, string> = {
  1: 'this-week',
  2: 'did-you-do',
  3: 'water',
  4: 'twice-week',
  5: 'plan-call',
  6: 'theres-cafe',
  7: 'still-lives',
  8: 'used-to',
  9: 'quit',
  10: 'optional',
  11: 'enjoy-cooking',
  12: 'half-price',
  13: 'had-cut',
  14: 'no-time',
  15: 'reliable',
  16: 'not-at-all',
  17: 'paused-to-talk',
  18: 'planned-didnt',
  19: 'denied',
  20: 'didnt-tell',
  21: 'must-have',
  22: 'closed',
  23: 'didnt-take-job',
  24: 'or-problem',
  25: 'trying-remember',
  26: 'despite-rain',
  27: 'no-idea',
  28: 'almost-certain',
  29: 'joined',
  30: 'had-asked',
  31: 'cooked-anyway',
  32: 'might-have',
};

export const placementSteps: QuizStep[] = [
  {
    stepNumber: 1,
    title: '',
    sectionDescription: '',
    questions: [
      {
        id: 1,
        text: "Що це означає?\nI'm working from home this week.",
        options: [
          { label: 'Я завжди працюю з дому', value: 'always-home' },
          { label: 'Я працюю з дому саме цього тижня', value: 'this-week' },
          { label: 'Я працювала з дому минулого тижня', value: 'last-week' },
          notSure,
        ],
      },
      {
        id: 2,
        text: 'Ви запитуєте подругу про вчорашній день. Який варіант звучить правильно?',
        options: [
          { label: 'What you did yesterday?', value: 'what-you-did' },
          { label: 'What did you did yesterday?', value: 'did-you-did' },
          { label: 'What did you do yesterday?', value: 'did-you-do' },
          notSure,
        ],
      },
      {
        id: 3,
        text: "Що запропонувати другові, який так каже?\nI'm so thirsty!",
        options: [
          { label: 'A glass of water', value: 'water' },
          { label: 'A sandwich', value: 'sandwich' },
          { label: 'A warm blanket', value: 'blanket' },
          notSure,
        ],
      },
      {
        id: 4,
        text: 'Яка відповідь підходить до запитання?\nHow often do you go to the gym?',
        options: [
          { label: 'For two hours.', value: 'two-hours' },
          { label: 'Twice a week.', value: 'twice-week' },
          { label: 'Since January.', value: 'since-january' },
          notSure,
        ],
      },
      {
        id: 5,
        text: "Що це означає?\nI'm going to call my sister tonight.",
        options: [
          { label: 'Я планую їй зателефонувати', value: 'plan-call' },
          { label: 'Я вже їй зателефонувала', value: 'already-called' },
          { label: 'Я саме зараз їй телефоную', value: 'calling-now' },
          notSure,
        ],
      },
      {
        id: 6,
        text: "Як сказати «На моїй вулиці є нова кав'ярня»?",
        options: [
          { label: 'On my street has a new café.', value: 'street-has' },
          { label: 'On my street is new café.', value: 'street-is' },
          { label: "There's a new café on my street.", value: 'theres-cafe' },
          notSure,
        ],
      },
    ],
  },
  {
    stepNumber: 2,
    title: '',
    sectionDescription: '',
    questions: [
      {
        id: 7,
        text: "Що ми можемо зрозуміти про людину, яка так говорить?\nI've lived in Lviv for five years.",
        options: [
          { label: 'Вона й досі живе у Львові', value: 'still-lives' },
          { label: 'Вона жила у Львові, але переїхала', value: 'moved' },
          { label: "Вона переїде до Львова через п'ять років", value: 'will-move' },
          notSure,
        ],
      },
      {
        id: 8,
        text: 'Що це означає?\nI used to drink three coffees a day.',
        options: [
          { label: 'Я звикла пити три кави на день', value: 'habit-now' },
          { label: 'Раніше я пила три кави на день, а тепер ні', value: 'used-to' },
          { label: 'Я щодня використовую три порції кави', value: 'use-three' },
          notSure,
        ],
      },
      {
        id: 9,
        text: 'Людина вирішила піти з роботи. Як сказати, що вона сама звільнилася?',
        options: [
          { label: 'She was fired.', value: 'fired' },
          { label: 'She quit.', value: 'quit' },
          { label: 'She got promoted.', value: 'promoted' },
          notSure,
        ],
      },
      {
        id: 10,
        text: "Що мається на увазі?\nYou don't have to come to the meeting.",
        options: [
          { label: 'Приходити заборонено', value: 'forbidden' },
          { label: 'Краще не приходьте', value: 'better-not' },
          { label: "Можете прийти, але це не обов'язково", value: 'optional' },
          notSure,
        ],
      },
      {
        id: 11,
        text: 'Яке речення звучить природно?',
        options: [
          { label: 'I really enjoy cooking for friends.', value: 'enjoy-cooking' },
          { label: 'I really enjoy to cook for friends.', value: 'enjoy-to-cook' },
          { label: 'I really enjoy cook for friends.', value: 'enjoy-cook' },
          notSure,
        ],
      },
      {
        id: 12,
        text: 'Кросівки коштували 3000 грн, а ви купили їх за 1500. Як про це сказати?',
        options: [
          { label: 'I got a refund on them.', value: 'refund' },
          { label: 'I saved up for them.', value: 'saved-up' },
          { label: 'I got them half price.', value: 'half-price' },
          notSure,
        ],
      },
      {
        id: 13,
        text: 'Що сталося?\nI had my hair cut yesterday.',
        options: [
          { label: 'Я сама себе підстригла', value: 'cut-myself' },
          { label: 'Я збиралась підстригтися, але не встигла', value: 'planned-cut' },
          { label: 'Мене підстригли, наприклад, у салоні', value: 'had-cut' },
          notSure,
        ],
      },
      {
        id: 14,
        text: "Як усе є насправді?\nIf I had more time, I'd learn Spanish.",
        options: [
          { label: 'Часу багато, тож людина вчить іспанську', value: 'has-time' },
          { label: 'Часу бракує, тож людина не вчить іспанську', value: 'no-time' },
          { label: 'Раніше був час, і людина вивчила іспанську', value: 'learned' },
          notSure,
        ],
      },
      {
        id: 15,
        text: 'Яким словом описати людину, яка завжди виконує обіцянки?',
        options: [
          { label: 'Reliable', value: 'reliable' },
          { label: 'Sensitive', value: 'sensitive' },
          { label: 'Selfish', value: 'selfish' },
          notSure,
        ],
      },
      {
        id: 16,
        text: 'Як погодитися на це прохання?\nWould you mind opening the window?',
        options: [
          { label: 'Yes, I would.', value: 'yes-would' },
          { label: 'Not at all.', value: 'not-at-all' },
          { label: 'Yes, I mind.', value: 'yes-mind' },
          notSure,
        ],
      },
    ],
  },
  {
    stepNumber: 3,
    title: '',
    sectionDescription: '',
    questions: [
      {
        id: 17,
        text: 'Що сталося?\nI stopped to talk to Taras.',
        options: [
          { label: 'Людина більше не спілкується з Тарасом', value: 'stopped-talking' },
          { label: 'Людина перервала свої справи, щоб поговорити з Тарасом', value: 'paused-to-talk' },
          { label: 'Людина хотіла поговорити з Тарасом, але не змогла', value: 'couldnt-talk' },
          notSure,
        ],
      },
      {
        id: 18,
        text: 'Що людина має на увазі?\nI was going to call you last night.',
        options: [
          { label: "I planned to call, but I didn't.", value: 'planned-didnt' },
          { label: "I called, but you didn't answer.", value: 'called-no-answer' },
          { label: 'I called later than usual.', value: 'called-later' },
          notSure,
        ],
      },
      {
        id: 19,
        text: 'Як переказати те, що він сказав?\n"It wasn\'t me who broke it!"',
        options: [
          { label: 'He admitted breaking it.', value: 'admitted' },
          { label: 'He denied breaking it.', value: 'denied' },
          { label: 'He regretted breaking it.', value: 'regretted' },
          notSure,
        ],
      },
      {
        id: 20,
        text: 'Що ми розуміємо з цих слів?\nYou should have told me.',
        options: [
          { label: 'Ви сказали, і це було правильно', value: 'told-right' },
          { label: 'Вам треба сказати якнайшвидше', value: 'tell-soon' },
          { label: 'Ви не сказали, і людина цим незадоволена', value: 'didnt-tell' },
          notSure,
        ],
      },
      {
        id: 21,
        text: "Який висновок логічний?\nYour neighbours' lights are off and their car is gone.",
        options: [
          { label: 'They must have gone out.', value: 'must-have' },
          { label: "They can't have gone out.", value: 'cant-have' },
          { label: "They needn't have gone out.", value: 'neednt-have' },
          notSure,
        ],
      },
      {
        id: 22,
        text: 'Що сталося?\nThe café went under last year.',
        options: [
          { label: 'It moved to a smaller place.', value: 'moved-smaller' },
          { label: 'It was sold to a new owner.', value: 'sold' },
          { label: 'It failed and had to close.', value: 'closed' },
          notSure,
        ],
      },
      {
        id: 23,
        text: "Що з цього правда?\nIf I'd taken that job, I'd be living in Prague now.",
        options: [
          { label: 'Людина погодилася на ту роботу й живе у Празі', value: 'took-job' },
          { label: 'Людина ще може погодитися на ту роботу й переїхати', value: 'can-take' },
          { label: 'Людина не погодилася на ту роботу й не живе у Празі', value: 'didnt-take-job' },
          notSure,
        ],
      },
      {
        id: 24,
        text: "Що людина має на увазі?\nYou'd better leave now.",
        options: [
          { label: "You're allowed to leave now if you like.", value: 'allowed' },
          { label: 'Leave now, or there may be a problem.', value: 'or-problem' },
          { label: 'It was better when you left earlier.', value: 'left-earlier' },
          notSure,
        ],
      },
      {
        id: 25,
        text: "Що це означає?\nI've been racking my brains all morning.",
        options: [
          { label: "I've been trying hard to remember something.", value: 'trying-remember' },
          { label: "I've had a terrible headache since I woke up.", value: 'headache' },
          { label: "I've been learning a lot of new things.", value: 'learning' },
          notSure,
        ],
      },
      {
        id: 26,
        text: 'Яке речення звучить природно?',
        options: [
          { label: 'Despite the rain, we went out.', value: 'despite-rain' },
          { label: 'Despite of the rain, we went out.', value: 'despite-of' },
          { label: 'Despite it was raining, we went out.', value: 'despite-it' },
          notSure,
        ],
      },
    ],
  },
  {
    stepNumber: 4,
    title: '',
    sectionDescription: '',
    questions: [
      {
        id: 27,
        text: "Що це означає?\nLittle did she know what was waiting for her.",
        options: [
          { label: 'She knew a few of the details.', value: 'knew-few' },
          { label: 'She had no idea what was coming.', value: 'no-idea' },
          { label: 'She preferred not to find out.', value: 'preferred-not' },
          notSure,
        ],
      },
      {
        id: 28,
        text: 'Що людина думає про запуск?\nThe launch is bound to cause problems.',
        options: [
          { label: 'Problems are almost certain.', value: 'almost-certain' },
          { label: 'Problems have already started.', value: 'already-started' },
          { label: 'Problems are possible but unlikely.', value: 'unlikely' },
          notSure,
        ],
      },
      {
        id: 29,
        text: 'Що вона зробила?\nHalfway through the meeting, Solomiia chimed in.',
        options: [
          { label: 'She left the room quietly.', value: 'left-room' },
          { label: 'She forgot to mute her phone.', value: 'forgot-mute' },
          { label: 'She joined the conversation.', value: 'joined' },
          notSure,
        ],
      },
      {
        id: 30,
        text: 'Яке речення стосується минулого?',
        options: [
          { label: "I'd rather you told me the truth.", value: 'told-truth' },
          { label: "It's high time we left.", value: 'high-time' },
          { label: "I'd rather you had asked me first.", value: 'had-asked' },
          notSure,
        ],
      },
      {
        id: 31,
        text: "You needn't have cooked.",
        options: [
          { label: 'Ви не готували, бо не було потреби', value: 'didnt-cook' },
          { label: 'Ви приготували їжу, хоча потреби не було', value: 'cooked-anyway' },
          { label: 'Вам не дозволили готувати', value: 'not-allowed' },
          notSure,
        ],
      },
      {
        id: 32,
        text: '"Has she finished the report?" "I\'m not sure."',
        options: [
          { label: 'She might have.', value: 'might-have' },
          { label: 'She might have it.', value: 'might-have-it' },
          { label: 'She might have been.', value: 'might-have-been' },
          notSure,
        ],
      },
    ],
  },
];

export type PlacementRecommendedLevel = 'A1-A2' | 'B1' | 'B2' | 'C1' | 'C1+';

export type PlacementResultBand = {
  min: number;
  max: number;
  rangeLabel: string;
  title: string;
  body: string;
  crmSummary: string;
  level: PlacementRecommendedLevel;
};

export const placementResultBands: PlacementResultBand[] = [
  {
    min: 0,
    max: 3,
    rangeLabel: '0–3 бали',
    title: 'Ваша наступна ціль — міцна база! 🌱',
    body: 'На курсі Level Up зараз може бути заскладно, тому радимо почати із занять у нашій школі. Там ми спокійно, у комфортному темпі збудуємо фундамент, з яким на Level Up буде легко й цікаво.',
    crmSummary: 'рекомендація: почати із занять у школі (міцна база)',
    level: 'A1-A2',
  },
  {
    min: 4,
    max: 12,
    rangeLabel: '4–12 балів',
    title: 'Ваша наступна ціль — впевнений B1! 🎯',
    body: 'Навіть якщо ви інтуїтивно зрозуміли суть багатьох завдань, щоб почуватися максимально впевнено у спілкуванні, варто почати з міцного фундаменту. На курсі B1 ми комфортно, крок за кроком, опануємо необхідну базу: розкладемо по поличках граматику та навчимося використовувати потрібні слова на практиці без вагань.',
    crmSummary: 'рекомендація: Level Up B1',
    level: 'B1',
  },
  {
    min: 13,
    max: 22,
    rangeLabel: '13–22 бали',
    title: 'Ваша наступна ціль — твердий B2! 🚀',
    body: "Настав час структурувати знання, суттєво розширити словниковий запас і почати говорити складнішими конструкціями. Навчання на курсі B2 стане тим самим потужним бустом для вашої англійської, який допоможе подолати мовний бар'єр.",
    crmSummary: 'рекомендація: Level Up B2',
    level: 'B2',
  },
  {
    min: 23,
    max: 29,
    rangeLabel: '23–29 балів',
    title: 'Ваша наступна ціль — C1! 🔥',
    body: 'Ви чудово впоралися з більшістю складних завдань! Настав час опанувати англійську на рівні C1, щоб вільно висловлювати свої думки, володіючи тонкощами advanced-лексики та складними граматичними структурами.',
    crmSummary: 'рекомендація: Level Up C1',
    level: 'C1',
  },
  {
    min: 30,
    max: 32,
    rangeLabel: '30–32 бали',
    title: "Високий пілотаж! Відшліфуємо нюанси разом 💎",
    body: "Ви блискуче пройшли випробування цього тесту! У вас уже впевнена англійська, але немає межі досконалості. Ми зв'яжемося з вами, щоб разом обрати, на чому зосередитися.",
    crmSummary: "рекомендація: високий рівень, зв'язатися для підбору фокусу",
    level: 'C1+',
  },
];

export function resultBandFromScore(score: number): PlacementResultBand {
  const s = Math.max(0, Math.min(PLACEMENT_TOTAL_QUESTIONS, Math.round(score)));
  return (
    placementResultBands.find((band) => s >= band.min && s <= band.max) ||
    placementResultBands[0]
  );
}

export function recommendedLevelFromPlacement(
  score: number,
  _outcome?: PlacementOutcome | string
): PlacementRecommendedLevel {
  return resultBandFromScore(score).level;
}

export function recommendationBodyFromPlacement(
  score: number,
  _outcome?: PlacementOutcome | string
): string {
  const band = resultBandFromScore(score);
  return `${band.title}\n\n${band.body}`;
}

export function crmSummaryFromPlacement(
  score: number,
  _outcome?: PlacementOutcome | string
): string {
  return resultBandFromScore(score).crmSummary;
}

export function allQuestionIds(): number[] {
  const ids: number[] = [];
  placementSteps.forEach((s) => s.questions.forEach((q) => ids.push(q.id)));
  return ids;
}
