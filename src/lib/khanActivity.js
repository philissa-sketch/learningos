/**
 * =============================================================================
 * KHAN ACTIVITY LOG → STRUGGLE SIGNALS.  (Dec 20, 2026)
 * =============================================================================
 *
 * The learner works self-paced. Khan's assignment CSV only holds assigned
 * work, so it misses nearly everything he does. The per-student Activity log
 * (teacher account > Reports > student > Activity log) has every exercise,
 * quiz and unit test with its course, date, mastery level and score — but no
 * download button.
 *
 * The parent chose (Dec 20, 2026): Claude reads that Activity log weekly and
 * leaves a CSV in her LearningOS folder; she presses one Import button. This
 * file reads that CSV and turns it into the "stuck skills" list. Pure — no
 * database, no React — so scripts/verify-khan-activity.mjs can hold it.
 *
 * FILE FORMAT (written by Claude, one row per activity line):
 *   Date,Course,Activity,Type,Mastery level,Minutes,Score
 *   2026-12-17 09:30,6th grade math,Order of operations with fractions and exponents,exercise,Proficient,0,4/4
 * Type is exercise | quiz | unit-test | course-challenge | video | article | other.
 * Score is "correct/total" or "-" when the line has none.
 * =============================================================================
 */
import { parseCsv } from './khanImport.js';
import { parseScore } from './gradeScale.js';

export const ACTIVITY_HEADERS = ['Date', 'Course', 'Activity', 'Type', 'Mastery level', 'Minutes', 'Score'];

/** True when a parsed CSV looks like an activity file rather than the assignment export. */
export function isActivityFile(headers = []) {
  const low = headers.map((h) => h.trim().toLowerCase());
  return low.includes('activity') && low.includes('course') && low.includes('mastery level');
}

const clean = (s) => String(s ?? '').trim();
const PROFICIENT_OR_BETTER = /proficient|mastered/i;

/** Rows ready for the khanActivity table. Lines without a date or activity are dropped. */
export function parseActivityFile(text) {
  const { headers, records } = parseCsv(text);
  if (!isActivityFile(headers)) return { ok: false, rows: [], reason: 'not-activity-file' };
  const get = (r, name) => {
    const h = headers.find((x) => x.trim().toLowerCase() === name.toLowerCase());
    return h ? clean(r[h]) : '';
  };
  const rows = [];
  for (const r of records) {
    const date = get(r, 'Date');
    const activity = get(r, 'Activity');
    if (!date || !activity) continue;
    const course = get(r, 'Course');
    const scoreText = get(r, 'Score');
    const score = scoreText && scoreText !== '-' ? parseScore(scoreText) : null;
    const minutes = Number(get(r, 'Minutes'));
    rows.push({
      key: `${date}|${course}|${activity}`,
      date,
      course,
      activity,
      type: (get(r, 'Type') || 'other').toLowerCase(),
      mastery: get(r, 'Mastery level') && get(r, 'Mastery level') !== '-' ? get(r, 'Mastery level') : null,
      minutes: Number.isFinite(minutes) ? minutes : 0,
      correct: score?.correct ?? null,
      total: score?.total ?? null,
      percent: score ? score.percent : null,
      importedAt: new Date().toISOString()
    });
  }
  return { ok: true, rows };
}

/**
 * Skills he is stuck on, from activity rows.
 *
 * A skill (course + activity title) is STUCK when, inside the window, it has a
 * scored attempt and he has NOT yet reached Proficient on it, and either
 *   - his best score is under `threshold` percent, or
 *   - he has tried it `tries` or more times.
 * One bad try followed by Proficient is a normal learning curve, not a flag.
 *
 * Returns [{ course, activity, attempts, best, last, lastDate }] sorted with
 * the most attempts first.
 */
export function stuckSkills(rows = [], { today = new Date(), days = 28, threshold = 70, tries = 3 } = {}) {
  const since = new Date(today.getTime() - days * 86400000);
  const sinceStr = `${since.getFullYear()}-${String(since.getMonth() + 1).padStart(2, '0')}-${String(since.getDate()).padStart(2, '0')}`;
  const bySkill = new Map();
  for (const r of rows) {
    if (!r || String(r.date).slice(0, 10) < sinceStr) continue;
    if (!['exercise', 'quiz', 'unit-test', 'course-challenge'].includes(r.type)) continue;
    const k = `${r.course}|${r.activity}`;
    const s = bySkill.get(k) || { course: r.course, activity: r.activity, attempts: 0, best: null, last: null, lastDate: '', proficient: false };
    if (r.mastery && PROFICIENT_OR_BETTER.test(r.mastery)) s.proficient = true;
    if (r.percent !== null && r.percent !== undefined) {
      s.attempts++;
      s.best = s.best === null ? r.percent : Math.max(s.best, r.percent);
      if (r.date >= s.lastDate) { s.last = r.percent; s.lastDate = r.date; }
    }
    bySkill.set(k, s);
  }
  return [...bySkill.values()]
    .filter((s) => s.attempts > 0 && !s.proficient && (s.best < threshold || s.attempts >= tries))
    .sort((a, b) => b.attempts - a.attempts || a.best - b.best)
    .map(({ proficient, ...rest }) => rest);
}
