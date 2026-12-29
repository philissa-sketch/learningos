/**
 * LATER QUARTERS STAY OFF THE LEARNER'S SCREENS UNTIL THEY OPEN. (Dec 28, 2026.)
 * Back work stays. A dropped assignment with nothing turned in is not listed.
 *
 * Run: ACADEMY=lamar node scripts/verify-later-quarters-hidden.mjs
 */
import fs from 'node:fs';
import { academyUnderTest } from './lib/academy-under-test.mjs';

let passed = 0;
const failures = [];
const ok = (cond, label, detail = '') => {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label + (detail ? `  ${detail}` : '')); }
};
const read = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');

const slot = await import('../src/content/slots/schoolYear.js');
const { withoutEmptyRetired, withoutRetiredSlots } = await import('../src/lib/retiredSlots.js');
const D = (y, m, d) => new Date(y, m - 1, d, 12);

console.log('\n--- the hold, on a made-up school ---');
const PERIODS = [{ id: 'A', months: [9, 10, 11, 12] }, { id: 'B', months: [1, 2, 3] }, { id: 'C', months: [4, 5, 6] }];
const held = { schoolYear: { PERIODS, OPENS_ON: { 'B 2026-2027': '2027-02-10' } } };
const label = (c, d) => slot.currentPeriod(c, slot.heldDate(c, d)).batchLabel;
ok(label(held, D(2027, 2, 9)) === 'A 2026-2027', 'the day before it opens is still the period before');
ok(label(held, D(2027, 2, 10)) === 'B 2026-2027', 'it opens on the day named');
ok(label(held, D(2026, 12, 5)) === 'A 2026-2027' && label(held, D(2027, 4, 2)) === 'C 2026-2027', 'other periods are untouched');
ok(label({ schoolYear: { PERIODS } }, D(2027, 1, 1)) === 'B 2026-2027', 'a school that holds nothing opens by the calendar');
ok(label({ schoolYear: { PERIODS, OPENS_ON: { 'B 2026-2027': 'soon' } } }, D(2027, 1, 1)) === 'B 2026-2027', 'a nonsense date holds nothing');

console.log('\n--- a dropped assignment ---');
const rows = [
  { slotId: 'x', status: 'in-progress' }, { slotId: 'x', status: 'in-progress', draftText: 'words' },
  { slotId: 'x', status: 'completed', completedAt: 'd' }, { slotId: 'y', status: 'in-progress' }, { slotId: null }
];
ok(withoutRetiredSlots(rows, ['x']).length === 4, 'only the empty dropped row is left out');
ok(withoutRetiredSlots(rows).length === 5, 'nothing dropped, nothing left out');
ok(withoutEmptyRetired(rows, ['x']).length === 3, 'a file cannot bring back a dropped row that was only marked finished');

