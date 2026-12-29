// ---------------------------------------------------------------------------
// THE WEEKLY GRADING REVIEW. Run: node scripts/verify-grading-review.mjs
//
// Dec 20, 2026: the parent wants a grader that also checks the work is right
// about the subject. She chose: Claude grades weekly from his export and
// hands back a file. This holds the import's promises:
//   - it enters the grade with the review (parent asked, same day), after a backup
//   - graded work is left alone; unknown rows are counted, not invented
//   - malformed items are skipped
//   - her grading screens show the review, so she can see why and change it
//   - "In his own words" answers can be graded too
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');
const R = await import(pathToFileURL(path.join(REPO, 'src/lib/gradingReview.js')).href);

let passed = 0;
const failures = [];
function ok(cond, label) {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label); }
}

const writingEntries = [
  { id: 1, promptId: 'w1', completedAt: '2026-12-01T10:00:00Z', grade: null },
  { id: 2, promptId: 'w2', completedAt: '2026-12-02T10:00:00Z', grade: 'B+' }
];
const academicAssignments = [{ id: 9, slotId: 'sci-q2-a', grade: null }];
const file = {
  kind: R.REVIEW_KIND, version: 1, reviewedAt: '2026-12-20T17:00:00Z',
  items: [
    { table: 'writingEntries', match: { promptId: 'w1', completedAt: '2026-12-01T10:00:00Z' }, rubric: { structure: 3, clarity: 3, detail: 2, mechanics: 2 }, accuracy: 2, accuracyNote: 'Lift is not caused by the engine.', letter: 'C', percent: 75, comment: 'x', noteForHim: 'y' },
    { table: 'writingEntries', match: { promptId: 'w2', completedAt: '2026-12-02T10:00:00Z' }, letter: 'A' },
    { table: 'writingEntries', match: { promptId: 'nope', completedAt: 'z' }, letter: 'A' },
    { table: 'academicAssignments', match: { slotId: 'sci-q2-a' }, letter: 'B-', accuracy: 3 },
    { table: 'writingEntries', match: { promptId: 'w1', completedAt: '2026-12-01T10:00:00Z' }, letter: 'Z+' },
    { table: 'portfolio', match: {}, letter: 'A' }
  ]
};
const plan = R.planReviewImport(file, { writingEntries, academicAssignments });
ok(plan.attach.length === 2, 'the two ungraded matches get a review');
ok(plan.alreadyGraded === 1, 'graded work is left alone');
ok(plan.notFound === 1, 'a row this computer lacks is counted, not invented');
ok(plan.skipped === 2, 'a bad letter or an unknown table is skipped');
const w = plan.attach.find((a) => a.table === 'writingEntries');
ok(w.review.rubric && w.review.rubric.detail === 2 && w.review.accuracy === 2, 'rubric and subject score come through');
ok(w.review.letter === 'C', 'the letter comes through');
ok(R.planReviewImport({ items: [] }, {}).attach.length === 0 && !R.isReviewFile({ items: [] }), 'other files are refused');

const store = read('src/store/useAppStore.js');
const action = store.slice(store.indexOf('async importGradingReview('), store.indexOf('async gradeWritingEntryRubric('));
ok(/grade: review\.letter/.test(action) && /review,/.test(action), 'the store import enters the grade and keeps the review');
ok(/gradePercent = review\.percent/.test(action), 'a journal grade gets a percent, so it counts toward ELA');
ok(/readAt = gradedAt/.test(action), 'a graded explanation clears from the board');
ok(/backUpFirst\(\)/.test(read('src/components/Dashboard/GradingReviewImport.jsx')), 'a backup is made before grades go in');
ok(/<GradingReviewImport \/>/.test(read('src/components/Dashboard/MissionControlBoard.jsx')), 'the Sunday board has the import button');
const se = R.planReviewImport({ kind: R.REVIEW_KIND, items: [{ table: 'selfExplanations', match: { syncId: 's1' }, letter: 'F' }] }, { selfExplanations: [{ id: 5, syncId: 's1', grade: null }] });
ok(se.attach.length === 1 && se.attach[0].id === 5, 'explanations match on syncId');
const dash = read('src/components/Dashboard/ParentDashboard.jsx');
ok(/<GradingReviewImport \/>/.test(dash), 'the journal screen has Import grading review');
ok(/<ReviewBox/.test(dash) && /setScores\(\{ \.\.\.entry\.review\.rubric \}\)/.test(dash), 'the review shows and Use these only fills scores');
ok(/<ReviewBox/.test(read('src/components/Academic/AssignmentFormatPicker.jsx')), 'assignment grading shows the review');

