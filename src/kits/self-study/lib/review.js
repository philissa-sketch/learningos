// ---------------------------------------------------------------------------
// SPACED REVIEW — built to survive long gaps.
//
// Each question a learner has met becomes a review item with a step (how far
// out it has moved) and a due day. Right moves it one step further out; wrong
// brings it back to step 0, due tomorrow.
//
// ---- WHAT A LONG GAP DOES HERE ----
//
// Nothing expires, nothing resets and nothing is lost. After a month away every
// item is simply due. A session then serves the MOST OVERDUE first — the ones
// longest unseen are the ones most at risk — and stops at the session cap. The
// rest wait. Coming back after weeks is one ordinary session, not a wall.
//
// Day keys are 'YYYY-MM-DD' in LOCAL time, never UTC, so a late-evening
// session is not filed as tomorrow.
//
// Pure functions, so the check script can call them.
// ---------------------------------------------------------------------------

/** 'YYYY-MM-DD' for a Date, in local time. */
export function dayKeyOf(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** A day key moved by whole days, in local time. */
export function addDays(dayKey, days) {
  const [y, m, d] = dayKey.split('-').map(Number);
  return dayKeyOf(new Date(y, m - 1, d + days));
}

/** Whole days from one day key to another (negative if `to` is earlier). */
export function daysBetween(from, to) {
  const [ay, am, ad] = from.split('-').map(Number);
  const [by, bm, bd] = to.split('-').map(Number);
  return Math.round((new Date(by, bm - 1, bd) - new Date(ay, am - 1, ad)) / 86400000);
}

/**
 * The item after one answer.
 *
 * @param item       the stored item, or undefined for a question met for the first time
 * @param questionId which question
 * @param correct    whether this answer was right
 * @param dayKey     today
 * @param intervals  the school's review gaps in days
 */
export function afterAnswer(item, questionId, correct, dayKey, intervals) {
  const top = intervals.length - 1;
  const step = correct ? Math.min((item?.step ?? -1) + 1, top) : 0;
  return {
    questionId,
    lessonId: item?.lessonId ?? null,
    step,
    dueOn: addDays(dayKey, intervals[step]),
    lastSeen: dayKey,
    seen: (item?.seen || 0) + 1,
    missed: (item?.missed || 0) + (correct ? 0 : 1)
  };
}

/** Everything due on or before today, most overdue first, then lowest step. */
export function dueItems(items = [], dayKey) {
  return items
    .filter((it) => it && it.dueOn <= dayKey)
    .sort((a, b) => (a.dueOn < b.dueOn ? -1 : a.dueOn > b.dueOn ? 1 : (a.step ?? 0) - (b.step ?? 0)));
}

/** Today's review session: the due list, cut at the school's cap. */
export function reviewSession(items, dayKey, cap) {
  const due = dueItems(items, dayKey);
  return { session: due.slice(0, Math.max(0, cap)), waiting: Math.max(0, due.length - cap), dueTotal: due.length };
}
