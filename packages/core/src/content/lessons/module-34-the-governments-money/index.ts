/**
 * Module — The Government's Money (id `the-governments-money`)
 *
 * The last beginner module, and the fifth topic of the course map: the
 * government. Where its money comes from (taxes), how one year's budget
 * becomes a surplus or a deficit, how a deficit is borrowed (bonds), what
 * the debt costs and how it is rolled over, and why the central bank is not
 * allowed to pay for any of it.
 *
 * Everything is in euros, never as a share of national income: a beginner
 * meets the debt as a sum owed to people and banks, and the ratios come in
 * the intermediate block.
 *
 * Every lesson opens with Olivia and Breno, so kids mode has a full path
 * through the module, as it does through What Is Economics?.
 */

import { defineModule } from '../../schema';
import { whereTaxesComeFromLesson } from './lesson-01-where-taxes-come-from';
import { surplusDeficitAndDebtLesson } from './lesson-02-surplus-deficit-and-debt';
import { howAGovernmentBorrowsLesson } from './lesson-03-how-a-government-borrows';
import { payingForTheDebtLesson } from './lesson-04-paying-for-the-debt';
import { whyNotJustPrintItLesson } from './lesson-05-why-not-just-print-it';

export const moduleTheGovernmentsMoney = defineModule({
  id: 'the-governments-money',
  title: 'The Government’s Money',
  description:
    'Where a government’s money comes from and where it goes: taxes, the budget, the deficit and the debt, the bonds it borrows with, what the debt costs each year, and why the central bank is not allowed to pay for it.',
  accent: 'azure',
  level: 'beginner',
  lessons: [
    whereTaxesComeFromLesson,
    surplusDeficitAndDebtLesson,
    howAGovernmentBorrowsLesson,
    payingForTheDebtLesson,
    whyNotJustPrintItLesson,
  ],
});
