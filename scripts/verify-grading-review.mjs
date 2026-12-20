// ---------------------------------------------------------------------------
// THE WEEKLY GRADING REVIEW. Run: node scripts/verify-grading-review.mjs
//
// Dec 20, 2026: the parent wants a grader that also checks the work is right
// about the subject. She chose: Claude grades weekly from his export and
// hands back a file. This holds the import's promises:
//   - it attaches a review; it never writes a grade
//   - graded work is left alone; unknown rows are counted, not invented
//   - malformed items are skipped
//   - her grading screens show the review, and "Use these" only fills scores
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
ok(!('grade' in w.review) && !('gradedAt' in w.review), 'a review carries no grade field');
ok(R.planReviewImport({ items: [] }, {}).attach.length === 0 && !R.isReviewFile({ items: [] }), 'other files are refused');

const store = read('src/store/useAppStore.js');
const action = store.slice(store.indexOf('async importGradingReview('), store.indexOf('async gradeWritingEntryRubric('));
ok(/\{ review \}/.test(action) && !/grade:/.test(action) && !/gradedAt/.test(action), 'the store import writes only the review');
const dash = read('src/components/Dashboard/ParentDashboard.jsx');
ok(/<GradingReviewImport \/>/.test(dash), 'the journal screen has Import grading review');
ok(/<ReviewBox/.test(dash) && /setScores\(\{ \.\.\.entry\.review\.rubric \}\)/.test(dash), 'the review shows and Use these only fills scores');
ok(/<ReviewBox/.test(read('src/components/Academic/AssignmentFormatPicker.jsx')), 'assignment grading shows the review');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
