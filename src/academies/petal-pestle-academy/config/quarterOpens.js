// ---------------------------------------------------------------------------
// WHEN EACH QUARTER'S COURSE WORK OPENS (Dec 28 2026).
//
// Gigi: "Azianna's school work has went into Qtr 3 work which doesn't start
// until Jan 4th."
//
// Her courses move on by mastery alone (lib/rotatingBlock.js nextStepFor), with
// no dates. Finish Up's "lessons this week" also listed the next unread lessons
// in course order, which after Herbalism Q2 were Quarter 3 lessons, and a
// Finish Up row opens its lesson past the lock. So she read Herbalism Q3 from
// Nov 16 and sat Q3 tests in Dec.
//
// Now a week whose quarter has not opened yet is held: no new lesson, no test,
// no Finish Up row, no garden plot. Nothing is deleted. Work she already did in
// Quarter 3 stays in her record and the gradebook, and comes back the day the
// quarter opens.
//
// Q3 opens on the first school day back, Monday Jan 4 2027 (the calendar's Q3
// period starts Jan 1, a holiday). Q4 opens with its calendar period.
// ---------------------------------------------------------------------------

export const QUARTER_OPENS = {
  1: '2026-08-03',
  2: '2026-11-01',
  3: '2027-01-04',
  4: '2027-04-01'
};

/** Local YYYY-MM-DD for a Date (or a day key passed through). */
export function dayKeyFor(day = new Date()) {
  if (typeof day === 'string') return day.slice(0, 10);
  const d = day instanceof Date ? day : new Date(day);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/**
 * ROUND 2 (owner, Dec 28 2026): from Jan 4 2027 she does the Quarter 1 and 2
 * lessons again as her third and fourth quarters (lib/round2.js). From that
 * day these dates decide when each set of lessons opens: Quarter 1's lessons
 * on Jan 4, Quarter 2's on Apr 1 (her fourth quarter), and Quarter 3 and 4's
 * next school year. Before Jan 4, QUARTER_OPENS above still rules.
 * The Aug and Nov 2027 dates are placeholders until next year's calendar is set.
 */
export const ROUND2_STARTS = '2027-01-04';
export const ROUND2_OPENS = {
  1: '2027-01-04',
  2: '2027-04-01',
  3: '2027-08-02',
  4: '2027-11-01'
};

/** The open dates that apply on `day`. */
export function opensFor(day = new Date()) {
  return dayKeyFor(day) >= ROUND2_STARTS ? ROUND2_OPENS : QUARTER_OPENS;
}

/** Has this quarter's course work opened on `day`? Unknown quarters are open. */
export function quarterIsOpen(quarter, day = new Date()) {
  const opens = opensFor(day)[Number(quarter)];
  return !opens || dayKeyFor(day) >= opens;
}

/** "Monday, January 4" for the day a quarter opens. */
export function quarterOpensLabel(quarter, day = new Date()) {
  const key = opensFor(day)[Number(quarter)];
  if (!key) return '';
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

/**
 * Dec 28 2026 (owner): "at the end of the qtr there are qtr exams. Azianna was
 * able to move forward to the next qtr without completing them. That needs to
 * be fixed." From this day, a course's next quarter does not open until its
 * quarter exam is cleared — 70%+, or all three tries used, the same rule as a
 * week test. It starts with round 2 on Jan 4 rather than today, so the change
 * does not drop four exams on her in the last week of the break.
 */
export const EXAM_GATE_FROM = '2027-01-04';

/** Is the quarter-exam gate on, on `day`? */
export function examGateOn(day = new Date()) {
  return dayKeyFor(day) >= EXAM_GATE_FROM;
}
