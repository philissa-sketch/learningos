/**
 * WORK FROM A QUARTER THAT HAS NOT OPENED STAYS OFF THE LEARNER'S SCREENS.
 * (Dec 28, 2026.)
 *
 * A parent asked for back work first, with nothing from later quarters in
 * sight. A school turns this on with schoolYear.HIDE_LATER_PERIODS; without it
 * every function here lets everything through. The parent's own screens never
 * call this file, and nothing is deleted: a row comes back the day its
 * quarter opens.
 *
 * Which quarter a row belongs to, in order:
 *   1. the quarter written on it. Late work given a January date is still the
 *      earlier quarter's work, and must stay.
 *   2. the school week it was scheduled for. A December piece whose Friday was
 *      a holiday is due in January and is still December's.
 *   3. its due date.
 * A row with none of the three is never hidden, and neither is finished work.
 */
import { academyContent } from '../content/academyContent.js';
import {
  calendarQuarter, hidesLaterQuarters, isCalendarYearBatchLabel,
  isQuarterAvailable, isQuarterlyBatchLabel
} from './schoolQuarter.js';
import { addDays, parseDateStr } from './scheduler.js';

const isLabel = (q) => isQuarterlyBatchLabel(q) || isCalendarYearBatchLabel(q);

/** Is this quarter label open to the learner's screens? */
export function showsQuarter(label, today = new Date()) {
  if (!hidesLaterQuarters() || !isLabel(label)) return true;
  return isQuarterAvailable(label, today);
}

/** Is the quarter this calendar day falls in open? Takes a Date or 'YYYY-MM-DD'. */
export function showsDay(day, today = new Date()) {
  if (!hidesLaterQuarters() || !day) return true;
  const date = typeof day === 'string' ? parseDateStr(day) : day;
  return showsQuarter(calendarQuarter(date).batchLabel, today);
}

export function showsWork(item, today = new Date()) {
  if (!hidesLaterQuarters() || !item) return true;
  if (item.done || item.completedAt || item.status === 'completed') return true;
  if (isLabel(item.quarter)) return showsQuarter(item.quarter, today);
  const start = academyContent().writing?.SCHOOL_YEAR_START;
  if (Number.isFinite(item.schoolWeek) && start) {
    return showsDay(addDays(start, (item.schoolWeek - 1) * 7), today);
  }
  return showsDay(item.dueDate, today);
}

/** The rows a learner's screen may list. */
export function openWorkOnly(items, today = new Date()) {
  if (!hidesLaterQuarters()) return items || [];
  return (items || []).filter((i) => showsWork(i, today));
}

/**
 * A book he has not opened, assigned only in a quarter that has not opened.
 * A book with no assignment is leisure reading and always shows.
 */
export function showsBook(book, academicAssignments = [], today = new Date()) {
  if (!hidesLaterQuarters() || !book?.title || book.status !== 'not-started') return true;
  const title = book.title.toLowerCase();
  const mine = academicAssignments.filter((a) => (a.title || '').toLowerCase().startsWith(title));
  return mine.length === 0 || mine.some((a) => showsWork(a, today));
}