// Late work (parent, Dec 20): reopen instead of grade.
const ro = R.planReviewImport({ kind: R.REVIEW_KIND, items: [
  { table: 'academicAssignments', match: { slotId: 'late' }, reopen: true },
  { table: 'academicAssignments', match: { slotId: 'mine' }, reopen: true },
  { table: 'writingEntries', match: { promptId: 'w1', completedAt: '2026-12-01T10:00:00Z' }, reopen: true }
] }, { academicAssignments: [
  { id: 1, slotId: 'late', grade: 'F', review: { letter: 'F' } },
  { id: 2, slotId: 'mine', grade: 'B' }
], writingEntries });
ok(ro.attach.length === 1 && ro.attach[0].review.reopen === true, 'a reopen undoes our own F but never her grade');
ok(ro.skipped === 1, 'reopen is for assignments only');
ok(/reopenedAt: gradedAt, grade: null/.test(store), 'a reopen puts it back in progress with no completion');
const merge = store.slice(store.indexOf('const reopenWins'), store.indexOf('const reopenWins') + 900);
ok(/incoming\.reopenedAt > \(local\.completedAt/.test(merge), 'a reopen travels to his computer and beats his old completion');
ok(/staleCompletion/.test(merge), 'his old "completed" cannot undo the reopen on her computer');


// ---- Missing Journal work (Dec 29, 2026): an F for a piece never started ----
const missingItem = { table: 'writingEntries', missing: true, letter: 'F', percent: 0, noteForHim: 'Not turned in by Jan 3.',
  match: { promptId: 'w7-lab', weekStart: '2026-11-02', completedAt: '2026-11-06T17:00:00.000Z' } };
const mp = R.planReviewImport({ kind: R.REVIEW_KIND, reviewedAt: '2027-01-04', items: [missingItem, missingItem] }, { writingEntries: [] });
ok(mp.create.length === 1 && mp.create[0].row.grade === 'F' && mp.create[0].row.missing === true && mp.create[0].row.gradePercent === 0, 'a missing piece is created with its F (once, even if listed twice)');
ok(mp.create[0].row.completedAt === '2026-11-06T17:00:00.000Z' && mp.create[0].row.text === '', 'it is empty and dated inside its week, so the calendar row closes');
const handed = R.planReviewImport({ kind: R.REVIEW_KIND, items: [missingItem] }, { writingEntries: [{ id: 4, promptId: 'w7-lab', completedAt: '2027-01-02T20:00:00Z', grade: null }] });
ok(handed.create.length === 0 && handed.turnedIn === 1, 'if he turned it in (even late), no F goes over his work');
const older = R.planReviewImport({ kind: R.REVIEW_KIND, items: [missingItem] }, { writingEntries: [{ id: 5, promptId: 'w7-lab', completedAt: '2026-09-10T20:00:00Z' }] });
ok(older.create.length === 1, 'an entry for the same prompt from an earlier week does not count');
const again = R.planReviewImport({ kind: R.REVIEW_KIND, items: [missingItem] }, { writingEntries: [{ id: 6, ...mp.create[0].row }] });
ok(again.create.length === 0, 'importing the same file twice adds nothing');
ok(R.planReviewImport({ kind: R.REVIEW_KIND, items: [{ ...missingItem, match: { promptId: 'w7-lab' } }] }, {}).skipped === 1, 'a missing item without its week is refused');
ok(R.planReviewImport({ kind: R.REVIEW_KIND, items: [{ ...missingItem, table: 'academicAssignments' }] }, {}).skipped === 1, 'missing is for Journal pieces only');
ok(/for \(const \{ row \} of plan\.create\)[\s\S]{0,200}saveWritingEntry\(fresh\)/.test(store), 'the import creates the entry');
ok(/missingGraded/.test(read('src/components/Dashboard/GradingReviewImport.jsx')), 'the import says how many missing pieces got an F');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
