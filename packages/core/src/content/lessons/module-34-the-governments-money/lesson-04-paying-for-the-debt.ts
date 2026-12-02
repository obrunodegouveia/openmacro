import { defineLesson } from '../../schema';

/**
 * What the debt costs each year, and how it is almost never paid off: bonds
 * that mature are repaid by selling new ones (rolling over). That works while
 * lenders keep buying at a rate the government can afford, and the interest
 * bill moves slowly because old bonds keep their coupons.
 *
 * It ends with the spiral that stops it working, which Portugal went through
 * in 2010–11 before asking for a rescue loan in April 2011.
 */
export const payingForTheDebtLesson = defineLesson({
  id: 'paying-for-the-debt',
  title: 'Paying for the Debt',
  subtitle: 'Interest every year, and old bonds repaid with new ones. It works until lenders stop lending.',
  icon: '🔁',
  difficulty: 'intro',
  estimatedMinutes: 9,
  hearts: 4,
  challenges: [
    // ---- Olivia and Breno warm-ups ------------------------------------------
    {
      id: 'olivia-interest-bill',
      type: 'multiple_choice',
      speaker: 'olivia',
      kids: true,
      xp: 10,
      tags: ['government', 'interest', 'percentages'],
      prompt: 'Olivia’s town owes €1,000,000 and pays 3% interest a year on it. What is its interest bill each year?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'thirty-thousand', label: '€30,000' },
        {
          id: 'three-thousand',
          label: '€3,000',
          feedback: '€3,000 is 3% of €100,000. The town owes ten times that.',
        },
        {
          id: 'three-hundred-thousand',
          label: '€300,000',
          feedback: 'That would be 30%. Three percent of €1,000,000 is €30,000.',
        },
        {
          id: 'one-million',
          label: '€1,030,000',
          feedback: 'That is the debt plus one year of interest. The yearly interest bill is just the €30,000.',
        },
      ],
      correctOptionId: 'thirty-thousand',
      explanation:
        'Three percent of €1,000,000 is €30,000, every year. That money pays for nothing new: it is the cost of having borrowed.',
    },
    {
      id: 'breno-new-for-old',
      type: 'multiple_choice',
      speaker: 'breno',
      kids: true,
      xp: 10,
      tags: ['government', 'rollover'],
      prompt:
        'One of the town’s bonds ends today: it must pay €1,000 back to Breno. The town does not have €1,000 spare. What does it usually do?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'new-bond', label: 'Sell a new bond to someone else, and use that money to pay Breno' },
        {
          id: 'refuse',
          label: 'Tell Breno he will not get his money back',
          feedback: 'That is a default. It is very rare, and afterwards nobody wants to lend to the town.',
        },
        {
          id: 'print',
          label: 'Print €1,000',
          feedback: 'A town, or a government, cannot print euros. Only the central bank can make them.',
        },
        {
          id: 'close-school',
          label: 'Close the school and sell the building',
          feedback: 'It does not need to. Repaying old bonds with new ones is completely normal.',
        },
      ],
      correctOptionId: 'new-bond',
      explanation:
        'Governments almost never pay their debt off. When a bond ends, they sell a new one and use the money to repay the old lender. This is called rolling over the debt.',
    },
    {
      id: 'olivia-dearer-new-bond',
      type: 'multiple_choice',
      speaker: 'olivia',
      kids: true,
      xp: 10,
      tags: ['government', 'rollover', 'interest'],
      prompt:
        'The old €1,000 bond paid 3% a year. Interest rates have gone up, and the new bond that replaces it has to pay 5%. What happens to the interest on that €1,000?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'thirty-to-fifty', label: 'It goes from €30 to €50 a year' },
        {
          id: 'same',
          label: 'Nothing changes, because the debt is still €1,000',
          feedback: 'The debt is the same, but the new bond pays a higher rate. 5% of €1,000 is €50.',
        },
        {
          id: 'two',
          label: 'It goes up by €2',
          feedback: 'The rate went up by 2 percentage points. On €1,000, that is €20 more a year.',
        },
        {
          id: 'down',
          label: 'It goes down, because the old bond is paid off',
          feedback: 'The old bond is paid off with money borrowed again, at the new, higher rate.',
        },
      ],
      correctOptionId: 'thirty-to-fifty',
      explanation:
        'When old debt is replaced at a higher rate, the interest bill goes up, even though the debt is no bigger.',
    },
    {
      id: 'breno-less-for-roads',
      type: 'multiple_choice',
      speaker: 'breno',
      kids: true,
      xp: 10,
      tags: ['government', 'interest', 'spending'],
      prompt: 'The town’s interest bill keeps growing, but its taxes stay the same. What happens?',
      instructions: 'Pick the best answer',
      options: [
        { id: 'less-left', label: 'Less is left for roads and schools, unless it borrows even more' },
        {
          id: 'nothing',
          label: 'Nothing, because interest is paid by the bank',
          feedback: 'The town pays the interest to its lenders, out of its own money.',
        },
        {
          id: 'more',
          label: 'There is more for roads, because the lenders spend the interest in town',
          feedback: 'Some lenders may live in town, but the town itself has less to spend on everything else.',
        },
        {
          id: 'disappears',
          label: 'The debt disappears after a while',
          feedback: 'Paying interest does not pay off the debt. The debt stays until it is repaid.',
        },
      ],
      correctOptionId: 'less-left',
      explanation:
        'Every euro paid in interest is a euro not spent on schools or roads. That is why a large debt can squeeze everything else in the budget.',
    },
    // ---- Rolling over -------------------------------------------------------
    {
      id: 'mc-why-never-repaid',
      type: 'multiple_choice',
      tags: ['government', 'rollover', 'debt'],
      xp: 15,
      prompt:
        'Most governments have not paid off their debt in living memory. Why is that not, by itself, a problem?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'rollover',
          label: 'Maturing bonds are repaid with new ones, as long as lenders keep buying at affordable rates',
        },
        {
          id: 'never-due',
          label: 'Government debt never has to be repaid',
          feedback: 'Every bond has a maturity date, and the lender is paid on it. It is paid with new borrowing.',
        },
        {
          id: 'owe-ourselves',
          label: 'A country only owes money to itself, so the debt cancels out',
          feedback:
            'Much of it is owed to people and banks abroad. Even debt owed at home has to be paid to specific lenders with taxes.',
        },
        {
          id: 'central-bank-pays',
          label: 'The central bank pays it whenever bonds mature',
          feedback: 'In the euro area the central bank may not pay a government’s debts. The government pays them.',
        },
      ],
      correctOptionId: 'rollover',
      explanation:
        'Debt that is rolled over does not have to be repaid from taxes. What has to be paid from taxes, or borrowed again, is the interest. The danger is the day lenders stop buying new bonds, or will only buy at a rate the government cannot afford.',
    },
    {
      id: 'mc-interest-bill-moves-slowly',
      type: 'multiple_choice',
      tags: ['government', 'interest', 'rollover'],
      xp: 15,
      prompt:
        'The central bank raises its rate from 0% to 4% in one year. Does the government’s whole interest bill jump at once?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'slowly',
          label: 'No. Old bonds keep their coupons; only new borrowing pays 4%',
        },
        {
          id: 'at-once',
          label: 'Yes, every one of its bonds starts paying 4% the next day',
          feedback: 'A bond’s coupon is fixed when it is sold. A bond sold at 1% pays 1% until it matures.',
        },
        {
          id: 'never',
          label: 'No, it never changes, because coupons are fixed',
          feedback: 'Each bond’s coupon is fixed, but bonds keep maturing and being replaced at the new rates.',
        },
        {
          id: 'falls',
          label: 'It falls, because higher rates make bonds cheaper',
          feedback: 'Cheaper old bonds hurt their owners, not the government. New borrowing costs more.',
        },
      ],
      correctOptionId: 'slowly',
      explanation:
        'The interest bill rises a little more each time a bond matures and is replaced. A government whose bonds last eight years on average feels a rate rise over several years, not overnight.',
    },
    {
      id: 'mc-who-gets-the-interest',
      type: 'multiple_choice',
      tags: ['government', 'interest', 'money-vs-wealth'],
      xp: 15,
      prompt: 'The government pays €5 billion in interest this year. What does that money buy?',
      instructions: 'Pick the best answer',
      options: [
        {
          id: 'transfer',
          label: 'Nothing new. It moves money from taxpayers to bondholders',
        },
        {
          id: 'roads',
          label: 'Roads and schools, because all government spending does',
          feedback: 'Interest pays for what was borrowed in the past. This year it buys nothing new.',
        },
        {
          id: 'repays',
          label: 'It pays back €5 billion of the debt',
          feedback: 'Interest is the price of borrowing. Paying it leaves the debt exactly where it was.',
        },
        {
          id: 'disappears',
          label: 'It disappears from the economy',
          feedback: 'It goes to bondholders: banks, pension funds, savers and investors abroad, who can spend it.',
        },
      ],
      correctOptionId: 'transfer',
      explanation:
        'Interest is a transfer, like a pension: it buys nothing itself. When the bondholders live abroad, the money leaves the country.',
    },
    {
      id: 'order-debt-spiral',
      type: 'order_flow',
      tags: ['government', 'rollover', 'interest', 'crisis'],
      xp: 15,
      prompt:
        'In 2010 and 2011 Portugal went through a spiral that ended with a rescue loan. Put its steps in the order they feed each other.',
      instructions: 'Drag the steps into order',
      events: [
        { id: 'doubt', label: 'Lenders doubt they will be repaid', detail: 'The debt is large and growing' },
        { id: 'rate', label: 'They ask for higher rates', detail: 'New bonds must pay more to sell' },
        { id: 'bill', label: 'The interest bill rises', detail: 'Each bond rolled over now costs more' },
        { id: 'deficit', label: 'The deficit grows', detail: 'More must be borrowed, and doubts grow' },
        { id: 'rescue', label: 'A rescue loan is needed', detail: 'The EU and the IMF lend in place of the markets' },
      ],
      correctOrder: ['doubt', 'rate', 'bill', 'deficit', 'rescue'],
      explanation:
        'Each step makes the one before it worse: doubts raise rates, rates raise the deficit, the deficit raises doubts. In April 2011 Portugal asked the EU, the other euro-area countries and the IMF for a rescue loan, which came with conditions on its budget.',
    },
  ],
  keyTakeaways: [
    'Interest is paid every year, and it buys nothing new.',
    'Governments repay old bonds by selling new ones: they roll the debt over.',
    'When rates rise, the interest bill rises slowly, as bonds are replaced.',
    'Interest is a transfer from taxpayers to bondholders, some of them abroad.',
    'Rolling over works until lenders stop buying, or ask rates the government cannot afford.',
  ],
});
