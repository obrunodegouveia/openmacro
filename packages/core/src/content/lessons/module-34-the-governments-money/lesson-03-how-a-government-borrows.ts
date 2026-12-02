import { defineLesson } from '../../schema';

/**
 * How a deficit is borrowed: a government bond is a promise to pay a fixed
 * amount of interest every year and the face value back on a set date. It is
 * sold, mostly at auction, to banks that keep or resell it; pension funds,
 * insurers, savers and foreign investors hold the rest.
 *
 * Two mechanics a beginner needs before any headline about bond markets: a
 * bond can be sold before it matures, and when new bonds pay more, the price
 * of old ones falls until their yield matches. Banks hold government bonds
 * because they are easy to sell and the central bank accepts them as
 * collateral.
 */
export const howAGovernmentBorrowsLesson = defineLesson({
  id: 'how-a-government-borrows',
  title: 'How a Government Borrows',
  subtitle: 'A bond is a promise: interest every year, and the money back on a set date.',
  icon: '📜',
  difficulty: 'intro',
  estimatedMinutes: 9,
  hearts: 4,
  challenges: [
    // ---- Olivia and Breno warm-ups ------------------------------------------
    {
      id: 'olivia-the-promise',
      type: 'multiple_choice',
      speaker: 'olivia',
      kids: true,
      xp: 10,
      tags: ['government', 'bonds'],
      prompt:
        'The government needs money now for a new school. It writes a promise: “Lend us €1,000 today. We will pay you €30 every year, and give your €1,000 back in ten years.” What is this promise called?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'bond', label: 'A bond' },
        {
          id: 'tax',
          label: 'A tax',
          feedback: 'A tax has to be paid and is never given back. This money is lent, and it comes back with interest.',
        },
        {
          id: 'gift',
          label: 'A gift',
          feedback: 'A gift is not paid back. Here the lender gets €30 a year and the €1,000 back at the end.',
        },
        {
          id: 'banknote',
          label: 'A banknote',
          feedback: 'Banknotes are made by the central bank and pay no interest. This is a loan to the government.',
        },
      ],
      correctOptionId: 'bond',
      explanation:
        'A bond is how a government borrows: a written promise to pay interest every year and the money back on a set date.',
    },
    {
      id: 'breno-bond-interest',
      type: 'multiple_choice',
      speaker: 'breno',
      kids: true,
      xp: 10,
      tags: ['government', 'bonds', 'percentages'],
      prompt: 'Breno buys one government bond for €1,000. It pays 3% interest a year. How much does he get each year?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'thirty', label: '€30' },
        {
          id: 'three',
          label: '€3',
          feedback: '€3 is 3% of €100. Breno lent €1,000, so his interest is ten times that.',
        },
        {
          id: 'three-hundred',
          label: '€300',
          feedback: '€300 would be 30%. Three percent of €1,000 is €30.',
        },
        {
          id: 'thousand-thirty',
          label: '€1,030',
          feedback: 'He gets €30 each year. The €1,000 itself comes back only at the end.',
        },
      ],
      correctOptionId: 'thirty',
      explanation:
        'Three percent of €1,000 is €30. He gets €30 every year until the bond ends, and then his €1,000 back.',
    },
    {
      id: 'olivia-who-lends',
      type: 'concept_match',
      speaker: 'olivia',
      kids: true,
      xp: 10,
      tags: ['government', 'bonds'],
      prompt: 'Lots of different people lend money to the government. Match each lender to why it lends.',
      instructions: 'Pick a lender, then its reason',
      pairs: [
        {
          id: 'grandmother',
          term: 'Olivia’s grandmother',
          definition: 'She wants a safe place for her savings that pays a little interest',
        },
        {
          id: 'bank',
          term: 'Breno’s bank',
          definition: 'It keeps spare money in something it can sell quickly',
        },
        {
          id: 'pension-fund',
          term: 'A pension fund',
          definition: 'It needs steady interest to pay pensions for many years',
        },
        {
          id: 'foreign',
          term: 'An investor abroad',
          definition: 'It lends to governments in other countries, not only its own',
        },
      ],
      explanation:
        'Savers, banks, pension funds and lenders from other countries all buy government bonds. That is who the government owes its debt to.',
    },
    {
      id: 'breno-sell-early',
      type: 'multiple_choice',
      speaker: 'breno',
      kids: true,
      xp: 10,
      tags: ['government', 'bonds'],
      prompt:
        'Two years after buying his ten-year bond, Breno needs his money back to fix the shop roof. What can he do?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'sell', label: 'Sell the bond to someone else, who gets the rest of the interest' },
        {
          id: 'wait',
          label: 'Nothing: he has to wait eight more years',
          feedback: 'He does not have to wait. Government bonds are bought and sold every day.',
        },
        {
          id: 'ask',
          label: 'Ask the government for his money back early',
          feedback: 'The government pays back only on the set date. But Breno can sell the bond to another lender.',
        },
        {
          id: 'tear',
          label: 'Tear it up and get his €1,000 back',
          feedback: 'Then he would lose everything. A bond is worth something because someone else will buy it.',
        },
      ],
      correctOptionId: 'sell',
      explanation:
        'Bonds can be sold before their end date. The buyer pays Breno, then gets the interest and, at the end, the €1,000 from the government.',
    },
    // ---- Bonds --------------------------------------------------------------
    {
      id: 'match-bond-words',
      type: 'concept_match',
      tags: ['government', 'bonds'],
      xp: 15,
      prompt: 'Four words describe every bond. Match each word to what it means.',
      instructions: 'Pick a word, then its meaning',
      pairs: [
        { id: 'face', term: 'Face value', definition: 'The amount paid back at the end, such as €1,000' },
        { id: 'coupon', term: 'Coupon', definition: 'The fixed interest paid every year, such as €30' },
        { id: 'maturity', term: 'Maturity', definition: 'The date the face value is paid back' },
        { id: 'yield', term: 'Yield', definition: 'What a buyer earns a year at today’s price, as a percentage' },
      ],
      explanation:
        'Face value, coupon and maturity are written into the bond and never change. The yield depends on what you pay for the bond, so it changes every day the bond is bought and sold.',
    },
    {
      id: 'mc-how-bonds-are-sold',
      type: 'multiple_choice',
      tags: ['government', 'bonds'],
      xp: 15,
      prompt: 'How does a euro-area government usually sell its new bonds?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'auction',
          label: 'Its debt agency sells them, mostly at auctions, to banks that keep or resell them',
        },
        {
          id: 'central-bank',
          label: 'It hands them to its central bank, which pays for them with new money',
          feedback:
            'In the euro area this is forbidden. A central bank may not buy bonds straight from a government. The last lesson explains why.',
        },
        {
          id: 'forced',
          label: 'It makes every citizen buy some, in proportion to their income',
          feedback: 'Nobody is made to buy them. Lenders choose to, at an interest rate they accept.',
        },
        {
          id: 'shops',
          label: 'It sells them in shops, at a fixed price, to whoever walks in',
          feedback:
            'Some countries sell savings certificates to households, but most of the debt is sold to banks and investors at auctions.',
        },
      ],
      correctOptionId: 'auction',
      explanation:
        'Each country has a debt agency (in Portugal, the IGCP). It sells bonds at auctions, or through a group of banks, to banks that keep them or sell them on to pension funds, insurers and investors at home and abroad.',
    },
    {
      id: 'mc-price-and-yield',
      type: 'multiple_choice',
      tags: ['government', 'bonds', 'interest'],
      xp: 15,
      prompt:
        'You own a €1,000 bond that pays €30 a year. Interest rates rise, and new bonds now pay €40 a year on €1,000. What happens to the price of your bond if you sell it?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'falls', label: 'It falls, until a buyer earns about as much as on a new bond' },
        {
          id: 'rises',
          label: 'It rises, because interest rates went up',
          feedback: 'Your bond still pays €30, while new ones pay €40. Nobody pays more for the one that pays less.',
        },
        {
          id: 'same',
          label: 'It stays at €1,000, because that is its face value',
          feedback: 'The €1,000 is paid at maturity. Before then, the price is whatever a buyer will pay today.',
        },
        {
          id: 'zero',
          label: 'It becomes worthless',
          feedback: 'It still pays €30 a year and €1,000 at the end. That is worth something, just less than before.',
        },
      ],
      correctOptionId: 'falls',
      explanation:
        'Bond prices and yields move in opposite directions. When new bonds pay more, old ones are sold for less, so that a buyer of the old bond earns about the same yield. When rates fall, old bonds rise in price.',
    },
    {
      id: 'mc-why-banks-hold-bonds',
      type: 'multiple_choice',
      tags: ['government', 'bonds', 'banking'],
      xp: 15,
      prompt: 'Banks hold a lot of their own government’s bonds. Why?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'liquid',
          label: 'They are easy to sell, and the central bank lends against them',
        },
        {
          id: 'law',
          label: 'The law says a bank must put all its deposits into government bonds',
          feedback:
            'No such law exists. Banks lend most of their money to households and businesses. Bonds are a part of what they hold.',
        },
        {
          id: 'highest',
          label: 'They pay the highest interest rates of anything a bank can buy',
          feedback: 'Usually the opposite: they pay less than loans to businesses, because they are safer.',
        },
        {
          id: 'never-fall',
          label: 'Their price can never fall',
          feedback: 'It can, when interest rates rise, as the last question showed.',
        },
      ],
      correctOptionId: 'liquid',
      explanation:
        'A bank needs things it can turn into cash quickly. Government bonds are bought and sold every day, and the central bank accepts them as collateral for loans. That is also why trouble with a government’s debt quickly becomes trouble for its banks.',
    },
  ],
  keyTakeaways: [
    'A bond is a promise to pay interest every year and the face value back at maturity.',
    'Banks, savers, pension funds and foreign investors lend to governments by buying bonds.',
    'A bond can be sold before maturity, at whatever price a buyer will pay.',
    'When rates rise, old bonds fall in price; when rates fall, they rise.',
    'Banks hold government bonds because they are easy to sell and the central bank lends against them.',
  ],
});
