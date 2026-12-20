// ---------------------------------------------------------------------------
// TWO TRIES AT 80% OPENS THE NEXT LESSON. Run: node scripts/verify-move-on.mjs
//
// Dec 20, 2026: the 90% gate froze Technology on one lesson for days (80%
// twice) because getTodaysMission serves the first lesson not mastered. The
// parent chose "move on after 2 tries at 80%+; missed questions go to Review".
// This holds the rule AND what it must not change:
//   - mastery is still 90% and still the only "mastered"
//   - one try, or under 80%, does not move on
//   - a Quarterly Exam never moves on
//   - getTodaysMission and the exam unlock both use the shared rule
//   - missed curated questions are still scheduled into Review
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;
const S = await import(moduleUrl('src/engine/lessonScoring.js'));

let passed = 0;
const failures = [];
function ok(cond, label) {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label); }
}

ok(S.MASTERY_THRESHOLD === 0.9, 'mastery is still 90%');
ok(S.isMovedOn({ attempts: 2, bestAccuracy: 0.8, mastered: false }) === true, '2 tries at 80% moves on');
ok(S.isMovedOn({ attempts: 1, bestAccuracy: 0.85, mastered: false }) === false, 'one try does not move on');
ok(S.isMovedOn({ attempts: 5, bestAccuracy: 0.75, mastered: false }) === false, 'under 80% never moves on, however many tries');
ok(S.isMovedOn({ attempts: 3, bestAccuracy: 0.95, mastered: true }) === false, 'a mastered lesson is mastered, not "moved on"');
ok(S.isMovedOn({ attempts: 2, bestAccuracy: 0.85, mastered: false }, { isQuarterlyExam: true }) === false, 'a Quarterly Exam never moves on');
ok(S.isMovedOn(undefined) === false, 'an untouched lesson is not moved on');
ok(S.isLessonCleared({ mastered: true }) && S.isLessonCleared({ attempts: 2, bestAccuracy: 0.8 }), 'cleared = mastered or moved on');

const store = fs.readFileSync(path.join(REPO, 'src/store/useAppStore.js'), 'utf8');
const gtm = store.slice(store.indexOf('getTodaysMission(subject) {'), store.indexOf('hasLaterQuarterLessons(subject) {'));
ok(/isLessonCleared\(lessonProgress\[lesson\.id\], lesson\)/.test(gtm), "today's lesson skips moved-on lessons");
ok(/curatedReviewKey\(lessonId, r\.questionId\)/.test(store), 'missed lesson questions are still scheduled into Review');
const roster = fs.readFileSync(path.join(REPO, 'src/components/Lesson/LessonRoster.jsx'), 'utf8');
ok(/unlocksAfter\.every\(\(id\) => isLessonCleared\(/.test(roster), 'a moved-on lesson does not lock its quarterly exam');
ok(/Moved on/.test(roster), 'the lesson list says "Moved on", not "Mastered"');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
