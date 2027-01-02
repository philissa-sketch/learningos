// ---------------------------------------------------------------------------
// THE DEC 20, 2026 CLEANUP. Run: node scripts/verify-cleanup-dec20.mjs
//
// The parent chose all ten fixes of the cleanup audit. This pins what they
// do: the timetable re-cut (Review slot, shorter morning meeting, a Q4-only
// block paused, guitar three days, the weekday garden check paused), pending
// reward requests on the weekly board, an old 0% try left out of averages,
// and the one-time clearing of deleted field-trip copies plus the import
// door that kept adding them.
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

const { installAcademyContent } = await import(moduleUrl('src/content/academyContent.js'));
installAcademyContent(await import(moduleUrl(`src/academies/${academyUnderTest}/content.js`)), academyUnderTest);

// --- field-trip tombstones: generic, any school ---------------------------
{
  const { planTripTombstonePurge } = await import(moduleUrl('src/lib/fieldTrips.js'));
  const rows = [
    { id: 1, syncId: 'a', destination: 'Museum' },                                   // live
    { id: 2, syncId: 'a', destination: 'Museum', deletedAt: 'x', updatedAt: '2026-09-06' }, // copy of live
    { id: 3, syncId: 'b', destination: 'Zoo', deletedAt: 'x', updatedAt: '2026-09-06' },
    { id: 4, syncId: 'b', destination: 'Zoo', deletedAt: 'x', updatedAt: '2026-09-07' },  // newest: kept
    { id: 5, syncId: 'b', destination: 'Zoo', deletedAt: 'x', updatedAt: '2026-09-06', status: 'completed' }, // work
    { id: 6, syncId: 'c', destination: 'Farm', deletedAt: 'x', updatedAt: '2026-09-06', portfolioEntryId: 9 }
  ];
  const { deleteIds } = planTripTombstonePurge(rows);
  ok(!deleteIds.includes(1), 'a live trip is never deleted');
  ok(deleteIds.includes(2), 'a deleted copy of a live trip goes');
  ok(!deleteIds.includes(4) && deleteIds.includes(3), 'of deleted-only copies, the newest one stays and the rest go');
  ok(!deleteIds.includes(5) && !deleteIds.includes(6), 'a deleted row holding work is never touched');
  ok(planTripTombstonePurge([]).deleteIds.length === 0, 'empty in, nothing out');

  const store = read('src/store/useAppStore.js');
  ok(/if \(!meta\?\.fieldTripTombstonesPurged\)/.test(store), 'the purge is stamped and runs once');
  ok(/filter\(\(t\) => t && \(!t\.deletedAt \|\| shownTripKeys\.has\(tripKey\(t\)\)\)\)/.test(store),
    'the import leaves out deleted copies of trips this machine does not show');
  const db = read('src/db/db.js');
  ok(/export async function purgeFieldTripRows/.test(db) && (store.match(/purgeFieldTripRows\(/g) || []).length === 1,
    'the hard delete is called from exactly one place');
}

// --- pending rewards on the weekly board ---------------------------------
{
  const card = read('src/components/Dashboard/PendingRewardsCard.jsx');
  const board = read('src/components/Dashboard/MissionControlBoard.jsx');
  ok(/r\.status === 'pending'/.test(card) && /resolveRedemption\(r\.id, 'fulfilled'\)/.test(card) && /resolveRedemption\(r\.id, 'denied'\)/.test(card),
    'the board card lists pending requests with Approve and Deny');
  ok(/if \(pending\.length === 0\) return null;/.test(card), 'it shows nothing when nothing is waiting');
  ok(/<PendingRewardsCard \/>/.test(board), 'the weekly board shows it');
}

if (academyUnderTest === 'lamar') {
  const { migrateSavedSchedule } = await import(moduleUrl('src/store/useAppStore.js'));
  const { defaultSchedule } = await import(moduleUrl('src/academies/lamar/data/schedule/defaultSchedule.js'));
  const at = (s, id) => s.find((b) => b.id === id);
  const span = (b) => b && `${b.startTime}-${b.endTime}`;

  const RealDate = Date;
  const withToday = (iso, fn) => {
    globalThis.Date = class extends RealDate { constructor(...a) { super(...(a.length ? a : [iso + 'T12:00:00'])); } static now() { return new RealDate(iso + 'T12:00:00').getTime(); } };
    try { return fn(); } finally { globalThis.Date = RealDate; }
  };
  // Dec 28, 2026: from Jan 4, 2027 the Quarter 3 step re-cuts this layout
  // (verify-q3-timetable), so the Dec 20 layout is checked on a December day.
  const shipped = defaultSchedule.map((b) => ({ ...b }));
  const out = withToday('2026-12-29', () => migrateSavedSchedule(shipped));
  ok(span(at(out, 'block-1')) === '08:30-08:45', 'Morning Meeting is 15 minutes');
  ok(span(at(out, 'block-1r')) === '08:45-09:00', 'Review has its own slot, 08:45-09:00');
  ok(out.findIndex((b) => b.id === 'block-1r') === out.findIndex((b) => b.id === 'block-1') + 1, '...right after Morning Meeting');
  const r9c = at(out, 'block-9c');
  ok(Array.isArray(r9c.days) && r9c.days.length === 0 && r9c.pause?.until === '2027-04-05', 'Robotics is hidden until Q4 starts (Apr 5, 2027)');
  const g = at(out, 'block-10');
  ok(span(g) === '15:00-15:15' && JSON.stringify(g.days) === '[1,3,5]', 'guitar is 15:00-15:15 on Mon, Wed and Fri');
  ok(span(at(out, 'block-11')) === '15:15-15:45', 'Friday gardening is 30 minutes for the winter');
  const gb = at(out, 'block-11b');
  ok(gb.days.length === 0 && gb.pause?.until === '2027-03-01' && JSON.stringify(gb.pause.days) === '[1,2,3,4]', 'the Mon-Thu garden check is paused until Mar 1');
  ok(withToday('2026-12-29', () => migrateSavedSchedule(out)) === out, 'running it again changes nothing');

  // A day she laid out herself is never re-cut.
  const custom = shipped.map((b) => (b.id === 'block-2' ? { ...b, startTime: '09:05' } : { ...b }));
  const cOut = withToday('2026-12-29', () => migrateSavedSchedule(custom));
  ok(!cOut.some((b) => b.id === 'block-1r') && span(at(cOut, 'block-1')) === '08:30-09:00', 'a timetable she changed is left alone');

  // Paused blocks come back on their dates.
  const mar = withToday('2027-03-01', () => migrateSavedSchedule(out));
  // Jan 2, 2027: the approved semester plan stops this block for good (its
  // builds move into engineering projects), so it does not come back.
  ok(JSON.stringify(at(mar, 'block-11b').days) === '[]' && !at(mar, 'block-11b').pause, 'Mar 1: the weekday check stays off (semester plan, Jan 2)');
  ok(at(mar, 'block-9c').pause, '...and Robotics is still paused');
  const apr = withToday('2027-04-05', () => migrateSavedSchedule(mar));
  ok(!('days' in at(apr, 'block-9c')) && !at(apr, 'block-9c').pause, 'Apr 5: Robotics is back every day');
  ok(span(at(apr, 'block-10')) === '15:30-15:45' && span(at(apr, 'block-11')) === '15:45-17:15' && span(at(apr, 'block-11b')) === '15:45-16:00',
    '...and the end of the day moves back behind it');
  const all = [...apr].sort((a, b) => a.startTime.localeCompare(b.startTime));
  ok(all.every((b) => b.endTime > b.startTime), 'every block still has a positive length');

  // Review minutes are credited only on a day a review set was finished.
  const sm = await import(moduleUrl('src/lib/scheduledMinutes.js'));
  ok(sm.BLOCK_FOR_SUBJECT.review === 'block-1r', 'Review rows sort into block-1r');
  ok(/\(curated\|struggle\)-review-/.test(read('src/lib/scheduledMinutes.js')), 'a finished review set books block-1r');
  ok(/blockRunsToday\(BLOCK_FOR_SUBJECT\.guitar\)/.test(read('src/components/Dashboard/MissionControlDashboard.jsx')), 'the guitar row shows only on guitar days');

  // Garden check pause and Games.
  const mig = (await import(moduleUrl('src/academies/lamar/content.js'))).migrations;
  ok(JSON.stringify(mig.GARDEN_CHECK_PAUSE) === '["2026-12-20","2027-03-01"]', 'the weekday garden calendar row is paused Dec 20 to Mar 1');
  ok(!/\{ id: 'games'/.test(read('src/academies/lamar/data/nav/nav.js')), 'Games is off his menu');

  // Old July try.
  ok(mig.RETIRED_ATTEMPTS?.some((r) => r.lessonId === 'm7-fractions-1' && r.bestAccuracy === 0 && r.lastCompletedDate === '2026-07-23'),
    'the July 0% try is listed as retired, by its exact values');
  ok(/!isRetiredAttempt\(l\.id, state\.lessonProgress\[l\.id\]\)/.test(read('src/store/useAppStore.js')), 'the subject average leaves it out');
}

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) { console.log('\n1 CHECK(S) FAILED'); process.exit(1); }
console.log('\nALL CHECKS PASSED');
