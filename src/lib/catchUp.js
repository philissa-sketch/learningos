/**
 * CARRYING BACK WORK INTO A NEW QUARTER WITHOUT PILING IT ON. (Dec 28, 2026.)
 *
 * At a quarter change the daily rows show only the new quarter's units, so
 * whatever was left of the last one simply vanished from the learner's day.
 * The parent wanted the opposite of both extremes: not dropped, and not all of
 * it at once ("I don't want him to be overwhelmed. I want him to learn").
 *
 * A school's catch-up plan (timetable slot, CATCH_UP_PLAN) says which
 * subjects carry their unfinished earlier units into their OWN daily row (the
 * earlier units come first, in order, because those courses build unit on
 * unit), and which go to one catch-up slot that serves a single item at a
 * time. Pure functions, so they are checked without a browser.
 */

/** Rows for one plan entry: same subject, and same strand when one is named. */
export function matchesEntry(row, entry, strandOf) {
  if (!row || row.subject !== entry.subject) return false;
  return !entry.strand || strandOf(row) === entry.strand;
}

/** Unfinished rows from the carried quarters, in quarter then sequence order. */
export function carriedRows(rows, plan, entry, strandOf) {
  if (!plan) return [];
  const order = plan.carryFrom || [];
  return (rows || [])
    .filter((r) => r && !r.completed && order.includes(r.batchLabel) && matchesEntry(r, entry, strandOf))
    .sort((a, b) => order.indexOf(a.batchLabel) - order.indexOf(b.batchLabel) ||
      (a.sequenceInQuarter || 0) - (b.sequenceInQuarter || 0));
}

/** The carried rows that keep their own daily row (e.g. math and grammar). */
export function ownBlockCarryOver(rows, plan, strandOf) {
  if (!plan) return [];
  return (plan.inOwnBlock || []).flatMap((entry) => carriedRows(rows, plan, entry, strandOf));
}

/**
 * What the catch-up slot serves today: { row, entry, left } for the first
 * plan entry with an unfinished carried unit, or { lessonSubject } once the
 * list is done, or null with no plan.
 */
export function catchUpItem(rows, plan, strandOf) {
  if (!plan) return null;
  for (const entry of plan.slot || []) {
    const open = carriedRows(rows, plan, entry, strandOf);
    if (open.length) {
      const left = (plan.slot || []).reduce((n, e) => n + carriedRows(rows, plan, e, strandOf).length, 0);
      return { row: open[0], entry, left };
    }
  }
  return plan.then?.lessonSubject ? { lessonSubject: plan.then.lessonSubject, label: plan.then.label } : null;
}

/**
 * True when the plan takes this row's course off the learner's day (the
 * plan's `skipOnToday` entries). The row and its grade are kept; it is only
 * not offered as today's work. (Jan 2, 2027.)
 */
export function skippedToday(row, plan, strandOf) {
  if (!plan || !Array.isArray(plan.skipOnToday)) return false;
  return plan.skipOnToday.some((entry) => matchesEntry(row, entry, strandOf));
}
