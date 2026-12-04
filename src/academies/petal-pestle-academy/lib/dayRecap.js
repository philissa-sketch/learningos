// ---------------------------------------------------------------------------
// THE END-OF-DAY RECAP (Dec 4 2026).
//
// Asked for: when the school day ends (where TodayView already says "School is
// finished for today"), a recap with
//   · a specific congratulations line naming what she did that day,
//   · the seeds she earned today,
//   · her running seed total,
//   · how many more seeds she needs for the reward she is closest to, or the
//     one she has marked as wanted.
//
// ---- BUILT AGAINST THE CATALOG, NOT A LIST OF REWARDS ----
// The reward system is being redesigned separately. So nothing here names a
// reward, a tier or a price. It takes WHATEVER catalog is live (an array of
// rewards) and two small accessors — what a reward costs and what it is
// called — with defaults that fit today's catalog ({ id, name, seeds, icon }).
// A new catalog with different fields passes its own accessors and this keeps
// working.
//
// Pure: the store's state in, a recap out. check-day-recap tests it.
// ---------------------------------------------------------------------------

import { dayKeyOf } from './reviewQueue.js';

/** Ledger kinds that are not seeds arriving (the same rule SeedsLanding uses). */
const NOT_EARNED = ['reserve', 'unreserve', 'spend', 'deduct'];

const TEST_KINDS = ['weekly', 'quarter'];
const READING_TEST_KINDS = ['reading-test', 'reading-quarter'];

function localDay(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : dayKeyOf(d);
}

/** Seeds that arrived today: earned or granted, not saved, spent or taken back. */
export function seedsEarnedOn(ledger, dayKey) {
  let n = 0;
  for (const e of ledger || []) {
    if (!e || e.currency !== 'seed' || NOT_EARNED.includes(e.kind)) continue;
    const amt = Number(e.amount) || 0;
    if (amt > 0 && localDay(e.at) === dayKey) n += amt;
  }
  return n;
}

const defaultCost = (r) => Number(r?.seeds ?? r?.cost ?? r?.price);
const defaultName = (r) => r?.name || r?.title || r?.label || String(r?.id || 'your reward');

/**
 * The reward to name in the recap.
 *
 * 1. The one she has marked as wanted, if it is still in the catalog.
 * 2. Otherwise the one she is CLOSEST to: the cheapest she cannot afford yet.
 * 3. If she can afford everything, the dearest one (need 0).
 *
 * `haveFor(reward)` is how many seeds count toward that reward (defaults to
 * `seeds`) — so a saved-toward goal with a grown-up match can count those too.
 *
 * @returns { reward, name, cost, have, need, wanted } | null
 */
export function rewardTarget({ rewards, seeds, wantedId = null, costOf = defaultCost, nameOf = defaultName, haveFor = null }) {
  const list = (rewards || []).filter((r) => r && Number.isFinite(costOf(r)) && costOf(r) > 0);
  if (!list.length) return null;
  const have = (r) => (haveFor ? haveFor(r) : seeds) || 0;
  const shape = (r, wanted) => ({
    reward: r,
    name: nameOf(r),
    cost: costOf(r),
    have: have(r),
    need: Math.max(0, costOf(r) - have(r)),
    wanted
  });
  const wanted = wantedId != null ? list.find((r) => r.id === wantedId) : null;
  if (wanted) return shape(wanted, true);
  const notYet = list.filter((r) => costOf(r) > have(r)).sort((a, b) => costOf(a) - have(a) - (costOf(b) - have(b)));
  if (notYet.length) return shape(notYet[0], false);
  const dearest = [...list].sort((a, b) => costOf(b) - costOf(a))[0];
  return shape(dearest, false);
}

function joinNames(names) {
  if (names.length <= 1) return names[0] || '';
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/** What she did today, as countable pieces. */
export function doneOn({ dayKey, attempts = [], lessonReads = {}, journal = [], lessonTitle = (id) => id }) {
  const today = (a) => a && (a.dayKey === dayKey || (!a.dayKey && localDay(a.at) === dayKey));
  const tests = (attempts || []).filter((a) => today(a) && TEST_KINDS.includes(a.kind));
  const readingTests = (attempts || []).filter((a) => today(a) && READING_TEST_KINDS.includes(a.kind));
  const readingLessons = (attempts || []).filter((a) => today(a) && a.kind === 'reading-lesson');
  const lessons = Object.values(lessonReads || {})
    .filter((r) => r && localDay(r.lastReadAt || r.firstReadAt) === dayKey)
    .map((r) => lessonTitle(r.lessonId));
  const journalEntries = (journal || []).filter((e) => e && localDay(e.at) === dayKey).length;
  const comebacks = [...tests, ...readingTests].filter((a) => a.celebration === 'comeback').map((a) => a.title || a.testId);
  return { tests, readingTests, readingLessons, lessons, journalEntries, comebacks };
}

/** The congratulations line, naming what she did. */
export function congratsLine(done) {
  const bits = [];
  if (done.lessons.length === 1) bits.push(`read your lesson on ${done.lessons[0]}`);
  else if (done.lessons.length > 1) bits.push(`read ${done.lessons.length} lessons — ${joinNames(done.lessons.slice(0, 3))}${done.lessons.length > 3 ? ' and more' : ''}`);
  if (done.readingLessons.length) bits.push(`did your reading, ${joinNames(done.readingLessons.map((a) => a.title))}`);
  const allTests = [...done.tests, ...done.readingTests].map((a) => a.title || a.testId);
  if (allTests.length) bits.push(`sat ${allTests.length === 1 ? 'your' : allTests.length} test${allTests.length === 1 ? '' : 's'}: ${joinNames(allTests)}`);
  if (done.journalEntries) bits.push(`wrote ${done.journalEntries === 1 ? 'an entry' : `${done.journalEntries} entries`} in your Plant Detective Log`);
  if (!bits.length) return 'School is finished for today. Tomorrow is a fresh bed to plant.';
  let line = `Well done today — you ${joinNames(bits)}.`;
  if (done.comebacks.length) line += ` And you came back to ${joinNames(done.comebacks)} and passed it. That is the best kind of work.`;
  return line;
}

/**
 * The whole recap.
 * @returns { congrats, seedsToday, seedTotal, target, done }
 */
export function dayRecap({
  date = new Date(),
  ledger = [],
  attempts = [],
  lessonReads = {},
  journal = [],
  lessonTitle,
  seedTotal = 0,
  rewards = [],
  wantedId = null,
  costOf,
  nameOf,
  haveFor
} = {}) {
  const dayKey = dayKeyOf(date);
  const done = doneOn({ dayKey, attempts, lessonReads, journal, lessonTitle });
  return {
    dayKey,
    done,
    congrats: congratsLine(done),
    seedsToday: seedsEarnedOn(ledger, dayKey),
    seedTotal,
    target: rewardTarget({ rewards, seeds: seedTotal, wantedId, costOf, nameOf, haveFor })
  };
}
