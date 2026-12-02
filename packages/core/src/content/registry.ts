/**
 * ============================================================================
 * Content registry
 * ============================================================================
 *
 * The single place the app learns what content exists. Everything is imported
 * statically so the bundler can tree-shake and so the app works fully offline
 * with no network and no backend.
 *
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │ CONTRIBUTORS — HOW TO ADD A MODULE                                       │
 * │                                                                          │
 * │ 1. Create `src/content/lessons/module-XX-your-topic/index.ts`            │
 * │ 2. Export a `defineModule({ ... })` from it                              │
 * │ 3. Import it below and add it to `MODULES`                               │
 * │ 4. Run `npm run lint:content` to validate your JSON before opening a PR  │
 * │                                                                          │
 * │ See `src/content/lessons/README.md` for the full authoring guide.        │
 * └──────────────────────────────────────────────────────────────────────────┘
 */

import type { Course, Lesson, Module } from './schema';
import { moduleStartHere } from './lessons/module-00-start-here';
import { moduleFoundationsFiduciaryCurrency } from './lessons/module-01-foundations-fiduciary-currency';
import { moduleCommercialCentralInterface } from './lessons/module-02-commercial-central-interface';
import { moduleFedEcbLevers } from './lessons/module-03-fed-ecb-levers';
import { moduleCrisisArchitecture } from './lessons/module-04-crisis-architecture-global-dollar';
import { moduleReadingTheFedBalanceSheet } from './lessons/module-05-reading-the-fed-balance-sheet';
import { moduleReadingTheEcbBalanceSheet } from './lessons/module-06-reading-the-ecb-balance-sheet';
import { moduleTheTreasuryYieldCurve } from './lessons/module-07-the-treasury-yield-curve';
import { moduleDebtDebasementAndCapital } from './lessons/module-08-debt-debasement-and-capital';
import { moduleBreakingAPeg } from './lessons/module-09-breaking-a-peg-1992';
import { moduleTheBisAndTheEcb } from './lessons/module-10-the-bis-and-the-ecb';
import { moduleAfricanCentralBanks } from './lessons/module-11-african-central-banks';
import { moduleRealAssetsAndProperty } from './lessons/module-12-real-assets-and-property';
import { moduleEuribor } from './lessons/module-13-euribor';
import { moduleBuyingPropertyPortugal } from './lessons/module-14-buying-property-portugal';
import { moduleScrutinisingCbdcs } from './lessons/module-15-scrutinising-cbdcs';
import { moduleBankingAndMoney } from './lessons/module-16-banking-and-money';
import { moduleWhatGdpCounts } from './lessons/module-17-what-gdp-counts';
import { moduleWhatCannotStop } from './lessons/module-18-what-cannot-stop';
import { moduleSettingTheRate } from './lessons/module-19-setting-the-rate';
import { moduleBeforeItBreaks } from './lessons/module-20-before-it-breaks';
import { moduleWhatYouLendAgainst } from './lessons/module-21-what-you-lend-against';
import { moduleTheDataYouHave } from './lessons/module-22-the-data-you-have';
import { moduleReservesAndTheRate } from './lessons/module-23-reserves-and-the-rate';
import { moduleThePlumbing } from './lessons/module-24-the-plumbing';
import { moduleSomeoneElsesCurrency } from './lessons/module-25-someone-elses-currency';
import { moduleTheTreasuryOnThePhone } from './lessons/module-26-the-treasury-on-the-phone';
import { moduleWhatYouAreTargeting } from './lessons/module-27-what-you-are-targeting';
import { moduleWhatTheTargetShouldBe } from './lessons/module-28-what-the-target-should-be';
import { moduleTheForecastRound } from './lessons/module-29-the-forecast-round';
import { moduleHowItReachesTheEconomy } from './lessons/module-30-how-it-reaches-the-economy';
import { moduleWhereTheRiskWent } from './lessons/module-31-where-the-risk-went';
import { moduleWhatTheDebtCosts } from './lessons/module-32-what-the-debt-costs';
import { moduleWhatIsEconomics } from './lessons/module-33-what-is-economics';
import { moduleTheGovernmentsMoney } from './lessons/module-34-the-governments-money';

