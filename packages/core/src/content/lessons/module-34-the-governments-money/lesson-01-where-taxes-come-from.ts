import { defineLesson } from '../../schema';

/**
 * Where the government's money comes from, and where it goes. Taxes on what
 * people earn, on what they buy and on wages for pensions; spending on wages,
 * purchases, transfers and interest.
 *
 * The idea carried over from What Is Economics?: taxes move money, but what
 * they really move is a share of what people produce, from private use to
 * public use. A transfer such as a pension buys nothing itself; it moves
 * spending power from one group to another.
 */
export const whereTaxesComeFromLesson = defineLesson({
  id: 'where-taxes-come-from',
  title: 'Where the Government’s Money Comes From',
  subtitle: 'Taxes on what people earn, buy and are paid, and what the government spends them on.',
  icon: '🧾',
  difficulty: 'intro',
  estimatedMinutes: 8,
  hearts: 4,
  challenges: [
    // ---- Olivia and Breno warm-ups ------------------------------------------
    {
      id: 'olivia-who-pays-for-the-library',
      type: 'multiple_choice',
      speaker: 'olivia',
      kids: true,
      xp: 10,
      tags: ['government', 'taxes'],
      prompt:
        'Olivia borrows books from the town library for free. The librarian still gets paid, and the lights stay on. Who pays for it?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'everyone', label: 'Everyone in the country, through the taxes they pay' },
        {
          id: 'librarian',
          label: 'The librarian pays for it out of her own pocket',
          feedback: 'The librarian is paid to work there. She does not pay for the library herself.',
        },
        {
          id: 'free',
          label: 'Nobody: books and lights are free',
          feedback:
            'They are free for Olivia, but someone wrote, printed and delivered the books, and someone makes the electricity. All of them get paid.',
        },
        {
          id: 'readers',
          label: 'Only the people who borrow the books',
          feedback:
            'Olivia borrows books and pays nothing at the desk. The library is paid for by everybody, readers or not.',
        },
      ],
      correctOptionId: 'everyone',
      explanation:
        'Libraries, schools, roads and hospitals are paid for with taxes: money that everybody has to pay to the government, which then pays for things the whole country uses.',
    },
    {
      id: 'breno-four-taxes',
      type: 'concept_match',
      speaker: 'breno',
      kids: true,
      xp: 10,
      tags: ['government', 'taxes'],
      prompt: 'Breno pays several different taxes. Match each tax to the moment he pays it.',
      instructions: 'Pick a tax, then its moment',
      pairs: [
        {
          id: 'income',
          term: 'Income tax',
          definition: 'Once a year, a slice of what Breno earned from the shop',
        },
        {
          id: 'vat',
          term: 'VAT',
          definition: 'A part of the price of every guitar Breno sells',
        },
        {
          id: 'social',
          term: 'Social contributions',
          definition: 'A slice of his helper’s wages, set aside for pensions',
        },
        {
          id: 'property',
          term: 'Property tax',
          definition: 'Every year, because Breno owns the shop building',
        },
      ],
      explanation:
        'Governments tax what people earn (income tax), what they buy (VAT), wages (social contributions, which mostly pay for pensions) and what they own (property tax).',
    },
    {
      id: 'olivia-vat-on-strings',
      type: 'multiple_choice',
      speaker: 'olivia',
      kids: true,
      xp: 10,
      tags: ['government', 'taxes', 'percentages'],
      prompt:
        'Olivia pays €12.30 for guitar strings. That price already includes 23% VAT on top of Breno’s price of €10. How much of what she paid goes to the government?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'two-thirty', label: '€2.30' },
        {
          id: 'two-eighty-three',
          label: '€2.83',
          feedback:
            'That is 23% of €12.30. But the 23% was added to Breno’s €10, not to the final price. 23% of €10 is €2.30.',
        },
        {
          id: 'ten',
          label: '€10',
          feedback: 'The €10 is Breno’s price, which he keeps. The tax is the part added on top.',
        },
        {
          id: 'nothing',
          label: '€0, because Olivia is a child',
          feedback: 'VAT is in the price, so anyone who buys the strings pays it, whatever their age.',
        },
      ],
      correctOptionId: 'two-thirty',
      explanation:
        'Breno’s price is €10. VAT of 23% adds €2.30, so Olivia pays €12.30. Breno keeps the €10 and sends the €2.30 to the government.',
    },
    {
      id: 'breno-not-from-taxes',
      type: 'multiple_choice',
      speaker: 'breno',
      kids: true,
      xp: 10,
      tags: ['government', 'spending'],
      prompt: 'Which of these is NOT paid for with taxes?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'amp', label: 'Breno’s new amp for the shop' },
        {
          id: 'teacher',
          label: 'The wages of Olivia’s music teacher at school',
          feedback: 'Olivia goes to a state school, so her teacher is paid by the government, with taxes.',
        },
        {
          id: 'road',
          label: 'Fixing the road outside the shop',
          feedback: 'Roads are built and repaired by the government, with taxes.',
        },
        {
          id: 'pension',
          label: 'The pension of Olivia’s grandmother',
          feedback:
            'State pensions are paid by the government, mostly from the social contributions taken from people’s wages.',
        },
      ],
      correctOptionId: 'amp',
      explanation:
        'Breno’s amp is his own business, so he pays for it himself. Schools, roads and pensions are paid by the government, with money from taxes.',
    },
    // ---- Taxes and spending -------------------------------------------------
    {
      id: 'match-spending',
      type: 'concept_match',
      tags: ['government', 'spending'],
      xp: 15,
      prompt: 'Governments spend on four main kinds of thing. Match each kind of spending to an example.',
      instructions: 'Pick a kind of spending, then its example',
      pairs: [
        {
          id: 'transfers',
          term: 'Transfers',
          definition: 'Pensions and unemployment benefits, paid with nothing bought in return',
        },
        {
          id: 'wages',
          term: 'Public wages',
          definition: 'The pay of teachers, nurses, judges and police officers',
        },
        {
          id: 'purchases',
          term: 'Purchases and investment',
          definition: 'Medicines for hospitals, new trains, a bridge',
        },
        {
          id: 'interest',
          term: 'Interest',
          definition: 'Payments to the people and banks that lent the government money',
        },
      ],
      explanation:
        'In most European countries, transfers (above all pensions) are the biggest item. Wages and purchases pay for the services the government runs itself. Interest pays for what was borrowed in the past.',
    },
    {
      id: 'mc-transfer-buys-nothing',
      type: 'multiple_choice',
      tags: ['government', 'spending', 'money-vs-wealth'],
      xp: 15,
      prompt:
        'The government pays €1 billion to build a bridge, and €1 billion in pensions. What is the difference?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'transfer',
          label: 'The bridge buys something produced. A pension moves spending power from taxpayers to pensioners',
        },
        {
          id: 'none',
          label: 'There is none: both are €1 billion of government spending, so they do the same thing',
          feedback:
            'The amount is the same, but only the bridge pays people to produce something. The pension lets pensioners buy what others produce.',
        },
        {
          id: 'wasted',
          label: 'The pension is wasted money, because nobody works for it',
          feedback:
            'Most pensioners worked and paid contributions for decades. A transfer is not waste; it just buys nothing itself, and the pensioners do the buying.',
        },
        {
          id: 'bridge-free',
          label: 'The bridge costs nothing, because the government owns the land',
          feedback:
            'Owning the land does not pay the builders, the steel or the concrete. The bridge costs its €1 billion.',
        },
      ],
      correctOptionId: 'transfer',
      explanation:
        'Spending comes in two kinds. Wages and purchases pay people to produce something: a lesson, an operation, a bridge. Transfers such as pensions and benefits buy nothing themselves; they move money from one group to another, who then spend it.',
    },
    {
      id: 'mc-who-pays-vat',
      type: 'multiple_choice',
      speaker: 'breno',
      tags: ['government', 'taxes'],
      xp: 15,
      prompt:
        'Every three months, Breno sends the VAT on his sales to the tax office. Who pays that VAT, in the way the tax is designed?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'customers',
          label: 'His customers, in the prices they pay. Breno collects it and passes it on',
        },
        {
          id: 'breno',
          label: 'Breno, out of his own profit, because he sends it',
          feedback:
            'Breno sends the money, but the VAT was added to his prices and paid by his customers. He is the collector.',
        },
        {
          id: 'suppliers',
          label: 'The factory that made the guitars, since it sold them first',
          feedback:
            'The factory charges VAT to Breno, and Breno gets that back when he files his own VAT. The tax ends up with the last buyer.',
        },
        {
          id: 'nobody',
          label: 'Nobody: it is a bookkeeping entry that cancels out',
          feedback: 'It does not cancel out. The government collects real money, paid inside the price of everything sold.',
        },
      ],
      correctOptionId: 'customers',
      explanation:
        'VAT is designed to be paid by the final buyer. Each business adds it to its prices, collects it and passes it on, minus the VAT it paid on its own purchases. Who really bears a tax also depends on whether prices can rise, but the design is that the customer pays.',
    },
    {
      id: 'mc-what-taxes-move',
      type: 'multiple_choice',
      tags: ['government', 'taxes', 'money-vs-wealth'],
      xp: 15,
      prompt:
        'Taxes take money from people and businesses. In the language of the first module, what do they really move?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'production',
          label: 'A share of what people produce, from private use to public use',
        },
        {
          id: 'money-only',
          label: 'Only money: nothing real changes hands',
          feedback:
            'Money is the claim, but the claim is on real things. A nurse paid with taxes spends her days caring for patients instead of doing something else.',
        },
        {
          id: 'gold',
          label: 'Gold, kept by the government to back the money',
          feedback: 'Taxes are paid in euros, not gold, and euros are not backed by gold.',
        },
        {
          id: 'nothing',
          label: 'Nothing: the money just goes back into the economy',
          feedback:
            'It does go back, but to different people, for different things. That change of who decides is exactly what taxes do.',
        },
      ],
      correctOptionId: 'production',
      explanation:
        'Money is a claim on what people produce. When the government taxes and then spends, it decides how some of that work is used: more nurses and roads, less of what taxpayers would have bought for themselves.',
    },
  ],
  keyTakeaways: [
    'Governments tax what people earn, buy, are paid and own.',
    'VAT is added to prices: shops collect it, buyers pay it.',
    'Spending goes on wages, purchases, transfers such as pensions, and interest.',
    'A transfer buys nothing itself: it moves spending power between people.',
    'Taxes move a share of what people produce from private use to public use.',
  ],
});
