// ---------------------------------------------------------------------------
// SPACED REPETITION REACHES CURATED LESSONS.
// Run: node scripts/verify-curated-review.mjs
//
// WHY THIS EXISTS. `reviewSchedule` was empty in the Nov 23 2026 export after
// fifty school days, because `recordLessonResult` only scheduled questions
// carrying a `templateId` and curated lesson questions never carry one. The
// four ACTIVE subjects taught by Mission Control's own lessons — Aerospace,
// Technology, Social Studies, PE — had no spaced repetition at all.
//
// This guard is BEHAVIOURAL on purpose. Section 6 extracts the real loop from
// useAppStore.js and EXECUTES it, rather than asserting that the source
// contains some particular sentence. Eight times in this project a check has
// frozen a literal and gone red when the code got better; a check that does
// that was testing the wrong thing.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import {
  curatedReviewKey,
  isCuratedReviewKey,
  parseCuratedReviewKey,
  dueCuratedReviews,
  buildCuratedReviewSet,
  CURATED_REVIEW_SEPARATOR
} from '../src/engine/curatedReview.js';
import { nextReviewScheduleEntry } from '../src/engine/dailyPractice.js';
import { scoreLessonAttempt } from '../src/engine/lessonScoring.js';
// The pool is imported from the school's own data module, NOT through
// getAllTemplates(). That accessor goes via academyContent(), which is mounted
// with Vite's import.meta.glob and therefore cannot load in a headless guard.
// This reads the same array the school hands the engine at runtime.
import { templates as realTemplates } from '../src/academies/lamar/data/practice/problemTemplates.js';

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));
const eq = (a, b, label) => ok(JSON.stringify(a) === JSON.stringify(b), `${label} (got ${JSON.stringify(a)})`);

// ---- 1. keys -------------------------------------------------------------
ok(curatedReviewKey('ae7-drag', 'q3') === 'ae7-drag::q3', 'key is lessonId::questionId');
ok(curatedReviewKey(null, 'q1') === null, 'no key without a lesson id');
ok(curatedReviewKey('ae7-drag', null) === null, 'no key without a question id');
ok(isCuratedReviewKey('ae7-drag::q3'), 'curated key recognised');
ok(!isCuratedReviewKey('add-decimals-1'), 'a generator id is not a curated key');
eq(parseCuratedReviewKey('ae7-drag::q3'), { lessonId: 'ae7-drag', questionId: 'q3' }, 'key round-trips');
ok(parseCuratedReviewKey('add-decimals-1') === null, 'generator id does not parse as curated');
ok(parseCuratedReviewKey('::q1') === null, 'empty lesson id rejected');
ok(parseCuratedReviewKey('ae7-drag::') === null, 'empty question id rejected');

// every question of a lesson gets a distinct key even though ids repeat
const k1 = curatedReviewKey('ae7-drag', 'q1');
const k2 = curatedReviewKey('ae7-lift', 'q1');
ok(k1 !== k2, "two lessons' q1 do not collide");

// ---- 2. the interval ladder is SHARED, not re-implemented ----------------
const first = nextReviewScheduleEntry(undefined, true, '2026-11-26');
ok(first.intervalDays === 1, 'first correct review is due in 1 day');
const second = nextReviewScheduleEntry(first, true, '2026-11-27');
ok(second.intervalDays === 3, 'then 3');
const third = nextReviewScheduleEntry(second, true, '2026-11-30');
ok(third.intervalDays === 7, 'then 7');
const missed = nextReviewScheduleEntry(third, false, '2026-12-07');
ok(missed.intervalDays === 1, 'a miss resets to 1 day');

// ---- 3. due selection ----------------------------------------------------
const TODAY = '2026-11-26';
const schedule = {
  'add-decimals-1': { nextDueDate: '2026-11-01' },          // generator, not ours
  'ae7-drag::q1': { nextDueDate: '2026-11-20' },            // due, oldest
  'ae7-drag::q2': { nextDueDate: '2026-11-26' },            // due today
  'tech7-loops::q1': { nextDueDate: '2026-12-30' },         // not yet
  'ss7-maps::q9': { nextDueDate: '2026-11-25' },            // due
  'broken::': { nextDueDate: '2026-11-01' }                 // unparseable
};
const due = dueCuratedReviews(schedule, TODAY);
eq(due.map((d) => d.key), ['ae7-drag::q1', 'ss7-maps::q9', 'ae7-drag::q2'], 'due list is curated-only, oldest first');
ok(!due.some((d) => d.key === 'add-decimals-1'), 'generator rows are never served as curated review');
ok(!due.some((d) => d.key === 'tech7-loops::q1'), 'a future due date is not due');
ok(dueCuratedReviews({}, TODAY).length === 0, 'empty schedule yields nothing');

