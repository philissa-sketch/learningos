// ---------------------------------------------------------------------------
// A SUBJECT WITH A DAILY BLOCK CANNOT BE ABSENT FROM PACING.
// Run: ACADEMY=lamar node scripts/verify-course-pacing.mjs
//
// Nov 30, 2026. The parent, reading the exam board: "So he hasn't been
// completing Technology?" He had — seven lessons, every one mastered at
// 90-100%. He was also seven of forty, in a subject that owns a block five
// days a week, and nothing had told her.
//
// One line was the whole cause:
//
//     const quarters = yearPacing(khanAcademyAssignments || []);
//
// Pacing counted Khan rows. Technology has six of those, two done, none left
// before Summer, so the panel called it the healthiest subject on the board.
// Aerospace, Social Studies and Robotics were invisible the same way — the
// four subjects that ARE the Mission Control curriculum.
//
// ---- WHAT THIS GUARD HOLDS ----
//
//   1. every daily-block subject with lessons appears in course pacing
//   2. the arithmetic is right, and runs on real dates
//   3. the rate he has actually kept includes the empty weeks
//   4. a subject needing more than its blocks can hold is called unfittable
//      rather than handed a faster rate
//   5. the combined weekly load is reported, because her constraint is
//      "I don't want there to be an overwhelming amount of work for him" and
//      no single row can show the total
// ---------------------------------------------------------------------------
import './lib/academy-under-test.mjs';
import { academyUnderTest } from './lib/academy-under-test.mjs';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;
const read = (rel) => readFileSync(path.join(REPO, rel), 'utf8');

const { installAcademyContent, academyContent } = await import(moduleUrl('src/content/academyContent.js'));
installAcademyContent(await import(moduleUrl(`src/academies/${academyUnderTest}/content.js`)), academyUnderTest);
const { coursePacing, subjectCourse, demonstratedRate, courseNote } = await import(moduleUrl('src/lib/coursePacing.js'));
const { DAILY_SUBJECTS } = await import(moduleUrl('src/lib/pacing.js'));

let pass = 0;
const fails = [];
const ok = (cond, label) => (cond ? (pass += 1) : fails.push(label));

const { allLessons = [] } = academyContent().lessons;

// ---- 1. no daily-block subject may be missing -------------------------
const out = coursePacing({
  lessons: allLessons,
  lessonProgress: {},
  subjects: DAILY_SUBJECTS,
  today: '2026-11-30',
  lastDay: '2027-05-26'
});
const paced = new Set(out.rows.map((r) => r.subject));
const withLessons = DAILY_SUBJECTS.filter((s) =>
  allLessons.some((l) => l.subject === s && !/^exam-/.test(l.id || ''))
);
ok(withLessons.length > 0, `daily-block subjects carry lesson courses (${withLessons.length})`);
for (const subject of withLessons) {
  ok(paced.has(subject), `${subject} appears in course pacing — the bug was a subject being absent entirely`);
}
ok(out.rows.every((r) => r.total > 0), 'every paced row actually has lessons behind it');

// ---- 2. the arithmetic ------------------------------------------------
const LESSONS = [
  { id: 'x-1', subject: 'technology', quarter: 'Q1 2026-2027' },
  { id: 'x-2', subject: 'technology', quarter: 'Q1 2026-2027' },
  { id: 'x-3', subject: 'technology', quarter: 'Q2 2026-2027' },
  { id: 'x-4', subject: 'technology', quarter: 'Summer 2027' },
  { id: 'exam-technology-q1', subject: 'technology', quarter: 'Q1 2026-2027' }
];
const PROGRESS = {
  'x-1': { mastered: true, lastCompletedDate: '2026-09-01' },
  'x-2': { mastered: true, lastCompletedDate: '2026-11-01' }
};
const row = subjectCourse({
  subject: 'technology', lessons: LESSONS, lessonProgress: PROGRESS,
  today: '2026-11-30', lastDay: '2027-05-26', blocksPerWeek: 5
});
ok(row.total === 4, `the quarterly exam is not paced as a lesson (total ${row.total}, expected 4)`);
ok(row.done === 2, 'mastered lessons are counted as done');
ok(row.remaining === 1, `only PRE-SUMMER lessons are counted as remaining (got ${row.remaining})`);
ok(row.summerRows === 1, 'Summer rows are reported separately, as the valve they are');

