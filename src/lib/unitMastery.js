/**
 * UNIT MASTERY AND THE RETAKE RULE. (Jan 2, 2027.)
 *
 * The parent approved a research-based semester plan built on mastery
 * learning: a unit is finished only when its unit test reaches the school's
 * pass mark (80%), because moving on with gaps is what left earlier units
 * unlearned. Under the mark, the score is kept on the record, the unit stays
 * open, and the learner practises the missed skills for the school's retake
 * gap (2 school days) before retaking. The newest score counts.
 *
 * The rule lives in the school's semester plan (timetable CATCH_UP_PLAN,
 * `mastery: { passPercent, retakeAfterDays }`) and only applies from that
 * plan's start date, so scores entered before it are never reopened.
 * Course challenges are placement checks, not units, and are never held.
 * Pure functions, so they are checked without a browser.
 */

/** 'YYYY-MM-DD' for a local date. */
function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** The date `n` school days (Mon-Fri) after `from`. */
export function addSchoolDays(from, n) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  let left = Math.max(0, n);
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    const w = d.getDay();
    if (w !== 0 && w !== 6) left -= 1;
  }
  return dateKey(d);
}

/**
 * What a unit test score means under the plan.
 * @returns { passed, retakeOn, passPercent }  retakeOn is null when passed.
 */
export function unitTestResult({ percent, row, plan, today = new Date() }) {
  const rule = plan && plan.mastery;
  const passPercent = rule && Number(rule.passPercent);
  if (!passPercent || row?.isCourseChallenge || Number(percent) >= passPercent) {
    return { passed: true, retakeOn: null, passPercent: passPercent || null };
  }
  return { passed: false, retakeOn: addSchoolDays(today, Number(rule.retakeAfterDays) || 0), passPercent };
}

/** True when a unit is waiting for a retake: scored under the mark, still open. */
export function awaitingRetake(row) {
  return Boolean(row && !row.completed && row.retakeOn);
}

/** The line shown on the learner's row while a retake is owed. */
export function retakeNote(row, today = new Date()) {
  if (!awaitingRetake(row)) return '';
  const last = row.gradePercent !== null && row.gradePercent !== undefined ? `${Math.round(Number(row.gradePercent))}%` : 'under the mark';
  return dateKey(today) >= row.retakeOn
    ? `Retake the unit test today (last try ${last})`
    : `Last try ${last}: practise the missed skills, retake on ${row.retakeOn}`;
}