console.log('\n--- the screens ask ---');
for (const [f, re] of [
  ['components/Lesson/LessonRoster.jsx', /if \(!showsQuarter\(lesson\.quarter\)\) continue/],
  ['components/Academic/AcademicAssignmentsView.jsx', /openWorkOnly\(useAppStore/],
  ['components/Academic/BookLibraryView.jsx', /showsBook\(b, academicAssignments\)/],
  ['components/Writing/WritingJournal.jsx', /openOnly: true/],
  ['components/Writing/WritingJournal.jsx', /showsQuarter\(row\.item\.quarter\)/],
  ['academies/lamar/screens/Garden/SeasonCalendarView.jsx', /showsDay\(day\.date\)/],
  ['academies/lamar/screens/Garden/BuildTrackView.jsx', /showsQuarter\(b\.quarter\)/],
  ['components/Dashboard/AcademicCenterCard.jsx', /openWorkOnly\(withoutPausedPlanner\(\[/],
  ['components/Mentor/NovaDashboardGreeting.jsx', /openWorkOnly\(buildCalendarItems/],
  ['components/Scheduler/NovaScheduleGuide.jsx', /openWorkOnly\(buildCalendarItems/],
  ['components/Scheduler/WeeklyView.jsx', /showsDay\(d\)/],
  ['lib/plannerCalendar.js', /openWorkOnly\(buildPlannerItems\(sources\)\)/]
]) ok(re.test(read('src/' + f)), `${f} leaves later quarters out`);
ok((read('src/components/Morning/MorningMeeting.jsx').match(/openWorkOnly\(withoutPausedPlanner/g) || []).length === 2, 'both Morning Meeting lists do');
for (const f of ['ParentDashboard', 'MissionControlBoard']) {
  ok(!/openWork/.test(read(`src/components/Dashboard/${f}.jsx`)), `${f} still shows the whole year`);
}

if (academyUnderTest === 'lamar') {
  console.log('\n--- this school ---');
  const { academyContent } = await import('../src/content/academyContent.js');
  const content = academyContent();
  const w = await import('../src/lib/openWork.js');
  const { getCurrentQuarter, isQuarterAvailable } = await import('../src/lib/schoolQuarter.js');
  const feeds = await import('../src/lib/plannerFeeds.js');
  const Q = (q) => `${q} 2026-2027`;
  const dec = D(2026, 12, 28), jan3 = D(2027, 1, 3), jan4 = D(2027, 1, 4);

  ok(getCurrentQuarter(jan3).batchLabel === Q('Q2') && getCurrentQuarter(jan4).batchLabel === Q('Q3'), 'Q3 opens Monday Jan 4, not Jan 1');
  ok(!isQuarterAvailable(Q('Q3'), jan3) && isQuarterAvailable(Q('Q3'), jan4), 'Q3 lessons open the same day');
  for (const d of [dec, jan3]) {
    ok(w.showsQuarter(Q('Q1'), d) && w.showsQuarter(Q('Q2'), d), 'Q1 and Q2 work shows');
    ok(!w.showsQuarter(Q('Q3'), d) && !w.showsQuarter(Q('Q4'), d) && !w.showsQuarter('Summer 2027', d), 'Q3, Q4 and Summer do not');
  }
  ok(w.showsQuarter(Q('Q3'), jan4) && w.showsQuarter(Q('Q2'), jan4) && !w.showsQuarter(Q('Q4'), jan4), 'from Jan 4: Q3 shows, back work stays, Q4 still waits');
  ok(w.showsWork({ quarter: Q('Q2'), dueDate: '2027-01-15' }, dec), 'a Q2 paper due in January is back work and stays');
  ok(!w.showsWork({ dueDate: '2027-01-08' }, dec) && w.showsWork({ dueDate: '2026-12-29' }, dec), 'an untagged row goes by its date');
  ok(w.showsWork({ dueDate: '2027-01-08', done: true }, dec), 'finished work is never hidden');

  const derived = feeds.derivedPlannerItems({});
  const open = w.openWorkOnly(derived, dec);
  const wk = (i) => i.schoolWeek;
  ok(open.some((i) => wk(i) === 21 || wk(i) === 22), 'late-December Journal work due Jan 5 stays');
  ok(open.length > 0 && !open.some((i) => wk(i) >= 23), 'no Journal or garden row from January on', String(open.filter((i) => wk(i) >= 23).map((i) => i.key)));
  ok(!w.showsBook({ title: 'Ghost', status: 'not-started' }, [{ title: 'Ghost — Jason Reynolds', quarter: Q('Q3') }], dec), 'a Q3 book waits');
  ok(w.showsBook({ title: 'Ghost', status: 'in-progress' }, [{ title: 'Ghost — Jason Reynolds', quarter: Q('Q3') }], dec)
    && w.showsBook({ title: 'Free read', status: 'not-started' }, [], dec), 'a book he opened, or one with no due date, shows');

  const slots = Object.values(content.academicCenter.quarterlyAcademicPlaceholders).flatMap((q) => Object.values(q).flat());
  ok(slots.length > 10 && !slots.some((s) => /^Body systems/.test(s.title || '')), 'the body systems project is off the plan');
  ok(content.migrations.RETIRED_ASSIGNMENT_SLOTS.includes('asg::science::Q2::1'), '...and its saved row is retired');
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log('\n1 CHECK(S) FAILED'); process.exit(1); }
console.log('\nALL CHECKS PASSED');
