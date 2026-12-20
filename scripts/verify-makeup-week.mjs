// ---------------------------------------------------------------------------
// A MAKE-UP WEEK IS SCHOOL, JUST NOT NEW SCHOOL. Run: node scripts/verify-makeup-week.mjs
//
// Dec 20, 2026, the parent: "this is the winter break week ... I will like this
// week to be for makeup work and his placement test." Holds:
//   - makeupWeekFor finds the declared week, inclusive, and nothing outside it
//   - the days are NOT holidays (attendance still counts)
//   - Today hides new lessons only during the week, and lists placement +
//     overdue work read live from the store
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { academyUnderTest } from './lib/academy-under-test.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;
const T = await import(moduleUrl('src/content/slots/timetable.js'));
const content = await import(moduleUrl(`src/academies/${academyUnderTest}/content.js`));

let passed = 0; const failures = [];
const ok = (c, l) => { if (c) { passed++; console.log('PASS  ' + l); } else { failures.push(l); console.log('FAIL  ' + l); } };

ok(T.TIMETABLE_QUESTIONS.includes('MAKEUP_WEEKS'), 'the timetable slot asks for MAKEUP_WEEKS');
const weeks = content.timetable?.MAKEUP_WEEKS || [];
ok(T.makeupWeekFor({}, '2026-12-21') === null, 'a school with no make-up weeks has none');
for (const w of weeks) {
  ok(/^\d{4}-\d{2}-\d{2}$/.test(w.start) && /^\d{4}-\d{2}-\d{2}$/.test(w.end) && w.start <= w.end, `${w.name}: dates are valid`);
  ok(T.makeupWeekFor(content, w.start)?.name === w.name && T.makeupWeekFor(content, w.end)?.name === w.name, `${w.name}: first and last day are inside`);
  const before = new Date(`${w.start}T12:00:00`); before.setDate(before.getDate() - 1);
  const after = new Date(`${w.end}T12:00:00`); after.setDate(after.getDate() + 1);
  ok(T.makeupWeekFor(content, before) === null && T.makeupWeekFor(content, after) === null, `${w.name}: the days around it are ordinary`);
  for (let d = new Date(`${w.start}T12:00:00`); T.dateKey(d) <= w.end; d.setDate(d.getDate() + 1)) {
    if (T.holidayName(content, d)) ok(false, `${T.dateKey(d)} is a holiday — a make-up day must be a school day`);
  }
}
if (academyUnderTest === 'lamar') ok(weeks.some((w) => w.start === '2026-12-21' && w.end === '2026-12-24'), 'winter make-up week is Dec 21–24, 2026');

const dash = fs.readFileSync(path.join(REPO, 'src/components/Dashboard/MissionControlDashboard.jsx'), 'utf8');
ok(/\{!makeupWeek && todaysMissions\.map/.test(dash), 'new lessons are hidden only during a make-up week');
ok(/a\.dueDate < makeupToday \|\| a\.dueDate <= makeupWeek\.end\) && !a\.completedAt/.test(dash), 'overdue list is read live from his assignments');
ok(/onOpenAcademicCenter\(\{ kind: 'placement' \}\)/.test(dash), 'the card opens the Placement tab');
const app = fs.readFileSync(path.join(REPO, 'src/App.jsx'), 'utf8');
ok(/focus\.kind === 'placement'/.test(app), 'the shell accepts a placement focus');
const home = fs.readFileSync(path.join(REPO, 'src/components/Academic/AcademicHome.jsx'), 'utf8');
ok(/focus\?\.kind === 'placement' \? 'placement'/.test(home), 'Academic Center opens on Placement for that focus');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