// ---- 3. his real pace includes the weeks that went by empty -----------
// Sep 1 to Nov 1 is about 8.7 weeks for 2 lessons: ~0.23/wk. A rate that
// dropped the empty weeks would read far higher and promise a pace the year
// has never seen.
ok(row.demonstrated !== null && row.demonstrated < 0.4,
  `the demonstrated rate spans the gap rather than hiding it (got ${row.demonstrated})`);
ok(demonstratedRate(['2026-09-01']) === null,
  'one lesson is not a rate');
ok(demonstratedRate([]) === null, 'no lessons is not a rate either');

// ---- 4. unfittable is named, not converted into a faster demand -------
const crowded = subjectCourse({
  subject: 'technology',
  lessons: Array.from({ length: 300 }, (_, i) => ({ id: `c-${i}`, subject: 'technology', quarter: 'Q2 2026-2027' })),
  lessonProgress: {},
  today: '2026-11-30', lastDay: '2027-05-26', blocksPerWeek: 5
});
ok(crowded.state === 'overflow', `a course beyond its own blocks is 'overflow' (got ${crowded.state})`);
const note = courseNote(crowded, 'Technology');
ok(/cannot fit/i.test(note), 'the overflow sentence says it cannot fit as it stands');
ok(/Summer|shorter list/i.test(note), '...and names the valve');
/**
 * This assertion was `!/faster pace/` on its first run and went red against the
 * very sentence it wanted — "...not a faster pace" says the right thing and
 * contains the wrong words. Matching a phrase cannot tell a demand from its
 * negation, so what is checked now is the demand itself.
 */
const DEMANDS = /he (?:must|has to|needs to|should)\b|work harder|catch up|push him|more effort/i;
ok(!DEMANDS.test(note),
  `the sentence never turns a planning problem into a demand on the child — got: ${note}`);
for (const state of ['overflow', 'stretch', 'unstarted']) {
  const r = { ...crowded, state, remaining: 12, required: 1.4, demonstrated: 0.5, summerRows: 0, total: 20, blocksPerWeek: 5 };
  ok(!DEMANDS.test(courseNote(r, 'Technology')), `the '${state}' sentence makes no demand on him either`);
}

const behind = subjectCourse({
  subject: 'technology', lessons: LESSONS, lessonProgress: PROGRESS,
  today: '2026-11-30', lastDay: '2026-12-07', blocksPerWeek: 5
});
ok(['stretch', 'overflow'].includes(behind.state),
  `a course wanting more than his kept pace is flagged (got ${behind.state})`);

// ---- 5. the combined load is reported and shown -----------------------
ok(typeof out.combinedPerWeek === 'number' && out.combinedPerWeek > 0,
  'course pacing reports the combined weekly load across the daily subjects');
const panel = read('src/components/Dashboard/PacingSection.jsx');
ok(/combinedPerWeek/.test(panel),
  'the panel prints that combined figure — one row never shows what makes a week heavy');
ok(/coursePacing\(/.test(panel) && /DAILY_SUBJECTS/.test(panel),
  'the panel feeds course pacing every daily-block subject, not a hand-written list');

if (fails.length) {
  console.log(`\n${pass} passed, ${fails.length} failed`);
  fails.forEach((f) => console.log(`  FAIL: ${f}`));
  console.log(`\n${fails.length} CHECK(S) FAILED`);
  process.exit(1);
}
console.log(`verify-course-pacing: ${pass} checks passed`);
