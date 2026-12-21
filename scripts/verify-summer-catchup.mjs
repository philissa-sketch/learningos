// ---------------------------------------------------------------------------
// SUMMER CATCH-UP. Run: node scripts/verify-summer-catchup.mjs
//
// The parent (Dec 20, 2026) chose to finish the lessons he fell behind on in
// the summer session instead of lengthening his days now. Pins: the pacing
// panel lets listed subjects spill into the summer when it has room, a
// subject not listed is judged as before, and a lesson past its own quarter
// is labelled catch-up on Today.
// ---------------------------------------------------------------------------
import './lib/academy-under-test.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');
const academyUnderTest = process.env.ACADEMY || 'lamar';

let passed = 0;
const failures = [];
function ok(cond, label) {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label); }
}

const { subjectCourse, courseNote } = await import(moduleUrl('src/lib/coursePacing.js'));
const mk = (n, subject, quarter) => Array.from({ length: n }, (_, i) => ({ id: `${subject}-${quarter}-${i}`, subject, quarter }));
const lessons = [...mk(25, 'tech', 'Q1 2026-2027'), ...mk(5, 'aero', 'Summer 2027'), ...mk(40, 'aero', 'Q2 2026-2027')];
const sc = { subjects: ['tech', 'aero'], start: '2027-06-07', end: '2027-07-31', perWeek: 3 };
const base = { lessons, today: '2027-04-26', lastDay: '2027-05-26', target: 1.5 };

const t = subjectCourse({ ...base, subject: 'tech', summerCatchUp: sc });
ok(t.state === 'summer', `25 left with 4 weeks to go spills into summer (got ${t.state})`);
ok(t.toSummer > 0 && t.toSummer <= t.summerRoom && t.summerRoom === 23, `summer has 23 rows of room for tech (got ${t.summerRoom})`);
ok(/finish in Summer catch-up/.test(courseNote(t, 'Tech')), 'the note says what finishes in summer');
const a = subjectCourse({ ...base, subject: 'aero', summerCatchUp: sc });
ok(a.summerRoom === 18, `the summer's own lessons come off the room (got ${a.summerRoom})`);
ok(a.state !== 'summer', 'a gap bigger than the summer room is not called fixed');
const plain = subjectCourse({ ...base, subject: 'tech' });
ok(plain.state !== 'summer' && plain.toSummer === 0, 'without catch-up, a subject is judged as before');
const fits = subjectCourse({ ...base, lessons: mk(3, 'tech', 'Q1 2026-2027'), subject: 'tech', summerCatchUp: sc });
ok(fits.state !== 'summer', 'a course that fits before the last day stays where it is');

const dash = read('src/components/Dashboard/MissionControlDashboard.jsx');
ok(/span && span\.end < today \? span\.id : null/.test(dash) && /Catch-up from \$\{catchUpFrom\(mission\)\}/.test(dash),
  'a lesson past its own quarter is labelled catch-up on Today');
ok(/summerCatchUp: SUMMER_CATCH_UP/.test(read('src/components/Dashboard/PacingSection.jsx')), 'the Pacing panel passes the school\'s summer catch-up');

if (academyUnderTest === 'lamar') {
  const { installAcademyContent, academyContent } = await import(moduleUrl('src/content/academyContent.js'));
  installAcademyContent(await import(moduleUrl('src/academies/lamar/content.js')), 'lamar');
  const S = academyContent().subjects.SUMMER_CATCH_UP;
  ok(S && JSON.stringify(S.subjects) === '["aerospace","technology"]' && S.start === '2027-06-07' && S.end === '2027-07-31',
    'Aerospace and Technology may run on into Summer Session (Jun 7 - Jul 31, 2027)');
  const y = await import(moduleUrl('src/lib/yearPlan.js'));
  ok(y.schoolDaysBetween('2027-06-07', '2027-07-31') > 0, 'summer weekdays are school days, so the daily blocks run');
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log('\n1 CHECK(S) FAILED'); process.exit(1); }
console.log('\nALL CHECKS PASSED');