// ---- 4. no collision with the real generator pool ------------------------
ok(realTemplates.length > 0, 'the real generator pool loaded');
ok(
  realTemplates.every((t) => !String(t.id).includes(CURATED_REVIEW_SEPARATOR)),
  'no generator template id contains the curated separator'
);
ok(
  realTemplates.every((t) => !isCuratedReviewKey(t.id)),
  'no real generator id is mistaken for a curated key'
);

// ---- 5. set building -----------------------------------------------------
const lessons = [
  {
    id: 'ae7-drag',
    subject: 'aerospace',
    title: 'Drag',
    questions: [
      { id: 'q1', type: 'choice', prompt: 'A', choices: ['x'], answer: 0, xp: 10 },
      { id: 'q2', type: 'choice', prompt: 'B', choices: ['y'], answer: 0, xp: 10 }
    ]
  },
  {
    id: 'ss7-maps',
    subject: 'socialStudies',
    title: 'Maps',
    questions: [{ id: 'q9', type: 'choice', prompt: 'C', choices: ['z'], answer: 0, xp: 10 }]
  }
];
const set = buildCuratedReviewSet({ reviewSchedule: schedule, allLessons: lessons, today: TODAY });
ok(set !== null, 'a set is built when something is due');
eq(set.questions.map((q) => q.id), ['q1', 'q2', 'q3'], 'questions are renumbered q1..qN');
eq(
  set.questions.map((q) => q.reviewKey),
  ['ae7-drag::q1', 'ss7-maps::q9', 'ae7-drag::q2'],
  'each question carries its real identity as reviewKey'
);
ok(set.questions.every((q) => q.prompt), 'real question content is carried through');
ok(set.isCuratedReview === true, 'the set is flagged as a curated review');
ok(set.isPractice === true, 'the set is flagged as practice so the engine treats it as a drill');
ok(new Set(set.questions.map((q) => q.id)).size === set.questions.length, 'no two questions share an id');

const capped = buildCuratedReviewSet({ reviewSchedule: schedule, allLessons: lessons, today: TODAY, count: 2 });
ok(capped.questions.length === 2, 'count caps the set');
const filtered = buildCuratedReviewSet({ reviewSchedule: schedule, allLessons: lessons, today: TODAY, subject: 'socialStudies' });
eq(filtered.questions.map((q) => q.reviewKey), ['ss7-maps::q9'], 'subject filter selects one subject');
ok(buildCuratedReviewSet({ reviewSchedule: {}, allLessons: lessons, today: TODAY }) === null, 'nothing due yields null, not an empty drill');

// a schedule row whose lesson or question has since been retired must not throw
const stale = { 'gone-lesson::q1': { nextDueDate: '2026-01-01' }, 'ae7-drag::q77': { nextDueDate: '2026-01-01' } };
ok(buildCuratedReviewSet({ reviewSchedule: stale, allLessons: lessons, today: TODAY }) === null, 'retired content is skipped, not fatal');

// ---- 6. the scorer passes reviewKey back ---------------------------------
const scored = scoreLessonAttempt(set, { q1: 0, q2: 0, q3: 0 });
ok(
  scored.results.every((r) => typeof r.reviewKey === 'string'),
  'scoreLessonAttempt returns reviewKey for review questions'
);
const plainLesson = { id: 'ae7-drag', questions: lessons[0].questions };
const plainScored = scoreLessonAttempt(plainLesson, { q1: 0, q2: 0 });
ok(plainScored.results.every((r) => r.reviewKey === null), 'an ordinary lesson scores with reviewKey null');

// ---- 7. THE REAL STORE LOOP, EXECUTED ------------------------------------
const storeSrc = fs.readFileSync('src/store/useAppStore.js', 'utf8');
const start = storeSrc.indexOf('for (const r of attemptResult.results) {');
ok(start > -1, 'the scheduling loop was found in the store');
let depth = 0, end = -1;
for (let i = storeSrc.indexOf('{', start); i < storeSrc.length; i += 1) {
  if (storeSrc[i] === '{') depth += 1;
  else if (storeSrc[i] === '}') { depth -= 1; if (depth === 0) { end = i + 1; break; } }
}
const loopSrc = storeSrc.slice(start, end);

