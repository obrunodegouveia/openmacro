import { defineLesson } from '../../schema';

/**
 * The line between the government and the central bank. A government that
 * could pay its bills with new money would be tempted to, and more money
 * with nothing more produced means higher prices: an inflation tax on
 * everyone who holds the money, which nobody voted for.
 *
 * In the euro area the line is in the EU treaties (Article 123): the ECB and
 * the national central banks may not lend to governments or buy their bonds
 * when they are first sold. They may buy bonds from banks and investors in
 * the market, as monetary policy, which is how the Eurosystem came to hold so
 * many. The intermediate module Debt, Debasement and Capital takes the
 * inflation tax further.
 */
export const whyNotJustPrintItLesson = defineLesson({
  id: 'why-not-just-print-it',
  title: 'Why Not Just Print It?',
  subtitle: 'Why the government cannot pay its bills with new money, and what happens where it does.',
  icon: '🖨️',
  difficulty: 'intro',
  estimatedMinutes: 8,
  hearts: 4,
  challenges: [
    // ---- Olivia and Breno warm-ups ------------------------------------------
    {
      id: 'olivia-why-not-print',
      type: 'multiple_choice',
      speaker: 'olivia',
      kids: true,
      xp: 10,
      tags: ['government', 'inflation', 'money-vs-wealth'],
      prompt: 'Olivia asks: “Why doesn’t the government just print money to pay for everything, instead of taxing people?”',
      instructions: 'Pick the best answer',
      options: [
        { id: 'prices', label: 'There would be more money but not more things, so prices would go up' },
        {
          id: 'paper',
          label: 'Because there is not enough paper to print it on',
          feedback: 'Most money today is numbers in computers, so paper is not the problem.',
        },
        {
          id: 'nothing',
          label: 'It could, and nothing would go wrong',
          feedback: 'Countries that tried it saw prices rise so fast that their money became almost worthless.',
        },
        {
          id: 'secret',
          label: 'Because it is a secret only bankers know',
          feedback: 'It is no secret. Anyone can learn how it works, which is what this lesson is for.',
        },
      ],
      correctOptionId: 'prices',
      explanation:
        'Money is a way of getting things people make. Printing more money does not make more guitars, food or houses, so the same things end up costing more money.',
    },
    {
      id: 'breno-ten-guitars',
      type: 'multiple_choice',
      speaker: 'breno',
      kids: true,
      xp: 10,
      tags: ['government', 'inflation'],
      prompt:
        'Imagine everyone in town suddenly has twice as many euros. Breno still has the same ten guitars in his shop. What happens to the price of his guitars?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'up', label: 'It goes up' },
        {
          id: 'down',
          label: 'It goes down',
          feedback: 'More people can now afford the same ten guitars. When more money chases the same things, prices rise.',
        },
        {
          id: 'same',
          label: 'It stays the same',
          feedback: 'Breno could sell all ten guitars at the old price in an hour. He would soon raise it.',
        },
        {
          id: 'free',
          label: 'Guitars become free',
          feedback: 'Guitars still take work to make, and there are still only ten of them.',
        },
      ],
      correctOptionId: 'up',
      explanation:
        'More money and the same number of guitars means each guitar costs more money. That rise in prices is called inflation.',
    },
    {
      id: 'breno-who-decides',
      type: 'concept_match',
      speaker: 'breno',
      kids: true,
      xp: 10,
      tags: ['government', 'central-bank'],
      prompt: 'Different people decide different things about money. Match each one to what it decides.',
      instructions: 'Pick who decides, then what',
      pairs: [
        { id: 'voters', term: 'Voters', definition: 'Choose the government at elections' },
        { id: 'government', term: 'The government', definition: 'Decides taxes and what to spend them on' },
        { id: 'central-bank', term: 'The central bank', definition: 'Looks after the value of the money' },
        { id: 'banks', term: 'Banks', definition: 'Lend money to people and shops like Breno’s' },
      ],
      explanation:
        'The government spends, and the central bank looks after the money. They are kept apart on purpose, so that the one that spends cannot simply make the money it spends.',
    },
    {
      id: 'olivia-savings-melt',
      type: 'multiple_choice',
      speaker: 'olivia',
      kids: true,
      xp: 10,
      tags: ['government', 'inflation', 'history'],
      prompt:
        'In 2008, Zimbabwe’s government paid its bills by creating more and more money. At the worst point, prices doubled about every day. What happened to people’s savings?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'worthless', label: 'They became almost worthless' },
        {
          id: 'doubled',
          label: 'They doubled every day too',
          feedback: 'The money in savings stayed the same. It was the prices that doubled, so savings bought less and less.',
        },
        {
          id: 'safe',
          label: 'They were safe, because they were in a bank',
          feedback: 'A bank keeps the number safe. It cannot stop that number from buying less each day.',
        },
        {
          id: 'richer',
          label: 'Everyone became rich, because there was so much money',
          feedback: 'There was lots of money, but no more food or shoes. People were poorer, not richer.',
        },
      ],
      correctOptionId: 'worthless',
      explanation:
        'When prices double every day, money saved on Monday buys half as much on Tuesday. Zimbabweans who had saved for years lost almost everything, and people stopped using their own currency.',
    },
    // ---- The line -----------------------------------------------------------
    {
      id: 'mc-ecb-cannot-lend',
      type: 'multiple_choice',
      tags: ['government', 'central-bank', 'euro-area'],
      xp: 15,
      prompt: 'Portugal needs €2 billion. Can the Banco de Portugal or the ECB lend it, or buy its new bonds at the auction?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'forbidden', label: 'No. The EU treaties forbid central banks to lend to governments' },
        {
          id: 'yes',
          label: 'Yes, that is what central banks are for',
          feedback:
            'In the euro area it is forbidden. Governments borrow from banks, savers and investors, like everyone else.',
        },
        {
          id: 'emergencies',
          label: 'Yes, but only in a recession',
          feedback: 'The ban has no exception for recessions. Even in 2011 Portugal’s rescue loan came from the EU, the euro-area countries and the IMF.',
        },
        {
          id: 'portugal-only',
          label: 'The Banco de Portugal can, but the ECB cannot',
          feedback: 'The ban covers the ECB and every national central bank in the euro area alike.',
        },
      ],
      correctOptionId: 'forbidden',
      explanation:
        'Article 123 of the Treaty on the Functioning of the EU bans the ECB and the national central banks from lending to governments or buying their bonds when they are first sold. A euro-area government has to borrow in the market, at a rate lenders accept.',
    },
    {
      id: 'mc-ecb-holds-bonds',
      type: 'multiple_choice',
      tags: ['government', 'central-bank', 'bonds', 'euro-area'],
      xp: 15,
      prompt:
        'And yet, since 2015, the Eurosystem has come to own a large share of euro-area government bonds. How, if it cannot buy them from governments?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'market',
          label: 'It bought them from banks and investors in the market, as monetary policy',
        },
        {
          id: 'secretly',
          label: 'Governments sold them to it secretly',
          feedback: 'The purchases were announced, published and challenged in court. They were not secret.',
        },
        {
          id: 'gift',
          label: 'Governments gave them to it to cancel their debts',
          feedback: 'The bonds were not cancelled. Governments still pay interest and repay them, now to the central bank.',
        },
        {
          id: 'collateral',
          label: 'Banks failed and left them behind',
          feedback: 'They were bought, not left behind, to push long-term interest rates down when inflation was too low.',
        },
      ],
      correctOptionId: 'market',
      explanation:
        'Buying bonds that are already in the market is allowed, as a tool of monetary policy: from 2015 the ECB bought them to lower long-term rates. The line is thin, and it has been tested in court, but it is there: the central bank decides how much to buy for its own reasons, not to pay a government’s bills.',
    },
    {
      id: 'mc-why-independent',
      type: 'multiple_choice',
      tags: ['government', 'central-bank', 'inflation'],
      xp: 15,
      prompt: 'Why is the central bank kept independent from the government?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'temptation',
          label: 'A government that can create money to pay its bills is tempted to, above all before elections',
        },
        {
          id: 'smarter',
          label: 'Central bankers are cleverer than elected politicians',
          feedback: 'It is not about cleverness. It is about removing a temptation from whoever has to win the next election.',
        },
        {
          id: 'profit',
          label: 'So the central bank can make a profit for its shareholders',
          feedback: 'Making a profit is not its job. Its job, in the euro area, is keeping prices stable.',
        },
        {
          id: 'no-reason',
          label: 'There is no reason; it is a tradition from the gold standard',
          feedback: 'Many central banks were made independent in the 1990s, long after the gold standard ended, for this reason.',
        },
      ],
      correctOptionId: 'temptation',
      explanation:
        'Creating money is quicker and less unpopular than raising taxes, and the price rises come later. Independence takes that choice away from the people who spend, and gives the central bank one job: keeping the money’s value.',
    },
    {
      id: 'mc-inflation-tax',
      type: 'multiple_choice',
      tags: ['government', 'inflation', 'taxes'],
      xp: 15,
      prompt: 'When a government does pay its bills by creating money, who ends up paying?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'holders', label: 'Everyone who holds the money, as rising prices shrink what it buys' },
        {
          id: 'nobody',
          label: 'Nobody, because new money costs nothing to make',
          feedback: 'It costs nothing to make, but it takes real goods from whoever holds the old money, through prices.',
        },
        {
          id: 'rich',
          label: 'Only the rich, because they have the most money',
          feedback:
            'The rich often hold houses, shares and land, whose prices rise too. Wages and savings in cash usually lose most.',
        },
        {
          id: 'foreigners',
          label: 'Foreign countries, which have to accept the new money',
          feedback: 'Foreigners can refuse it, or sell it. The people who use the money every day cannot.',
        },
      ],
      correctOptionId: 'holders',
      explanation:
        'Economists call it the inflation tax. Nobody votes for it, and it falls hardest on people whose wages and savings are in money. Taxes and borrowing are visible; inflation does the same job in secret.',
    },
  ],
  keyTakeaways: [
    'More money without more goods means higher prices: inflation.',
    'The government spends; the central bank looks after the money. They are kept apart on purpose.',
    'In the euro area, central banks may not lend to governments or buy their new bonds.',
    'The ECB has bought government bonds in the market, as monetary policy.',
    'Paying bills by creating money is an inflation tax on everyone who holds the money.',
  ],
});
