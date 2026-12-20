// ---------------------------------------------------------------------------
// ADAPTING WHEN HE STRUGGLES. Run: node scripts/verify-adaptivity.mjs
//
// The parent (Dec 20, 2026) chose all three: reteach before a retry, slow a
// struggling subject (Review first on Today), and a "Struggling now" list.
// Mastery must stay 90% and moving on must stay 2 tries at 80%+.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');

let passed = 0;
const failures = [];
function ok(cond, label) {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label); }
}

const S = await import(moduleUrl('src/engine/lessonScoring.js'));
const R = await import(moduleUrl('src/engine/curatedReview.js'));

ok(S.MASTERY_THRESHOLD === 0.9 && S.MOVE_ON_ATTEMPTS === 2 && S.MOVE_ON_ACCURACY === 0.8, 'mastery 90% and move-on 2 tries at 80% are unchanged');

const lesson = { id: 'L1', subject: 'aerospace', title: 'Lift', questions: [
  { id: 'q1', type: 'choice', prompt: 'A?', choices: ['x', 'y'], answer: 1, explanation: 'because' },
  { id: 'q2', type: 'numeric', prompt: 'B?', answer: '42' },
  { id: 'q3', type: 'choice', prompt: 'C?', choices: ['p', 'q'], answer: 0 }
] };
ok(!S.needsReteach(null, lesson), 'never tried: no reteach');
ok(S.needsReteach({ attempts: 1, bestAccuracy: 0.6 }, lesson), 'one try at 60%: reteach');
ok(!S.isStruggling({ attempts: 1, bestAccuracy: 0.6 }, lesson), '...but not yet struggling');
ok(S.isStruggling({ attempts: 2, bestAccuracy: 0.7 }, lesson), 'two tries under 80%: struggling');
ok(!S.needsReteach({ attempts: 1, bestAccuracy: 0.85 }, lesson), '80% or better: no reteach');
ok(!S.needsReteach({ attempts: 3, bestAccuracy: 0.6, mastered: true }, lesson), 'mastered: no reteach');
ok(!S.needsReteach({ attempts: 2, bestAccuracy: 0.5 }, { ...lesson, isQuarterlyExam: true }), 'a quarterly exam never reteaches');
ok(!S.needsReteach({ attempts: 2, bestAccuracy: 0.5 }, { ...lesson, isCuratedReview: true }), 'a review drill never reteaches');

const list = S.strugglingLessons(
  [lesson, { id: 'L2', subject: 'technology', questions: [] }, { id: 'L3', subject: 'technology', questions: [] }],
  { L1: { attempts: 1, bestAccuracy: 0.6 }, L2: { attempts: 3, bestAccuracy: 0.7, lastAccuracy: 0.5 }, L3: { attempts: 1, bestAccuracy: 0.95, mastered: true } }
);
ok(list.length === 2 && list[0].lesson.id === 'L2' && list[0].struggling, 'Struggling now lists open lessons under 80%, review-first ones on top');

const set = R.buildStruggleReviewSet({ lesson, progress: { lastMissed: ['q1', 'q3'] }, reviewSchedule: {}, allLessons: [lesson], today: '2026-12-21' });
ok(set && set.questions.length === 2 && set.isPractice && set.questions[0].reviewKey === R.curatedReviewKey('L1', 'q1'), 'Review first drill holds the missed questions, as practice, with their review keys');
ok(R.buildStruggleReviewSet({ lesson, progress: { lastMissed: [] }, today: '2026-12-21' }) === null, 'nothing missed and nothing due: no drill');

const store = read('src/store/useAppStore.js');
ok(/lastMissed,/.test(store) && /lastAccuracy:/.test(store) && /Array\.isArray\(row\.lastMissed\)/.test(store), 'each attempt saves what was missed, and it survives a reload');
const engine = read('src/engine/LessonEngine.jsx');
ok(/needsReteach\(priorProgress, lesson\) \? 'reteach'/.test(engine) && /<ReteachPanel/.test(engine), 'a lesson under 80% opens with the reteach');
const today = read('src/components/Dashboard/MissionControlDashboard.jsx');
ok(/isStruggling\(ownProgress, mission\)/.test(today) && /actionLabel="Review first"/.test(today), 'Today puts Review first ahead of a struggling retry');
const board = read('src/components/Dashboard/MissionControlBoard.jsx');
ok(/<StrugglingNowCard \/>/.test(board), 'the parent board shows Struggling now');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
