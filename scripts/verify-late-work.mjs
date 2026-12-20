// ---------------------------------------------------------------------------
// LATE WORK ON REAL DATES, LEFTOVERS SET ASIDE. Run: node scripts/verify-late-work.mjs
//
// The parent (Dec 20, 2026) chose "re-date late work, clear leftovers" for a
// Past due list of 21 rows. This pins:
//   * every LATE_WORK_DATES entry names the date it replaces (from-guard) and
//     the store refuses to move a row sitting on any other date;
//   * every CALENDAR_ADJUSTMENTS key matches a real calendar row (a typo would
//     silently do nothing);
//   * a set-aside row never counts as past due, and finishing it still counts;
//   * the make-up week list still shows work re-dated INTO the week.
// ---------------------------------------------------------------------------
import { academyUnderTest } from './lib/academy-under-test.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const moduleUrl = (rel) => pathToFileURL(path.join(REPO, rel)).href;

let passed = 0;
const failures = [];
function ok(cond, label) {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label); }
}

const { installAcademyContent } = await import(moduleUrl('src/content/academyContent.js'));
installAcademyContent(await import(moduleUrl(`src/academies/${academyUnderTest}/content.js`)), academyUnderTest);
const { applyCalendarAdjustments, writingScheduleCalendarItems, gardenCalendarItems, derivedPlannerItems } = await import(moduleUrl('src/lib/plannerFeeds.js'));
const { getOverdueCalendarItems } = await import(moduleUrl('src/lib/scheduler.js'));
const { optionalContent } = await import(moduleUrl('src/content/slots/optional.js'));
const { academyContent } = await import(moduleUrl('src/content/academyContent.js'));

const mig = optionalContent(academyContent(), 'migrations');
const LATE = mig.LATE_WORK_DATES || {};
const ADJ = mig.CALENDAR_ADJUSTMENTS || {};

// --- generic behaviour, any school --------------------------------------
{
  const items = [
    { key: 'a', dueDate: '2026-10-01', done: false },
    { key: 'b', dueDate: '2026-10-01', done: false },
    { key: 'c', dueDate: '2026-10-01', done: true }
  ];
  const out = applyCalendarAdjustments(items, { moveTo: { a: '2026-12-22' }, setAside: ['b', 'c'] });
  ok(out[0].dueDate === '2026-12-22' && out[0].movedFrom === '2026-10-01', 'moveTo re-dates a derived row and records where it came from');
  ok(out[1].setAside === true && !out[1].done, 'setAside marks the row without calling it done');
  ok(!out[2].setAside, 'a finished row is left exactly as it is');
  const overdue = getOverdueCalendarItems(out, '2026-12-20');
  ok(overdue.length === 0, 'neither a moved nor a set-aside row is past due');
}

// --- the store applier keeps its from-guard -------------------------------
{
  const store = fs.readFileSync(path.join(REPO, 'src/store/useAppStore.js'), 'utf8');
  const i = store.indexOf('LATE_WORK_DATES: lateWorkDates');
  const block = i === -1 ? '' : store.slice(i, i + 1200);
  ok(i !== -1, 'store applies LATE_WORK_DATES');
  ok(/\.includes\(row\.dueDate\)\) continue;/.test(block) && /row\.status === 'completed'\) continue;/.test(block), '...only from the named date, never on finished work');
  ok(/move\.fromQuarter && row\.quarter === move\.fromQuarter/.test(block), '...and moves a quarter only from the quarter the entry names');
  const dash = fs.readFileSync(path.join(REPO, 'src/components/Dashboard/MissionControlDashboard.jsx'), 'utf8');
  ok(/a\.dueDate <= makeupWeek\.end/.test(dash), 'make-up week list includes work re-dated into the week');
}

// --- this school's entries ------------------------------------------------
if (Object.keys(LATE).length || Object.keys(ADJ).length) {
  const bad = Object.entries(LATE).filter(([, v]) => !v.fromDueDate || !/^\d{4}-\d\d-\d\d$/.test(v.dueDate || ''));
  const badQ = Object.entries(LATE).filter(([, v]) => Boolean(v.quarter) !== Boolean(v.fromQuarter));
  ok(badQ.length === 0, 'a quarter move always names the quarter it replaces: ' + badQ.map(([k]) => k).join(', '));
  ok(bad.length === 0, 'every late-work move names the date it replaces: ' + bad.map(([k]) => k).join(', '));

  const realKeys = new Set([
    ...writingScheduleCalendarItems({}).map((i) => i.key),
    ...gardenCalendarItems({}).map((i) => i.key)
  ]);
  const named = [...Object.keys(ADJ.moveTo || {}), ...(ADJ.setAside || [])];
  const missing = named.filter((k) => !realKeys.has(k));
  ok(named.length > 0 && missing.length === 0, 'every calendar adjustment names a real calendar row: ' + missing.join(', '));

  const items = derivedPlannerItems({});
  const leftover = getOverdueCalendarItems(items, '2026-12-20').filter((i) => (ADJ.setAside || []).includes(i.key));
  ok(leftover.length === 0, 'set-aside rows are off Past due in the live feed');
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
