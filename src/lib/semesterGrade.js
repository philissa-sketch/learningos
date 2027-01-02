/**
 * A SEMESTER GRADE BY CATEGORY WEIGHTS. (Jan 2, 2027.)
 *
 * The parent approved a semester plan whose grading follows the research on
 * testing and feedback: tests count most, weekly quizzes next, written work
 * next, practice least. A school names the weights and the date they start
 * (timetable CATCH_UP_PLAN `grading: { from, label, weights }`). Only work
 * dated on or after `from` counts, so earlier grades are never reweighted.
 *
 * Each category is averaged on its own (each item keeps its own weight inside
 * it), then the categories are blended by the school's weights. A category
 * with nothing in it yet is left out and the others share its weight, so an
 * early-semester grade is not dragged to zero by work not yet assigned.
 * Pure functions, so they are checked without a browser.
 */

export const GRADE_CATEGORIES = Object.freeze(['tests', 'quizzes', 'written', 'practice']);

/**
 * @param items   [{ category, value (0..1), weight? }]
 * @param weights { tests, quizzes, written, practice } (any scale)
 * @returns { average (0..1) | null, byCategory: { [c]: { average, count, weight } } }
 */
export function weightedByCategory(items, weights) {
  const byCategory = {};
  for (const c of GRADE_CATEGORIES) {
    const inC = (items || []).filter((i) => i && i.category === c && Number.isFinite(i.value));
    const w = inC.reduce((n, i) => n + (Number(i.weight) > 0 ? Number(i.weight) : 1), 0);
    byCategory[c] = {
      count: inC.length,
      weight: Number(weights?.[c]) || 0,
      average: w > 0 ? inC.reduce((n, i) => n + i.value * (Number(i.weight) > 0 ? Number(i.weight) : 1), 0) / w : null
    };
  }
  const present = GRADE_CATEGORIES.filter((c) => byCategory[c].average !== null && byCategory[c].weight > 0);
  const total = present.reduce((n, c) => n + byCategory[c].weight, 0);
  const average = total > 0 ? present.reduce((n, c) => n + byCategory[c].average * byCategory[c].weight, 0) / total : null;
  return { average, byCategory };
}

/** True when a date string falls on or after the semester start. */
export function inSemester(date, from) {
  const d = String(date || '').slice(0, 10);
  return Boolean(from && d && d >= from);
}
