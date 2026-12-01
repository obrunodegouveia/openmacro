/**
 * ============================================================================
 * Interface strings — English, and the source of truth
 * ============================================================================
 *
 * Shared by the app, the website and the grading engine, so a phrase is
 * translated once rather than once per platform and then differently.
 *
 * Keys are namespaced by where they appear. They are deliberately not the
 * English text: a key of `account.signOut` survives a copy edit, whereas a key
 * of "Sign out" means every translation breaks the day somebody prefers "Log
 * out". Keeping them apart is what lets English be edited freely.
 *
 * `{placeholders}` are substituted at render. They carry no formatting, so a
 * translator never has to reproduce markup correctly to avoid breaking a page.
 *
 * Accessibility labels live here too. A screen reader user who has set their
 * phone to Portuguese and hears "Start lesson: Como o dinheiro é criado" read
 * in English is having a worse time than a sighted user, not an equal one.
 */
export const en = {
  // ---- account ----------------------------------------------------------
  'account.signIn': 'Continue with Google',
  'account.signOut': 'Sign out',
  'account.signOutOf': 'Sign out of {name}’s account',
  'account.optional':
    'Optional — you can learn without an account. Signing in keeps your streak and XP across devices, and brings the progress on this one with you.',
  'account.sync.merging': 'Merging your offline progress…',
  'account.sync.pushing': 'Syncing…',
  'account.sync.pending': 'Saved on this device · syncs when you’re back online',
  'account.sync.synced': 'Progress synced to your account',

  'account.delete': 'Delete account',
  'account.delete.open': 'Delete account',
  'account.delete.title': 'Delete account',
  'account.delete.body':
    'Your XP, streak and lesson history are erased and cannot be recovered. The course keeps working on this device, signed out.',
  'account.delete.accountIs': 'This account signs in as',
  'account.delete.confirmLabel': 'Type {email} to confirm',
  'account.delete.confirmLabelGeneric': 'Type your email address to confirm',
  'account.delete.placeholder': 'your email',
  'account.delete.keep': 'Keep it',
  'account.delete.confirm': 'Delete for good',
  'account.delete.confirmA11y': 'Permanently delete this account',
  'account.delete.busy': 'Deleting…',
  'account.delete.failed': 'That did not work.',
  'account.delete.unreachable': 'Could not reach the server.',
  'account.delete.expired': 'Your session expired. Sign in again.',

  // ---- the learning path -------------------------------------------------
  'tabs.home': 'Home',
  'tabs.progress': 'Progress',
  'tabs.account': 'Account',

  // ---- navigation: Today, Course, module pages, Profile -----------------
  'tabs.today': 'Today',
  'tabs.course': 'Course',
  'tabs.profile': 'Profile',
  'today.continue': 'Continue',
  'today.start': 'Start the course',
  'today.eyebrowContinue': 'Pick up where you left off',
  'today.eyebrowStart': 'Your first lesson',
  'today.where': '{level} · Module {number, number}',
  'today.moduleProgress': '{done, number} of {total, number} lessons in this module',
  'today.openModule': 'See the whole module',
  'today.upNext': 'Next in this module',
  'today.browse': 'Browse all {count, number} modules',
  'today.allDone': 'You have finished the whole course',
  'signedOut.today': '⚠️ You’re not signed in. Your progress stays on this device only and isn’t saved to your account.',
  'signedOut.lesson': '⚠️ Not signed in: this lesson won’t be saved to your account.',
  'signedOut.signIn': 'Sign in',
  'eurc.label': 'Find out what your XP can do',
  'eurc.hint': 'Opens openmacro.org in Safari',
  // Seasons (see season.ts). Shown only while the season is on. Every season
  // needs its name, greeting, welcome and three toy lines; the type checker
  // refuses a pack whose keys are missing here, and check:seasons any
  // catalogue that lacks one.
  'season.halloween.name': 'Halloween',
  'season.halloween.greeting': '🎃 Happy Halloween!',
  'season.halloween.welcome': 'Happy Halloween, {name}!',
  'season.halloween.toy.1': 'Hey! 😠',
  'season.halloween.toy.2': 'I was napping.',
  'season.halloween.toy.3': 'Once more and I’m telling the bats.',
  'season.christmas.name': 'Christmas',
  'season.christmas.greeting': '🎄 Merry Christmas!',
  'season.christmas.welcome': 'Ho ho ho, {name}!',
  'season.christmas.toy.1': 'Jingle!',
  'season.christmas.toy.2': 'Jingle jingle!',
  'season.christmas.toy.3': 'I’m a bell, not a doorbell.',
  'season.el-salvador.name': "El Salvador",
  'season.el-salvador.greeting': "🇸🇻 Greetings from El Salvador!",
  'season.el-salvador.welcome': "Welcome, {name}, to the land of volcanoes!",
  'season.el-salvador.toy.1': "Torogoz!",
  'season.el-salvador.toy.2': "I’m the national bird. Look at my tail.",
  'season.el-salvador.toy.3': "I sing the anthem every morning.",
  'season.spring.name': 'Spring',
  'season.spring.greeting': '🌷 Happy spring!',
  'season.spring.welcome': 'Happy spring, {name}!',
  'season.spring.toy.1': 'Bzz! I’m busy.',
  'season.spring.toy.2': 'Do I look like a flower to you?',
  'season.spring.toy.3': 'Buzz off. Politely.',
  'season.summer.name': 'Summer',
  'season.summer.greeting': '☀️ Happy summer!',
  'season.summer.welcome': 'Sunny day, {name}!',
  'season.summer.toy.1': 'Boing!',
  'season.summer.toy.2': 'I’m a beach ball, not a volleyball.',
  'season.summer.toy.3': 'Don’t forget the sunscreen.',
  'season.autumn.name': 'Autumn',
  'season.autumn.greeting': '🍁 Happy autumn!',
  'season.autumn.welcome': 'Cosy autumn, {name}!',
  'season.autumn.toy.1': 'I’m not a nut. Well, I am.',
  'season.autumn.toy.2': 'Squirrels! I’m up here!',
  'season.autumn.toy.3': 'One day I’ll be an oak.',
  'season.winter.name': 'Winter',
  'season.winter.greeting': '❄️ Happy winter!',
  'season.winter.welcome': 'Stay warm, {name}!',
  'season.winter.toy.1': 'Brr!',
  'season.winter.toy.2': 'Has anyone seen my other half?',
  'season.winter.toy.3': 'Cold hands, warm heart.',
  'season.welcomeDismiss': 'Closes the welcome',
  'season.settings.label': 'Seasonal look',
  'season.settings.hint': '{season} colours, decorations and a few surprises',
  'season.mode.auto': 'On',
  'season.mode.calm': 'Calm',
  'season.mode.off': 'Off',
  'season.mode.calmHint': 'Calm keeps the colours, without motion or creepy-crawlies.',
  'season.restart.body': 'The colours change the next time the app opens.',
  'season.restart.action': 'Restart now',
  'today.allDoneBody': 'Review keeps it from fading, and any lesson can be replayed from the Course tab.',
  'course.title': 'Course',
  'course.search': 'Search modules and lessons',
  'course.searchClear': 'Clear search',
  'course.noResults': 'Nothing matches “{query}”',
  'course.results.modules': 'Modules',
  'course.results.lessons': 'Lessons',
  'course.moduleMeta': '{done, number}/{total, number} lessons · {minutes, number} min',
  'course.moduleA11y': 'Module {number, number}: {title}. {done, number} of {total, number} lessons finished.',
  'course.levelProgress': '{done, number} of {total, number} modules finished',
  'course.current': 'You are here',
  'module.lessons': 'Lessons',
  'module.continue': 'Continue · {title}',
  'module.start': 'Start this module',
  'module.replay': 'Replay from the first lesson',
  'module.stats': '{count, plural, one {# lesson} other {# lessons}} · {minutes, number} min',
  'module.notFound': 'That module does not exist.',
  'kids.label': 'Kids mode',
  'kids.hint': 'Olivia’s path for young beginners: the first {count, number} lessons, with only her questions',
  'kids.badge': 'Kids mode',
  'kids.onNotice': 'Kids mode is on. Change it in settings',
  'kids.pathDone': 'Olivia’s path complete!',
  'kids.pathDoneBody': 'You know what you own, what you owe and what is truly yours — and how a bank does the same. Turn kids mode off in settings to take on Sal’s full questions.',
  'bitcoin.label': 'Bitcoin mode',
  'bitcoin.hint': 'Adds the Bitcoin lessons to the end of the course: {count, number} lessons on order books, leverage, holders and the money coming in',
  'bitcoin.locked.title': 'This lesson is part of Bitcoin mode',
  'bitcoin.locked.body': 'Turn on Bitcoin mode to add the Bitcoin lessons to your course.',
  'bitcoin.turnOn': 'Turn on Bitcoin mode',
  'lesson.status.done': 'Finished',
  'lesson.status.next': 'Up next',
  'lesson.status.upcoming': 'Not started',
  'lesson.exitConfirm.title': 'Leave this lesson?',
  'lesson.exitConfirm.body': 'Your place is saved on this device. Open this lesson again to carry on where you left off.',
  'lesson.exitConfirm.leave': 'Leave',
  'lesson.exitConfirm.stay': 'Keep going',
  'complete.nextNamed': 'Next lesson · {title}',
  'complete.backToModule': 'Back to the module',
  'complete.moduleDone': 'Module complete',
  'complete.moduleDoneBody': 'You finished every lesson in {module}.',
  'complete.nextModule': 'Start the next module',
  'profile.title': 'Profile',
  'profile.about': 'About',
  'widget.streak': '{count, plural, =0 {No streak yet} one {# day} other {# days}}',
  'widget.next': 'Next',
  'widget.allDoneTitle': 'Course complete',
  'widget.allDone': 'Every lesson finished',
  'widget.detail': 'Module {number} · {done} of {total}',
  'profile.coursePercent': '{percent, number}% of the course',
  'profile.about.title': 'Free and open source',
  'profile.about.body': 'Written in the open. New lessons are added as they are finished, and anyone can propose one.',
  'profile.about.github': 'See the course on GitHub',

  'progress.title': 'Progress',
  'progress.stat.xp': 'XP earned',
  'progress.stat.lessons': 'of {total, plural, one {# lesson} other {# lessons}}',
  'progress.stat.streak': 'Day streak',
  'progress.module.count': '{done, number} / {total, number}',
  'progress.memory.title': 'Memory',
  'progress.memory.blurb':
    'What the course has seen you get wrong, and when it plans to ask again. This never leaves your device.',
  'progress.memory.tracked': 'Tracked',
  'progress.memory.week': 'Due this week',
  'progress.memory.lapsed': 'Gone rusty',
  'progress.memory.weakest': 'Shakiest right now',

  'account.title': 'Account',
  'account.danger': 'Danger zone',

  'path.xp': '{count, number} XP',
  'path.module': 'Module {number, number}',
  /**
   * Progress on a module whose lessons are collapsed out of sight.
   *
   * A collapsed row has to carry the thing the learner opened the screen to
   * find out. Without it, collapsing hides exactly the information that makes
   * the list worth scanning, and every module has to be opened to be judged.
   */
  'path.module.progress': '{done, number} / {total, number}',
  'path.module.done': 'Finished',
  'path.module.share': 'Share this module',
  'path.module.shareA11y': 'Share a link to {title} that works without the app',
  'path.module.shareMessage': '{title} — {url}',

  /**
   * The review queue.
   *
   * Called "review" rather than "practice" because it is not extra practice —
   * it is the course coming back for something it already taught, at the
   * moment you were about to lose it.
   */
  'review.title': 'Review',
  'review.due': '{count, plural, one {# thing to review} other {# things to review}}',
  'review.blurb': 'Questions you are about to forget, from across the course.',
  'review.empty': 'Nothing due today',
  'review.empty.blurb':
    'Finish a lesson and what you got wrong comes back here, spaced out so it sticks.',
  'review.start': 'Start review',
  'review.from': 'From {lesson}',
  'review.done.title': 'Review done',
  'review.done.body':
    '{count, plural, one {# question reviewed} other {# questions reviewed}}. Each one comes back later, and sooner if you struggled.',
  'review.done.close': 'Back to Today',
  'review.exit': 'Close review',
  'path.streak': '{count, number} day streak',
  'path.lesson.minutes': '{count, number} min',
  'path.lesson.steps': '{count, plural, one {# step} other {# steps}}',
  'path.lesson.best': '{count, number} XP best',
  'path.lesson.open': 'Start lesson: {title}',
  'path.reset': 'Reset progress',
  'path.reset.armed': 'Tap again to erase all progress',
  'path.reset.armedA11y': 'Tap again to confirm resetting progress',

  // ---- a lesson in progress ----------------------------------------------
  'lesson.exit': 'Exit lesson',
  'lesson.check': 'Check',
  'challenge.mc.a11yCorrect': 'correct answer',
  'challenge.mc.a11yWrong': 'your answer, incorrect',
  'lesson.continue': 'Continue',
  'lesson.gotIt': 'Got it',
  'lesson.outOfHearts': 'Out of hearts',
  'lesson.hearts': '{count, number} of {max, plural, one {# heart} other {# hearts}} remaining',
  'lesson.combo': '{count, number} in a row',
  'lesson.video.play': 'Play {title}',
  'lesson.video.minutes': '{count, number} min',
  'lesson.video.xpEarned': "✓ Watched · +{xp} XP",
  'lesson.video.watchFirst': 'Watch first',
  'lesson.video.rewatch': 'Watch the video',
  'lesson.video.privacy': 'Nothing loads until you press play',
  'lesson.video.hide': 'Hide',
  'lesson.video.show': 'Show',
  'lesson.video.captions': 'Subtitles: {choice}',
  'lesson.video.captions.auto': 'Auto',
  'lesson.video.captions.pt': 'Português',
  'lesson.video.captions.es': 'Español',
  'lesson.video.captions.en': 'English',
  'lesson.video.captions.off': 'Off',
  'lesson.video.fullscreen': 'Full screen',
  'lesson.video.exitFullscreen': 'Close full screen',

  // ---- the challenge types -----------------------------------------------
  'challenge.order.dragHint': 'Press and hold a step, then drag to reorder',
  'challenge.order.position': 'Step {number, number} of {total, number}: {label}',
  'challenge.order.moveUp': 'Move up',
  'challenge.order.moveDown': 'Move down',
  'challenge.match.term': 'Term',
  'challenge.match.means': 'Means',
  'challenge.match.hint': 'Tap, then tap a definition to link them',
  'challenge.match.definitionLinked': '{definition}, linked to {term}',
  'challenge.sim.try': 'Try {value}',
  'challenge.sim.goal': 'Your goal',
  'challenge.taccount.entries': 'Entries to post',
  'challenge.taccount.moved': 'What moved',
  'challenge.taccount.assets': 'assets',
  'challenge.taccount.liabilities': 'liabilities',
  'challenge.taccount.assetsTitle': 'Assets',
  'challenge.taccount.liabilitiesTitle': 'Liabilities',
  'challenge.taccount.equity': 'equity',
  'challenge.taccount.equityTitle': 'Equity',
  // The right column when the sheet has equity in it. Equity is not a debt,
  // so a column headed only "Liabilities" mislabels it.
  'challenge.taccount.liabilitiesEquityTitle': 'Liabilities + equity',
  'challenge.taccount.assetsHint': 'What it owns',
  'challenge.taccount.liabilitiesHint': 'What it owes',
  'challenge.taccount.liabilitiesEquityHint': 'What it owes + what’s truly its own',
  'challenge.taccount.balanced': 'Balanced',
  'challenge.taccount.offBy': 'Off by {amount}',
  'challenge.taccount.placed': '{done, number} of {total, number} entries placed',
  'challenge.taccount.decoys': 'Traps — not part of this trade',
  // The same sentence the website shows, so both clients tell the learner
  // the same thing once the postings are right.
  'challenge.taccount.effect.expand': '{aggregate} expanded',
  'challenge.taccount.effect.contract': '{aggregate} contracted',
  'challenge.taccount.effect.unchanged': '{aggregate} unchanged',
  'challenge.taccount.aggregate.M0': 'M0',
  'challenge.taccount.aggregate.M1': 'M1',
  'challenge.taccount.aggregate.M2': 'M2',
  'challenge.taccount.aggregate.collateral': 'Collateral',
  'challenge.taccount.post': 'Post {amount} to {account} on {entity}’s {side}',
  'challenge.taccount.remove': 'Remove {account} posting',
  'entity.central_bank': 'Central bank',
  'entity.commercial_bank': 'Commercial bank',
  'entity.shadow_bank': 'Shadow bank',
  'entity.fiduciary_core': 'Fiduciary core',
  'entity.person': 'Person',
  'entity.small_business': 'Small business',

  // ---- grading feedback ---------------------------------------------------
  // Several titles per verdict so a long lesson does not read like a broken
  // record. A translation may supply fewer distinct phrases; the picker only
  // ever reads the keys that exist.
  'grade.correct.1': 'Spot on!',
  'grade.correct.2': 'Exactly right',
  'grade.correct.3': 'Nailed it',
  'grade.correct.4': 'That’s it',
  'grade.incorrect.1': 'Not quite',
  'grade.incorrect.2': 'Close, but no',
  'grade.incorrect.3': 'Let’s look again',
  'grade.match.partial': 'You matched {matched, number} of {total, plural, one {# pair} other {# pairs}}.',
  'grade.order.step': 'Step {number, number} should be “{label}”.',
  'grade.sim.open': '{count, plural, one {# objective} other {# objectives}} still open.',
  'grade.taccount.unbalanced':
    '{entity}’s sheet does not balance — assets and liabilities have to move together.',
  'grade.taccount.unexpected': '{entity} should not have a “{account}” entry in this operation.',
  'grade.taccount.wrongAmount': 'The amount on {entity}’s “{account}” is off.',
  'grade.taccount.missingAsset': '{entity} is still missing a posting on the asset side.',
  'grade.taccount.missingLiability': '{entity} is still missing a posting on the liability side.',
  'grade.taccount.missingEquity': '{entity} is still missing a posting in its equity.',

  // ---- finishing ----------------------------------------------------------
  'complete.flawless': 'Flawless run!',
  'complete.title': 'Lesson complete',
  'complete.xpEarned': 'XP earned',
  'complete.bestCombo': 'Best combo',
  'complete.takeaways': 'What you just learned',
  'complete.backToPath': 'Back to Today',
  'complete.finish': 'Finish',
  'complete.again': 'Practise again',
  'failed.title': 'Out of hearts',
  'failed.body': 'No shame in it — “{lesson}” trips up most people the first time.',
  'failed.retry': 'Try again',
  'notFound.title': 'Lesson not found',
  'notFound.body': 'No lesson is registered with the id “{id}”.',

  // ---- updates -------------------------------------------------------------
  'update.ready': 'New lessons are ready.',
  'update.restart': 'Restart',
  'update.restartA11y': 'Restart to load the new lessons',

  // ---- the course index ----------------------------------------------------
  'map.title': 'Play a lesson',
  'map.finished': '{done, number} of {total, number} finished',
  'map.live': '{count, plural, one {# lesson} other {# lessons}} live · more shipping',
  'map.resume': 'Pick up where you left off',
  'path.resume.context': '{level} · {module}',
  'map.best': 'Best {best, number} / {total, number} XP',
  'map.runs': '{count, plural, one {# run} other {# runs}}',
  'level.count': '{count, plural, one {# module} other {# modules}}',
  'level.beginner': 'Beginner',
  'level.beginner.blurb': 'Assumes nothing at all',
  'level.intermediate': 'Intermediate',
  'level.intermediate.blurb': 'Assumes you know what a deposit is',
  'level.advanced': 'Advanced',
  'level.advanced.blurb': 'Assumes the interface and the levers',

  'exam.card.eyebrow': 'Exam',
  'exam.card.title': 'Your teacher has sent you an exam',
  'exam.intro.title': 'Exam from your teacher',
  'exam.intro.body': '{count, plural, one {# question} other {# questions}} from lessons you have finished. You get one attempt, you see your results at the end, and your teacher sees your score. Your answers are not saved.',
  'exam.start': 'Start the exam',
  'exam.later': 'Not now',
  'exam.exit': 'Leave the exam',
  'exam.question': 'Question {number, number} of {total, number}',
  'exam.next': 'Next question',
  'exam.finish': 'Finish the exam',
  'exam.close': 'Close',
  'exam.none.title': 'No exam for now',
  'exam.none.body': 'When your teacher sends you an exam, it will appear here.',
  'exam.empty.title': 'Finish a lesson first',
  'exam.empty.body': 'This exam only asks about lessons you have finished. Finish one and come back.',
  'exam.result.title': 'Your results',
  'exam.result.score': '{correct, number} of {asked, number} correct',
  'exam.result.weak': 'Worth going back to',
  'exam.result.sending': 'Sending your score to your teacher…',
  'exam.result.sent': 'Your teacher can now see your score.',
  'exam.result.failed': 'Your score has not been sent yet. Check your connection and try again.',
  'exam.result.retry': 'Send again',
  'exam.intro.clock': 'The clock starts when you tap Start and keeps running if you leave. Get {share} or more right in under {fast, number} seconds a question for a bonus of {xp, number} XP, or half of it in under {steady, number} seconds.',
  'exam.clock': 'Time',
  'exam.result.time': 'Time taken: {time}',
  'exam.result.bonus': '+{xp, number} XP for finishing fast',
  'exam.result.noBonus': 'No speed bonus this time.',
  'exam.intro.leave': 'Stay in the exam until you finish. Switching to another app or tab, or closing the exam, costs you the speed bonus, and your teacher sees how many times you left.',
  'exam.intro.final': 'This is your final exam. Pass it with 70% or more to release your earnings. You have one attempt.',
  'exam.bounty.note': 'Bounty exam: 21 questions from lessons 1 to 13 of Banking and Money. Pass with 70% or more (15 of 21). The first to pass wins 21,000 sats: leave your Bitcoin address at openmacro.org/bounty.',
  'exam.left': '{count, plural, one {You have left the exam once.} other {You have left the exam # times.}} There is no speed bonus now, and your teacher will see this.',
  'exam.result.leaves': '{count, plural, one {You left the exam once.} other {You left the exam # times.}}',
  'exam.result.finalPassed': 'Passed. Your earnings are released.',
  'exam.result.finalFailed': 'Not passed this time. Your earnings stay locked until your next final exam.',
  'exam.study.title': 'Before you start',
  'exam.study.missed': 'Last time, you got these questions wrong:',
  'exam.study.lessons': 'Go back to these lessons first. Your teacher chose them for you.',
  'exam.study.video': 'Watch the video and redo the lesson',
  'exam.study.redo': 'Redo the lesson',
  'exam.study.redone': 'Done again',
  'exam.study.progress': '{done, number} of {total, number} lessons done again',
  'exam.study.ready': 'When you have gone through them, start the exam. The questions will be new.',
  'exam.intro.perQuestion': "You have {seconds, number} seconds for each question. When the time runs out, the exam moves on by itself with the answer you chose. With no answer chosen, the question counts as wrong.",
  'exam.questionTime': "Time left on this question",
  'exam.timeUp': "Time is up for that question.",
  'exam.study.note': "From your teacher:",
  'exam.study.videos': "Watch these videos:",
  'exam.study.watched': "Watched",
  'exam.study.watch': "Watch the video",
  'exam.study.watchedShare': "{share}% watched",

  /**
   * What finishing a level lets you do.
   *
   * The `blurb` above says what a level assumes; this says what it is worth.
   * Both are on the header because "Intermediate" tells a learner nothing
   * about whether it is for them, and a prerequisite alone only tells them
   * whether they are allowed in.
   */
  'level.beginner.unlocks':
    'Read your own bank balance for what it is — a promise from a bank — and follow a rate decision in the news without taking anyone’s word for what it means.',
  'level.intermediate.unlocks':
    'Price a mortgage, a loan or a bond for what it actually costs you, read a yield curve, and judge a property purchase with the arithmetic rather than the mood.',
  'level.advanced.unlocks':
    'Read the Fed’s and the ECB’s balance sheets line by line, set a policy rate and defend it against the data you had at the time, and run the institution.',
  'difficulty.intro': 'Intro',
  'difficulty.core': 'Core',
  'difficulty.advanced': 'Advanced',

  // ---- the web player ------------------------------------------------------
  // The website's lesson player shows more scaffolding than the app's: a
  // challenge-type label, a hint beside the action button, and a save status
  // the app has no equivalent of.
  'challenge.kind.multiple_choice': 'Pick the best answer',
  'challenge.kind.concept_match': 'Match each pair',
  'challenge.kind.order_flow': 'Put these in order',
  'challenge.kind.interactive_sim': 'Run the model',
  'challenge.kind.t_account_flow': 'Post the entries',
  'lesson.leave': 'Leave this lesson',
  'lesson.progress': 'Lesson progress',
  'lesson.xpEarnedA11y': '{count, number} XP earned',
  'lesson.permalink': 'this question',
  'lesson.hint.ready': 'Ready when you are.',
  'lesson.hint.answer': 'Answer to continue.',
  'lesson.announceCorrect': 'Correct.',
  'lesson.announceIncorrect': 'Not quite.',
  'failed.webBody':
    'Nothing is lost — hearts exist to make you slow down on the mechanism, not to lock you out. Run {lesson} again and the parts you already had will go quickly.',
  'complete.backToLessons': 'Back to lessons',
  'complete.next': 'Next lesson',
  'complete.noMistakes': 'No mistakes',
  'complete.saving': 'Saving to your account…',
  'complete.saved': 'Saved to {name}’s account.',
  'complete.saveFailed':
    'Could not reach your account — this run is safe on this device and will sync next time.',
  'complete.signedIn': 'Signed in.',
  'complete.savedLocally':
    'Saved on this device. Sign in to keep it across devices and start a streak.',
  'complete.optional': 'Optional. The lessons are free either way.',

  // ---- language ------------------------------------------------------------
  'language.label': 'Language',
  'music.label': 'Music',
  'music.hint': 'A little Korobeiniki playing in the background',
  'reminders.label': 'Daily reminder',
  'reminders.hint': 'A nudge at the time you pick. Skipped on days you have already practised.',
  'reminders.time': 'Remind me at {time}',
  'reminders.denied': 'Notifications are off for OpenMacro in your phone settings.',
  'reminders.openSettings': 'Open settings',
  'reminders.push.saveStreak.title': 'Your {count, number} day streak ends at midnight',
  'reminders.push.saveStreak.body': 'One short lesson keeps it going.',
  'reminders.push.keepStreak.title': '{count, plural, one {Day 2 starts with one lesson} other {Keep your # day streak going}}',
  'reminders.push.keepStreak.body': 'Five minutes of macro is enough.',
  'reminders.push.daily.title': 'Time for five minutes of macro',
  'reminders.push.daily.body': 'Your next lesson is ready where you left it.',
  'reminders.push.comeback.title': 'Your next lesson is waiting',
  'reminders.push.comeback.body': 'Central banks kept moving while you were away.',
  'reminders.push.last.title': 'Still curious about money?',
  'reminders.push.last.body': 'This is the last reminder until you open OpenMacro again.',
  'language.choose': 'Show the course in {name}',
  'language.partial':
    'This language is still being translated. Anything not yet translated appears in English.',
} as const;

/** Every key in the interface. A translation is a full or partial map of these. */
export type UiKey = keyof typeof en;
export type UiDictionary = Partial<Record<UiKey, string>>;
