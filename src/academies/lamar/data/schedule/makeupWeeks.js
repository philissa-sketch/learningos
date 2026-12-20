/**
 * Make-up weeks: real school days with no new lessons. (Dec 20, 2026.)
 *
 * The parent: "This is the winter break week. Since this is winter week. I
 * will like this week to be for makeup work and his placement test."
 * Christmas Day (Dec 25) is already a holiday, so the week is Mon-Thu.
 * The Today screen reads this through makeupWeekFor() in the timetable slot.
 */
export const MAKEUP_WEEKS = [
  {
    start: '2026-12-21',
    end: '2026-12-24',
    name: 'Winter make-up week',
    note: 'No new lessons this week. Take the placement tests first, then finish the work that is behind.',
    placement: true
  }
];
