// ---------------------------------------------------------------------------
// PER-LEARNER PACING. Run: node scripts/verify-learner-pacing.mjs
//
// Audit (Dec 16, 2026): "the learner profile drives nothing; mastery
// thresholds are hard-coded." The profile's Pacing section now sets the pass
// mark, the practice bar, when a learner may move on, and review spacing.
// These checks hold that an unanswered profile changes nothing, that each
// answer reaches the engine, and that review spacing never stalls the ladder.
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

const P = await import(moduleUrl('src/engine/learnerPacing.js'));
const S = await import(moduleUrl('src/engine/lessonScoring.js'));
const D = await import(moduleUrl('src/engine/dailyPractice.js'));
const LP = await import(moduleUrl('src/lib/learnerProfile.js'));

const section = LP.profileSection('pacing');
ok(Boolean(section), 'the profile has a Pacing section');
for (const q of section.questions) {
  const table = P.PACING_CHOICES[q.id];
  ok(table && q.options.every((o) => o in table) && Object.keys(table).every((k) => q.options.includes(k)), `every "${q.id}" option has a value, and every value an option`);
}

const none = P.pacingFromProfile({});
ok(JSON.stringify(none) === JSON.stringify(P.DEFAULT_PACING), 'no Pacing answers means today\'s defaults');
ok(P.DEFAULT_PACING.masteryThreshold === S.MASTERY_THRESHOLD && P.DEFAULT_PACING.moveOnAttempts === S.MOVE_ON_ATTEMPTS && P.DEFAULT_PACING.moveOnAccuracy === S.MOVE_ON_ACCURACY, 'defaults match the old constants');

const profile = { pacing: { section: 'pacing', answers: { passMark: '80%', moveOn: 'Never: they must reach the pass mark', reviewSpacing: 'Further apart (less review)', practiceBar: '70%' } } };
const custom = P.pacingFromProfile(profile);
ok(custom.masteryThreshold === 0.8 && custom.practiceThreshold === 0.7 && custom.moveOnAttempts === Infinity && custom.reviewSpacing === 1.5, 'each answer becomes its number');
ok(P.pacingFromProfile({ pacing: { answers: { passMark: 'banana' } } }).masteryThreshold === 0.9, 'an unknown answer keeps the default');

const lesson = { id: 'l1', questions: [1, 2, 3, 4, 5].map((n) => ({ id: 'q' + n, type: 'multiple-choice', answer: 'a', xp: 1 })) };
const answers = { q1: 'a', q2: 'a', q3: 'a', q4: 'a', q5: 'b' };
P.setActivePacing(P.DEFAULT_PACING);
ok(S.scoreLessonAttempt(lesson, answers).mastered === false, 'default: 80% does not master');
P.setActivePacing(custom);
ok(S.scoreLessonAttempt(lesson, answers).mastered === true, 'pass mark 80%: 80% masters');
ok(!S.isMovedOn({ attempts: 5, bestAccuracy: 0.85 }), '"never" means no moving on without mastery');
P.setActivePacing(P.pacingFromProfile({ pacing: { answers: { moveOn: 'After 3 tries at 80% or better' } } }));
ok(!S.isMovedOn({ attempts: 2, bestAccuracy: 0.85 }) && S.isMovedOn({ attempts: 3, bestAccuracy: 0.85 }), '"3 tries" moves on at the third try');
P.setActivePacing(null);
ok(S.isMovedOn({ attempts: 2, bestAccuracy: 0.85 }) && P.passMarkLabel() === '90%', 'clearing the pacing returns to the defaults');

let row;
const walk = (spacing) => {
  row = undefined; const steps = [];
  for (let i = 0; i < 6; i += 1) { row = D.nextReviewScheduleEntry(row, true, '2027-01-04', spacing); steps.push(row.intervalDays); }
  return steps;
};
ok(JSON.stringify(walk(1)) === JSON.stringify(walk(0.6)) && JSON.stringify(walk(1)) === JSON.stringify([1, 3, 7, 14, 28, 56]), 'review spacing never changes the ladder steps');
ok(D.nextReviewScheduleEntry({ intervalDays: 3 }, true, '2027-01-04', 1.5).nextDueDate === '2027-01-15', 'further apart stretches the wait (7 days becomes 11)');
ok(D.nextReviewScheduleEntry({ intervalDays: 3 }, true, '2027-01-04', 0.6).nextDueDate === '2027-01-08', 'closer together shortens it (7 days becomes 4)');
ok(D.nextReviewScheduleEntry({ intervalDays: 14 }, false, '2027-01-04', 1.5).nextDueDate === '2027-01-05', 'a miss is always back tomorrow');

const store = read('src/store/useAppStore.js');
ok(/useAppStore\.subscribe\([\s\S]{0,200}setActivePacing\(pacingFromProfile/.test(store), 'the store keeps the running school\'s pacing in step with its profile');
ok(/activePacing\(\)\.practiceThreshold/.test(read('src/engine/LessonEngine.jsx')), 'the in-lesson practice bar comes from the pacing');
for (const f of ['src/components/Lesson/FeedbackPanel.jsx', 'src/components/Lesson/ReteachPanel.jsx', 'src/components/Morning/MorningMeeting.jsx', 'src/components/Dashboard/MissionControlDashboard.jsx']) {
  ok(/passMarkLabel\(\)/.test(read(f)) && !/\b90% masters|90%\+ needed/.test(read(f)), `${path.basename(f)} shows the learner's pass mark, not a fixed 90%`);
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