function runLoop(results, lessonId) {
  let reviewSchedule = {};
  const scheduleWrites = [];
  const fn = new Function(
    'attemptResult', 'lessonId', 'today', 'nextReviewScheduleEntry', 'curatedReviewKey', 'saveReviewScheduleEntry', 'state',
    `let reviewSchedule = {}; const scheduleWrites = [];
     ${loopSrc}
     return { reviewSchedule, scheduleWrites };`
  );
  return fn({ results }, lessonId, TODAY, nextReviewScheduleEntry, curatedReviewKey, (k) => k, { reviewSchedule, scheduleWrites });
}

const generatorRun = runLoop([{ questionId: 'q1', correct: true, templateId: 'add-decimals-1', reviewKey: null }], 'daily-practice-math');
eq(Object.keys(generatorRun.reviewSchedule), ['add-decimals-1'], 'a generator question still schedules under its template id');

const curatedRun = runLoop([{ questionId: 'q4', correct: true, templateId: null, reviewKey: null }], 'ae7-drag');
eq(Object.keys(curatedRun.reviewSchedule), ['ae7-drag::q4'], 'a curated lesson question now schedules — the whole point of this fix');

const reviewRun = runLoop([{ questionId: 'q1', correct: false, templateId: null, reviewKey: 'ss7-maps::q9' }], 'curated-review-all-2026-11-26');
eq(Object.keys(reviewRun.reviewSchedule), ['ss7-maps::q9'], 'a served review question schedules back to its SOURCE lesson, not the review set');
ok(reviewRun.reviewSchedule['ss7-maps::q9'].lastResult === 'miss', 'a wrong review answer records a miss');

const pendingRun = runLoop([{ questionId: 'q1', correct: null, awaitingParentGrade: true, templateId: null, reviewKey: null }], 'ae7-drag');
eq(Object.keys(pendingRun.reviewSchedule), [], 'a short answer awaiting a parent grade schedules nothing');

const mixedRun = runLoop(
  [
    { questionId: 'q1', correct: true, templateId: null, reviewKey: null },
    { questionId: 'q2', correct: false, templateId: null, reviewKey: null },
    { questionId: 'q3', correct: null, awaitingParentGrade: true, templateId: null, reviewKey: null }
  ],
  'tech7-loops'
);
eq(Object.keys(mixedRun.reviewSchedule).sort(), ['tech7-loops::q1', 'tech7-loops::q2'], 'a mixed lesson schedules only what was graded');
ok(mixedRun.reviewSchedule['tech7-loops::q1'].intervalDays === 1, 'a correct first answer is due in 1 day');
ok(mixedRun.reviewSchedule['tech7-loops::q2'].lastResult === 'miss', 'a wrong answer is recorded as a miss');
ok(mixedRun.scheduleWrites.length === 2, 'one write per graded question');

// ---- 8. END TO END: build -> serve -> score -> schedule back --------------
//
// The whole point of the fix in one test. A question answered inside a REVIEW
// set must schedule against the lesson it came from, never against the review
// set's own id — otherwise every review writes to a throwaway key and the
// ladder never advances.
const e2eSchedule = { 'ae7-drag::q2': { nextDueDate: '2026-11-20', intervalDays: 3 } };
const e2eSet = buildCuratedReviewSet({ reviewSchedule: e2eSchedule, allLessons: lessons, today: TODAY });
ok(e2eSet !== null, 'e2e: a set is built from a due question');
ok(e2eSet.id.startsWith('curated-review-'), 'e2e: the set has its own id, distinct from any lesson');

const e2eScored = scoreLessonAttempt(e2eSet, { q1: 0 });
const e2eRun = runLoop(e2eScored.results, e2eSet.id);
eq(Object.keys(e2eRun.reviewSchedule), ['ae7-drag::q2'], 'e2e: the result schedules back to the SOURCE lesson');
ok(!Object.keys(e2eRun.reviewSchedule).some((k) => k.startsWith('curated-review-')), 'e2e: nothing is scheduled against the review set itself');

// and the interval advances off the PRIOR row rather than restarting at 1
const advanced = nextReviewScheduleEntry(e2eSchedule['ae7-drag::q2'], true, TODAY);
ok(advanced.intervalDays === 7, 'e2e: a correct review advances 3 -> 7, it does not restart');

// a question that is due and answered WRONG comes straight back tomorrow
const wrongRun = runLoop(
  [{ questionId: 'q1', correct: false, templateId: null, reviewKey: 'ae7-drag::q2' }],
  e2eSet.id
);
ok(wrongRun.reviewSchedule['ae7-drag::q2'].intervalDays === 1, 'e2e: a missed review returns tomorrow');

// ---------------------------------------------------------------------------
for (const f of fails) console.log('FAIL  ' + f);
console.log(`\n${pass} passed / ${fails.length} failed`);
process.exit(fails.length ? 1 : 0);