/**
 * Ordered list of every module shipped with the app. Add yours here.
 *
 * Order is the curriculum. The array is what the learning path, the course
 * map, the module numbering and `ALL_LESSONS` all read, so moving an entry
 * here moves it everywhere — mobile and web both — and nothing else has to
 * be touched.
 *
 * **Grouped by `level`, in level order.** Both clients draw a heading when
 * the level changes, which only works because the array is sorted — and
 * sorting it, rather than sorting a copy for display, is what keeps the path
 * the learner reads and the sequence `localisedNextLesson` walks from
 * drifting apart. A module added out of level order will render under the
 * wrong heading, so add it beside its peers.
 *
 * What Is Economics? leads. It opens with a map of the five things the course
 * explains (the economy, money, banks, the central bank, the government),
 * then three short lessons on the question every other module assumes an
 * answer to — what economics is about — and it is
 * where money is first introduced, as the tool that carries people's work to
 * the products and services they want.
 *
 * Then the course follows that map: money before banks. Everyday Money starts
 * from the number in a banking app and posts the first, smallest T-account;
 * Foundations of Fiduciary Currency explains why unbacked money is accepted
 * and what inflation is. Banking and Money comes after them, so Khan
 * Academy's videos build the banking system for a learner who already knows
 * what a deposit is. It is the only module with a video on every lesson.
 *
 * The beginner block is the essentials and nothing else: economics, money,
 * banking, and the government's taxes and debt. The Government's Money closes
 * it, after the banks, because a government borrows from banks and savers.
 * What GDP Counts and What the
 * Economy Cannot Do Without open the intermediate block instead: they are
 * worth reading, but a beginner does not need them first.
 */
export const MODULES: readonly Module[] = [
  // ---- beginner: assumes nothing ------------------------------------------
  moduleWhatIsEconomics,
  moduleStartHere,
  moduleFoundationsFiduciaryCurrency,
  moduleBankingAndMoney,
  moduleTheGovernmentsMoney,

  // ---- intermediate: assumes a deposit and who issues reserves ------------
  moduleWhatGdpCounts,
  moduleWhatCannotStop,
  moduleCommercialCentralInterface,
  moduleTheTreasuryYieldCurve,
  moduleDebtDebasementAndCapital,
  moduleRealAssetsAndProperty,
  moduleEuribor,
  moduleBuyingPropertyPortugal,

  // ---- advanced: assumes the interface and the levers ---------------------
  moduleFedEcbLevers,
  moduleCrisisArchitecture,
  moduleReadingTheFedBalanceSheet,
  moduleReadingTheEcbBalanceSheet,
  moduleBreakingAPeg,
  moduleTheBisAndTheEcb,
  moduleAfricanCentralBanks,
  moduleScrutinisingCbdcs,
  moduleSettingTheRate,
  moduleBeforeItBreaks,
  moduleWhatYouLendAgainst,
  moduleTheDataYouHave,
  moduleReservesAndTheRate,
  moduleThePlumbing,
  moduleSomeoneElsesCurrency,
  moduleTheTreasuryOnThePhone,
  moduleWhatYouAreTargeting,
  moduleWhatTheTargetShouldBe,
  moduleTheForecastRound,
  moduleHowItReachesTheEconomy,
  moduleWhereTheRiskWent,
  moduleWhatTheDebtCosts,
];

export const COURSE: Course = {
  id: 'macro-foundations',
  title: 'Macro Foundations',
  description:
    'Money, banking and monetary policy — built from first principles, five minutes at a time.',
  modules: [...MODULES],
};

/** Flat view of every lesson across every module, in path order. */
export const ALL_LESSONS: readonly Lesson[] = MODULES.flatMap((module) => module.lessons);

export function getLessonById(lessonId: string): Lesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === lessonId);
}

export function getModuleForLesson(lessonId: string): Module | undefined {
  return MODULES.find((module) => module.lessons.some((lesson) => lesson.id === lessonId));
}

/** The next lesson on the path after `lessonId`, or `undefined` if it is last. */
export function getNextLesson(lessonId: string): Lesson | undefined {
  const index = ALL_LESSONS.findIndex((lesson) => lesson.id === lessonId);
  if (index < 0) return undefined;
  return ALL_LESSONS[index + 1];
}
