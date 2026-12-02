import { defineLesson } from '../../schema';

/**
 * The budget: one year's taxes against one year's spending. A surplus when
 * taxes are more, a deficit when spending is more, and the debt as every
 * deficit not yet repaid, added up.
 *
 * The one distinction this lesson exists for: the deficit is a flow (per
 * year), the debt is a stock (the total so far). A smaller deficit still adds
 * to the debt. The primary balance (everything except interest) is introduced
 * because it shows how much of a deficit is the past's borrowing.
 *
 * Amounts are in euros, never as a share of national income, which the
 * intermediate block introduces.
 */
export const surplusDeficitAndDebtLesson = defineLesson({
  id: 'surplus-deficit-and-debt',
  title: 'Surplus, Deficit and Debt',
  subtitle: 'The deficit is one year’s gap. The debt is all the gaps not yet repaid, added up.',
  icon: '⚖️',
  difficulty: 'intro',
  estimatedMinutes: 8,
  hearts: 4,
  challenges: [
    // ---- Olivia and Breno warm-ups ------------------------------------------
    {
      id: 'olivia-pocket-money-gap',
      type: 'multiple_choice',
      speaker: 'olivia',
      kids: true,
      xp: 10,
      tags: ['government', 'deficit'],
      prompt:
        'Olivia gets €20 of pocket money this month, but she spends €25 on a concert ticket. She borrows the other €5 from her brother. What is her deficit this month?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'five', label: '€5' },
        {
          id: 'twenty-five',
          label: '€25',
          feedback: '€25 is what she spent. The deficit is only the part her pocket money did not cover: €25 − €20.',
        },
        {
          id: 'twenty',
          label: '€20',
          feedback: '€20 is what she had. The deficit is what she spent beyond it.',
        },
        {
          id: 'zero',
          label: '€0, because her brother paid',
          feedback: 'Her brother lent it, so she still owes it. Borrowing covers a deficit; it does not make it go away.',
        },
      ],
      correctOptionId: 'five',
      explanation:
        'A deficit is the gap when you spend more than comes in. Olivia’s gap is €5, and she covers it by borrowing.',
    },
    {
      id: 'olivia-gaps-add-up',
      type: 'multiple_choice',
      speaker: 'olivia',
      kids: true,
      xp: 10,
      tags: ['government', 'deficit', 'debt'],
      prompt:
        'Olivia does the same for three months: €5 short each month, borrowed from her brother each time. She has not paid any of it back. How much does she owe him now?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'fifteen', label: '€15' },
        {
          id: 'five',
          label: '€5',
          feedback: '€5 is one month’s gap. Each month adds another €5 to what she owes.',
        },
        {
          id: 'seventy-five',
          label: '€75',
          feedback: '€75 is what she spent in three months. She only borrowed the part her pocket money did not cover.',
        },
        {
          id: 'zero',
          label: '€0, because a new month starts fresh',
          feedback: 'Pocket money starts fresh each month. What she owes does not.',
        },
      ],
      correctOptionId: 'fifteen',
      explanation:
        'Each month’s gap is a deficit. What she owes is her debt: all the deficits added up, minus anything paid back. Three gaps of €5 make a debt of €15.',
    },
    {
      id: 'breno-town-surplus',
      type: 'multiple_choice',
      speaker: 'breno',
      kids: true,
      xp: 10,
      tags: ['government', 'surplus'],
      prompt:
        'This year Breno’s town collected €100,000 in taxes and spent €90,000. What does the town have, and what can it do with it?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'surplus', label: 'A €10,000 surplus, which it can use to pay back some of its debt' },
        {
          id: 'deficit',
          label: 'A €10,000 deficit, so it must borrow',
          feedback: 'It collected more than it spent, so it has money left over. That is the opposite of a deficit.',
        },
        {
          id: 'debt',
          label: 'A €90,000 debt',
          feedback: 'It paid for everything it spent with taxes. Nothing had to be borrowed this year.',
        },
        {
          id: 'nothing',
          label: 'Nothing, because a town must spend all its taxes',
          feedback: 'It does not have to. Money left over can go towards paying back what it borrowed in earlier years.',
        },
      ],
      correctOptionId: 'surplus',
      explanation:
        'When taxes are more than spending, the town has a surplus. It can keep it for later or use it to pay back old debt.',
    },
    {
      id: 'breno-budget-words',
      type: 'concept_match',
      speaker: 'breno',
      kids: true,
      xp: 10,
      tags: ['government', 'budget'],
      prompt: 'Breno explains the town’s budget to Olivia. Match each word to what it means.',
      instructions: 'Pick a word, then its meaning',
      pairs: [
        { id: 'budget', term: 'Budget', definition: 'The plan for one year: what comes in and what goes out' },
        { id: 'surplus', term: 'Surplus', definition: 'More came in than went out this year' },
        { id: 'deficit', term: 'Deficit', definition: 'More went out than came in this year' },
        { id: 'debt', term: 'Debt', definition: 'Everything borrowed so far and not yet paid back' },
      ],
      explanation:
        'Surplus and deficit are about one year. Debt is the total so far. A deficit this year adds to the debt; a surplus can make it smaller.',
    },
    // ---- The budget ---------------------------------------------------------
    {
      id: 'mc-debt-next-year',
      type: 'multiple_choice',
      tags: ['government', 'deficit', 'debt'],
      xp: 15,
      prompt:
        'A government owes €200 billion. This year it collects €90 billion in taxes and spends €96 billion. About how much will it owe at the end of the year?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'two-oh-six', label: '€206 billion' },
        {
          id: 'one-ninety-four',
          label: '€194 billion',
          feedback: 'It spent more than it collected, so it had to borrow the €6 billion gap. Debt goes up, not down.',
        },
        {
          id: 'two-hundred',
          label: '€200 billion',
          feedback: 'The €6 billion it spent beyond its taxes had to come from somewhere: it borrowed it, so the debt grows.',
        },
        {
          id: 'two-ninety-six',
          label: '€296 billion',
          feedback: 'Only the gap is borrowed. The €90 billion of spending covered by taxes adds nothing to the debt.',
        },
      ],
      correctOptionId: 'two-oh-six',
      explanation:
        'The deficit is €96 billion − €90 billion = €6 billion. It is borrowed, so it is added to the debt: €200 billion + €6 billion = €206 billion.',
    },
    {
      id: 'mc-smaller-deficit-still-adds',
      type: 'multiple_choice',
      tags: ['government', 'deficit', 'debt'],
      xp: 15,
      prompt:
        'A minister announces: “We cut the deficit from €10 billion last year to €4 billion this year.” What happened to the debt this year?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'grew-slower', label: 'It still grew by €4 billion, only more slowly' },
        {
          id: 'fell-six',
          label: 'It fell by €6 billion, the size of the cut',
          feedback: 'The deficit fell by €6 billion. The debt still went up, because there was still a deficit to borrow.',
        },
        {
          id: 'fell-four',
          label: 'It fell by €4 billion',
          feedback: 'A deficit is borrowed, so it adds to the debt. Only a surplus can make the debt smaller.',
        },
        {
          id: 'unchanged',
          label: 'It stayed the same as last year',
          feedback: 'It would stay the same only with a balanced budget. A €4 billion deficit adds €4 billion.',
        },
      ],
      correctOptionId: 'grew-slower',
      explanation:
        'This is the most common mix-up in the news. The deficit is a flow: one year’s gap. The debt is a stock: the total. A smaller deficit means the debt grows more slowly, not that it shrinks.',
    },
    {
      id: 'mc-primary-balance',
      type: 'multiple_choice',
      tags: ['government', 'deficit', 'interest'],
      xp: 15,
      prompt:
        'A government collects €80 billion in taxes. It spends €78 billion on everything except interest, and €5 billion on interest on its old debt. What is its balance this year?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'deficit-three',
          label: 'A €3 billion deficit, although it spends less than it collects on everything else',
        },
        {
          id: 'surplus-two',
          label: 'A €2 billion surplus, because it spends less than it collects',
          feedback:
            'Without interest it would have a €2 billion surplus, which is called a primary surplus. But interest has to be paid too.',
        },
        {
          id: 'deficit-five',
          label: 'A €5 billion deficit, the same as the interest',
          feedback: 'The interest is €5 billion, but €2 billion of it is covered by taxes left over from everything else.',
        },
        {
          id: 'balanced',
          label: 'Balanced, because interest does not count',
          feedback: 'Interest counts. It is paid with real money, and if taxes do not cover it, it is borrowed.',
        },
      ],
      correctOptionId: 'deficit-three',
      explanation:
        'Total spending is €78 billion + €5 billion = €83 billion, against €80 billion of taxes: a €3 billion deficit. Leave interest out and there is a €2 billion primary surplus. The whole deficit comes from paying for what was borrowed in the past.',
    },
    {
      id: 'order-deficit-to-debt',
      type: 'order_flow',
      tags: ['government', 'deficit', 'debt', 'bonds'],
      xp: 15,
      prompt: 'Put in order how one year’s deficit becomes part of the debt, and then costs more the year after.',
      instructions: 'Drag the steps into order',
      events: [
        { id: 'gap', label: 'Spending is more than taxes', detail: 'This year’s budget has a deficit' },
        { id: 'sell', label: 'The government sells bonds', detail: 'Savers and banks lend it the gap' },
        { id: 'add', label: 'The bonds join the debt', detail: 'The total owed grows by the deficit' },
        { id: 'interest', label: 'Interest is due on them', detail: 'Next year’s spending includes more interest' },
      ],
      correctOrder: ['gap', 'sell', 'add', 'interest'],
      explanation:
        'A deficit is covered by borrowing, the borrowing is added to the debt, and the debt pays interest, which becomes part of the next budget. That loop is why old deficits show up in new budgets.',
    },
  ],
  keyTakeaways: [
    'A surplus or a deficit is one year’s gap between taxes and spending.',
    'The debt is every deficit not yet repaid, added up.',
    'A smaller deficit still makes the debt bigger. Only a surplus makes it smaller.',
    'The primary balance leaves out interest; it shows what this year costs on its own.',
    'Today’s deficit becomes tomorrow’s interest.',
  ],
});
