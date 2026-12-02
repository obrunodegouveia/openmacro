import { defineLesson } from '../../schema';

/**
 * The map. Before the first idea, the five things the whole course explains,
 * in the order each one needs the one before it:
 *
 *   1. The economy and scarcity: what we produce, with what, and how living
 *      standards rise.
 *   2. Money as a technology: why a number on a screen is accepted for real
 *      work, and what happens when it stops holding its value.
 *   3. The banking business: balance sheets, interest, and loans that create
 *      deposits.
 *   4. The central bank and monetary policy: the banks' bank, and the price of
 *      borrowing.
 *   5. The government: fiscal policy and debt.
 *
 * Everything else in the course (credit cycles, exchange rates, history, gold,
 * stablecoins, CBDCs, Bitcoin) builds on these five, which is why those are
 * compared only once the mechanics are known.
 *
 * One distinction is taught here on purpose because it runs through the whole
 * course: a loan creates money and debt at once, but no new wealth until
 * something is produced with it.
 *
 * It also says what a learner needs to bring: percentages, nothing more. The
 * two-column list of what someone owns and owes is taught by the course.
 */
export const whatThisCourseExplainsLesson = defineLesson({
  id: 'what-this-course-explains',
  title: 'What This Course Explains',
  subtitle:
    'Five questions, in the order you need them: the economy, money, banks, the central bank and the government.',
  icon: '🗺️',
  difficulty: 'intro',
  estimatedMinutes: 8,
  hearts: 4,
  challenges: [
    // ---- Olivia and Breno warm-ups ------------------------------------------
    // The same five topics, met in one afternoon at Breno's music shop.
    {
      id: 'olivia-before-money',
      type: 'multiple_choice',
      speaker: 'olivia',
      kids: true,
      xp: 10,
      tags: ['basics', 'course-map', 'scarcity'],
      prompt:
        'Olivia wants to understand where money comes from. This course starts somewhere else first. Where?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'scarcity',
          label: 'With what people make, and why there is never enough of it',
        },
        {
          id: 'coins',
          label: 'With how coins are made and stamped at the mint',
          feedback:
            'Coins are a tiny part of money today, and they come later. First you need to know what money is used to buy.',
        },
        {
          id: 'bitcoin',
          label: 'With Bitcoin, because it is the newest kind of money',
          feedback:
            'Bitcoin comes near the end. To judge any money, old or new, you first need to know how ordinary money and banks work.',
        },
        {
          id: 'rich',
          label: 'With the quickest ways to get rich from your savings',
          feedback:
            'This course explains how money works for everybody. Getting rich is not one of its lessons.',
        },
      ],
      correctOptionId: 'scarcity',
      explanation:
        'Money is a way of getting things people make: food, guitars, concerts, houses. So the course starts with those things, and with the fact that there is never enough of everything for everyone.',
    },
    {
      id: 'breno-one-afternoon',
      type: 'concept_match',
      speaker: 'breno',
      kids: true,
      xp: 10,
      tags: ['basics', 'course-map'],
      prompt:
        'One afternoon at Breno’s music shop touches all five topics of this course. Match each topic to its moment.',
      instructions: 'Pick a topic, then its moment',
      pairs: [
        {
          id: 'economy',
          term: 'The economy',
          definition: 'Breno spends his Saturday fixing guitars instead of resting',
        },
        {
          id: 'money',
          term: 'Money',
          definition: 'Olivia pays for new strings by tapping her card',
        },
        {
          id: 'bank',
          term: 'Banks',
          definition: 'The bank lends Breno €2,000 for a new amp',
        },
        {
          id: 'central-bank',
          term: 'The central bank',
          definition: 'Borrowing gets dearer for every shop in town at once',
        },
        {
          id: 'government',
          term: 'The government',
          definition: 'Breno pays his taxes and the town repairs the road outside',
        },
      ],
      explanation:
        'Five topics, and all of them were in one afternoon in one shop. The course takes them one at a time, in this order, because each one needs the one before it.',
    },
    {
      id: 'breno-order',
      type: 'order_flow',
      speaker: 'breno',
      kids: true,
      xp: 10,
      tags: ['basics', 'course-map'],
      prompt:
        'Breno says: “You can’t understand a bank before you understand money.” Put the five topics in the order this course teaches them.',
      instructions: 'Drag the topics into order',
      events: [
        { id: 'economy', label: 'The economy', detail: 'What people make, and why there is never enough' },
        { id: 'money', label: 'Money', detail: 'The tool people use to swap their work' },
        { id: 'banks', label: 'Banks', detail: 'Businesses that keep money and lend it' },
        { id: 'central-bank', label: 'The central bank', detail: 'The bank for banks, which sets the price of borrowing' },
        { id: 'government', label: 'The government', detail: 'Taxes, spending and borrowing for everyone' },
      ],
      correctOrder: ['economy', 'money', 'banks', 'central-bank', 'government'],
      explanation:
        'Money is a tool for swapping what people make, so the economy comes first. A bank deals in money, so money comes before banks. The central bank is the bank for banks. And the government borrows from banks and savers, so it comes last.',
    },
    {
      id: 'olivia-what-you-need',
      type: 'multiple_choice',
      speaker: 'olivia',
      kids: true,
      xp: 10,
      tags: ['basics', 'course-map'],
      prompt: 'Olivia is 12. What does she need to know already to follow this course?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'percent', label: 'How to work out a percentage, like 10% off a €20 set of strings' },
        {
          id: 'bank-job',
          label: 'How a bank works on the inside',
          feedback: 'That is what the course teaches her. She does not need to know it before she starts.',
        },
        {
          id: 'savings',
          label: 'She needs a lot of savings first',
          feedback: 'She needs no money at all to learn how money works. Her €20 for strings is plenty of example.',
        },
        {
          id: 'grown-up',
          label: 'Nothing yet: she has to wait until she is a grown-up',
          feedback: 'Money is something she already uses every week. That makes it a good time to learn how it works.',
        },
      ],
      correctOptionId: 'percent',
      explanation:
        'Ten percent of €20 is €2. If Olivia can work that out, she can follow the whole course. Everything else is explained the first time it comes up.',
    },
    // ---- The map ------------------------------------------------------------
    {
      id: 'match-five-questions',
      type: 'concept_match',
      tags: ['basics', 'course-map'],
      xp: 15,
      prompt:
        'The whole course answers five questions. Match each topic to the question it answers.',
      instructions: 'Pick a topic, then its question',
      pairs: [
        {
          id: 'economy',
          term: 'The economy and scarcity',
          definition: 'What do we produce, with what, and how do living standards rise?',
        },
        {
          id: 'money',
          term: 'Money as a technology',
          definition: 'Why do people accept a number on a screen in return for real work?',
        },
        {
          id: 'banking',
          term: 'The banking business',
          definition: 'How does a bank earn its living, and where do deposits come from?',
        },
        {
          id: 'monetary',
          term: 'The central bank and monetary policy',
          definition: 'Who sets the price of borrowing, and what are they aiming at?',
        },
        {
          id: 'fiscal',
          term: 'Fiscal policy and public debt',
          definition: 'How does a government pay for what it spends, and what does its debt cost?',
        },
      ],
      explanation:
        'Each question needs the answer before it. You cannot say whether money holds its value without knowing what it buys. You cannot follow a bank without knowing what money is. The central bank is the bank for banks. A government’s debt is held by banks and savers, and the interest it pays moves with the central bank’s rate.',
    },
    {
      id: 'mc-why-start-with-scarcity',
      type: 'multiple_choice',
      tags: ['basics', 'course-map', 'money-vs-wealth'],
      xp: 15,
      prompt:
        'This is a course about money. Why does it start with scarcity and production, not with money?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'claim',
          label: 'Money is a claim on things people produce, so you need to know what is produced before you can judge the money',
        },
        {
          id: 'tradition',
          label: 'Every economics textbook starts that way, so it is a tradition',
          feedback:
            'Many do, but that is not a reason. The reason is mechanical: a euro is only worth what it can buy, and what it can buy has to be made by someone.',
        },
        {
          id: 'money-is-wealth',
          label: 'Because money and wealth are the same thing, so studying one is studying the other',
          feedback:
            'They are not the same, and this is the mistake the course is built to prevent. Printing more money does not make more food, houses or guitars.',
        },
        {
          id: 'easier',
          label: 'Because production is easier, so it is a gentle warm-up',
          feedback:
            'It is not easier: why some countries produce far more per hour than others is one of the hardest questions in economics. It comes first because everything else depends on it.',
        },
      ],
      correctOptionId: 'claim',
      explanation:
        'Real wealth is what people produce: food, homes, machines, services. Money is a claim on that wealth. Living standards rise when people produce more per hour of work (productivity), not when there is more money. Keeping those two apart is the first thing the course asks of you.',
    },
    {
      id: 'mc-loan-money-not-wealth',
      type: 'multiple_choice',
      speaker: 'breno',
      tags: ['basics', 'course-map', 'money-vs-wealth', 'lending'],
      xp: 15,
      prompt:
        'The bank lends Breno €10,000 for recording equipment by adding €10,000 to his account. Right after the loan, before he buys anything, what has changed?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'money-and-debt',
          label: 'There is €10,000 more money and €10,000 more debt, but no new wealth yet',
        },
        {
          id: 'richer',
          label: 'The economy is €10,000 richer',
          feedback:
            'Breno has €10,000 more in his account, but he also owes €10,000. Nothing new has been made yet. Wealth grows when the equipment is built and used to record music people pay for.',
        },
        {
          id: 'savers',
          label: 'The bank moved €10,000 out of other customers’ accounts into Breno’s',
          feedback:
            'Nobody else’s balance went down. The bank wrote a new deposit for Breno and a new loan on its own books at the same moment. How that works is the banking part of the course.',
        },
        {
          id: 'nothing',
          label: 'Nothing has changed until he spends it',
          feedback:
            'Something has changed: Breno’s account shows €10,000 more, and he owes the bank €10,000. What has not changed yet is how much is produced.',
        },
      ],
      correctOptionId: 'money-and-debt',
      explanation:
        'A bank loan creates money and debt at the same moment. Whether it also creates wealth depends on what happens next: equipment that records music people pay for is new wealth, and a loan spent on things that already exist is not. The course comes back to this again and again.',
    },
    {
      id: 'match-headlines',
      type: 'concept_match',
      tags: ['basics', 'course-map', 'news'],
      xp: 15,
      prompt:
        'By the end of the course you should be able to place any money headline. Try it now: match each topic to its headline.',
      instructions: 'Pick a topic, then its headline',
      pairs: [
        {
          id: 'productivity',
          term: 'Production',
          definition: '“Output per hour worked rose 2% this year”',
        },
        {
          id: 'digital-euro',
          term: 'Forms of money',
          definition: '“Shops will have to accept a digital euro”',
        },
        {
          id: 'bank-profits',
          term: 'Bank profits',
          definition: '“Bank profits jump as loan rates rise faster than savings rates”',
        },
        {
          id: 'ecb',
          term: 'The price of borrowing',
          definition: '“The ECB raises its deposit rate to 2.5%”',
        },
        {
          id: 'bonds',
          term: 'Government debt',
          definition: '“The government sells €5 billion of 10-year bonds to cover its deficit”',
        },
      ],
      explanation:
        'Output per hour is productivity, the source of rising living standards. A digital euro is a new form of money. A bank earns the difference between what it charges and what it pays. The ECB sets the price of borrowing. A bond is how a government borrows, and its deficit is what it spends beyond what it collects in taxes.',
    },
    {
      id: 'mc-what-you-need',
      type: 'multiple_choice',
      tags: ['basics', 'course-map'],
      xp: 15,
      prompt: 'What do you need to bring to follow this course?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'percentages',
          label: 'Percentages. The course teaches everything else',
        },
        {
          id: 'degree',
          label: 'A degree in economics, finance or accounting',
          feedback:
            'No. Every term is explained the first time it is used, starting from scarcity.',
        },
        {
          id: 'calculus',
          label: 'Algebra and calculus',
          feedback:
            'Neither. The hardest sums in the course are percentages and adding up two columns.',
        },
        {
          id: 'investments',
          label: 'Some savings or investments of your own',
          feedback:
            'You do not need to own anything. The course explains how money works; it does not tell anyone what to buy.',
        },
      ],
      correctOptionId: 'percentages',
      explanation:
        'If you can work out 5% of €200, you can follow the course. The one tool it adds is the balance sheet: a two-column list of what someone owns and what they owe. It is taught for a person first, then used for a bank, a central bank and a government.',
    },
    {
      id: 'mc-alternatives-later',
      type: 'multiple_choice',
      tags: ['basics', 'course-map', 'monetary-systems'],
      xp: 15,
      prompt:
        'Gold, the euro, stablecoins, a digital euro, Bitcoin: the course compares them only after the five topics. Why?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'mechanics-first',
          label: 'You need the mechanics first: who issues it, whose debt it is, who can create more',
        },
        {
          id: 'unimportant',
          label: 'Because they are not important enough for beginners',
          feedback:
            'They are important, which is why they get their own modules. They come later so they can be judged with the same tools.',
        },
        {
          id: 'one-is-best',
          label: 'Because the course has already decided which one is best',
          feedback:
            'It has not. It gives you the questions to ask of any system, and the answers differ: each has benefits, limits and risks.',
        },
        {
          id: 'history',
          label: 'Because history is less useful than economic theory',
          feedback:
            'History is useful, as examples of how a mechanism works. It comes after the mechanism so that the example has something to show.',
        },
      ],
      correctOptionId: 'mechanics-first',
      explanation:
        'A gold standard, a stablecoin and a central bank digital currency work at different levels: some are whole monetary systems, others are new ways to make payments in an existing currency. You can only compare them once you know what a deposit is, what a central bank does and what a government owes.',
    },
  ],
  keyTakeaways: [
    'The course answers five questions, in order: the economy, money, banks, the central bank and the government.',
    'Each topic needs the one before it.',
    'Money is a claim on what people produce. A loan creates money and debt, not wealth.',
    'All you need is percentages. The course teaches the balance sheet.',
    'Gold, digital euros and Bitcoin come last, so you can judge them with the same tools.',
  ],
});
