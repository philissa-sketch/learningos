// ---------------------------------------------------------------------------
// THE COURSE BUILDER. Run: node scripts/verify-course-builder.mjs
//
// The parent chose "Build the course builder" on Dec 21, 2026: make a new
// adult course in the app and study it on the self-study screens. This checks
// that a finished course becomes a school the kit accepts, that an unfinished
// one says what is missing in plain words, that course files round-trip, and
// that the school folder keeps the course in its own database.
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

const C = await import(moduleUrl('src/kits/self-study/lib/courseFile.js'));
const { schoolProblems } = await import(moduleUrl('src/kits/self-study/lib/school.js'));
const { lessonsInPathOrder } = await import(moduleUrl('src/kits/self-study/lib/spine.js'));

const blank = C.emptyCourse();
const blankProblems = C.courseProblems(blank);
ok(blankProblems.includes('The course needs a name.') && blankProblems.includes('Add at least one lesson.'), 'a blank course says what is missing, in plain words');

function sample() {
  const c = C.emptyCourse();
  c.name = 'Sample course';
  c.units = [{ id: 'unit-1', label: 'Basics' }, { id: 'unit-2', label: 'Practice' }];
  for (const [unit, title] of [['unit-1', 'First'], ['unit-2', 'Third'], ['unit-1', 'Second']]) {
    const l = C.emptyLesson(c, unit);
    l.title = title;
    l.sections = [{ heading: '', text: `Teaching for ${title}.` }];
    const q = C.emptyQuestion(l);
    Object.assign(q, { prompt: `About ${title}?`, answer: 'Yes', wrong: ['No', ''], explanation: 'Because.' });
    l.questions = [q];
    c.lessons.push(l);
  }
  c.glossary = [{ id: 'term-1', term: 'Word', meaning: 'A meaning.' }];
  c.exam = { label: 'Exam', on: '2027-06-01' };
  return c;
}
const course = sample();
ok(C.allProblems(course).length === 0, 'a finished course has no problems' + (C.allProblems(course).length ? ': ' + C.allProblems(course).join('; ') : ''));
const school = C.courseToSchool(course);
ok(schoolProblems(school).length === 0, 'it becomes a school the kit accepts');
ok(school.lessons.every((l) => l.check.length && l.check[0].type === 'choice' && l.check[0].distractors.every((d) => d.feedback)), 'quiz questions become choice questions, every wrong answer explained');
ok(school.lessons.find((l) => l.title === 'Second').order === 2, 'lessons are numbered within their unit');
ok(school.today.exam?.on === '2027-06-01' && school.today.minutes === 30, 'the exam date and minutes a day reach the Today session');
const order = lessonsInPathOrder(school.stages, school.lessons).map((l) => l.title);
ok(JSON.stringify(order) === JSON.stringify(['First', 'Second', 'Third']), 'the path follows the units in order: ' + order.join(', '));

const missingAnswer = sample();
missingAnswer.lessons[0].questions[0].answer = '';
ok(C.allProblems(missingAnswer).some((p) => /no right answer/.test(p)), 'a question with no right answer is caught');
const badLink = sample();
badLink.lessons[0].links = [{ label: 'x', url: 'www.example.com' }];
ok(C.allProblems(badLink).some((p) => /http/.test(p)), 'a link without http is caught');

const text = C.courseFileText(course);
const back = C.parseCourseFile(text);
ok(back.name === course.name && back.lessons.length === 3 && C.allProblems(back).length === 0, 'a downloaded course file imports back unchanged');
let refused = false;
try { C.parseCourseFile('{"kind":"something-else"}'); } catch { refused = true; }
ok(refused, 'a file that is not a course is refused');
ok(C.makeId('Unit 1', ['unit-1']) === 'unit-1-2', 'new ids never collide');
ok(JSON.stringify(C.droppedLessons(course, { lessons: course.lessons.slice(1) })) === JSON.stringify([course.lessons[0].id]), 'a removed lesson is reported, not silently lost');

// ---- the school folder --------------------------------------------------
const db = read('src/academies/build-a-course/db/db.js');
ok(/OWN_DB_PREFIX = 'BuiltCourseSchool_'/.test(db), 'the school has its own database name');
ok(/meta\.put\(\{ key: COURSE_KEY/.test(db), 'the course is kept in the kit\'s meta table (so backups carry it)');
const study = read('src/academies/build-a-course/screens/Study.jsx');
ok(/allProblems\(course\)\.length === 0/.test(study) && /<CourseBuilder/.test(study), 'an unfinished course opens on the builder');
ok(/onEditCourse=\{/.test(study) && /onEditCourse && \(/.test(read('src/kits/self-study/screens/SelfStudyApp.jsx')), 'a finished course can be edited again');
const kitFiles = ['src/kits/self-study/lib/courseFile.js', 'src/kits/self-study/screens/CourseBuilder.jsx'].map(read).join('\n');
ok(!/notary|contractor|lamar|azianna/i.test(kitFiles), 'the kit names no school and no subject');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log('\n' + failures.length + ' CHECK(S) FAILED'); process.exit(1); }
console.log('\nALL CHECKS PASSED');
