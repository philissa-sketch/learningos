// ---------------------------------------------------------------------------
// A TRIP MARKED COMPLETE BY MISTAKE GOES BACK TO A PLAN.
// Run: node scripts/verify-field-trip-reopen.mjs
//
// The parent (Dec 20, 2026): "I meant to change the date for this not add it
// as complete." reopenFieldTrip must take back exactly what completeFieldTrip
// wrote (its portfolio entry and its own instruction minutes) and leave the
// trip planned, so the card's Reschedule box can take the real date. Minutes
// she typed herself for that day must never be cleared.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const store = fs.readFileSync(path.join(REPO, 'src/store/useAppStore.js'), 'utf8');
const card = fs.readFileSync(path.join(REPO, 'src/components/Dashboard/ParentDashboard.jsx'), 'utf8');

let passed = 0;
const failures = [];
function ok(cond, label) {
  if (cond) { passed += 1; console.log('PASS  ' + label); }
  else { failures.push(label); console.log('FAIL  ' + label); }
}

const m = store.match(/\n  async reopenFieldTrip\(id\) \{\n([\s\S]*?)\n  \},\n/);
ok(Boolean(m), 'store has reopenFieldTrip(id)');
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const body = m ? m[1] : 'return null;';

function fakeStore({ trip, offline, portfolio }) {
  const state = {
    fieldTrips: [trip],
    allAttendance: offline === undefined ? {} : { [trip.instructionDate]: { offlineMinutes: offline } },
    portfolio,
    calls: { minutes: [], removed: [], updates: [] },
    async setOfflineInstructionMinutes(day, mins) { state.calls.minutes.push([day, mins]); return { ok: true }; },
    async removePortfolioEntry(id) { state.calls.removed.push(id); state.portfolio = state.portfolio.filter((p) => p.id !== id); },
    async updateFieldTrip(id, patch) { state.calls.updates.push([id, patch]); Object.assign(state.fieldTrips[0], patch); }
  };
  return state;
}
async function run(state, id) {
  const fn = new AsyncFunction('get', 'id', body);
  return fn(() => state, id);
}

const base = () => ({ id: 7, status: 'completed', completedAt: '2026-12-20T19:00:00Z', date: '2026-12-04', portfolioEntryId: 55, instructionMinutes: 180, instructionDate: '2026-12-04', hours: 3 });

{
  const s = fakeStore({ trip: base(), offline: 180, portfolio: [{ id: 55 }, { id: 56 }] });
  const res = await run(s, 7);
  ok(res && res.ok, 'reopen succeeds on a completed trip');
  ok(s.fieldTrips[0].status === 'planned' && s.fieldTrips[0].completedAt === null, 'trip is back to planned, completedAt cleared');
  ok(s.calls.removed.length === 1 && s.calls.removed[0] === 55 && s.portfolio.length === 1, 'only the trip\'s own portfolio entry is removed');
  ok(s.calls.minutes.length === 1 && s.calls.minutes[0][0] === '2026-12-04' && s.calls.minutes[0][1] === 0, 'the trip\'s own minutes come off its day');
  ok(s.fieldTrips[0].instructionMinutes === null && s.fieldTrips[0].instructionDate === null, 'instruction bookkeeping cleared');
  ok(s.fieldTrips[0].date === '2026-12-04', 'the planned date is kept until she reschedules');
}
{
  const s = fakeStore({ trip: base(), offline: 300, portfolio: [{ id: 55 }] });
  await run(s, 7);
  ok(s.calls.minutes.length === 0, 'minutes she changed by hand for that day are left alone');
}
{
  const t = { ...base(), status: 'planned' };
  const s = fakeStore({ trip: t, offline: 180, portfolio: [{ id: 55 }] });
  const res = await run(s, 7);
  ok(res && res.ok === false && s.calls.updates.length === 0 && s.calls.removed.length === 0, 'a trip that is not complete is refused, nothing touched');
}
ok(/reopenFieldTrip\)/.test(card) && /Undo complete/.test(card), 'completed trip card has an "Undo complete" button');

console.log(`\n${passed} passed, ${failures.length} failed`);
if (failures.length) process.exit(1);
