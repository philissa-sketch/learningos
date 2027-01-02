/**
 * =============================================================================
 * IMPORT KHAN SCORES FROM THE TEACHER CSV.  (Dec 20, 2026)
 * =============================================================================
 *
 * Khan has no API. A teacher (coach) account can download a CSV of
 * assignment scores: My Classes > Reports > Download CSV. The parent set up a
 * free coach account with a class called "LearningOS" so these scores stop
 * being copied in by hand, and so the struggle signals on the parent board
 * ("Scores under 70% in …") run on Khan's own numbers.
 *
 * This file is pure (no database, no React) so the rules can be checked by
 * scripts/verify-khan-import.mjs. It does three jobs:
 *
 *   1. parseCsv          — reads the file, quotes and all.
 *   2. detectColumns     — finds the student, title and score columns by
 *                          name, because Khan does not publish its headers
 *                          and has changed them before.
 *   3. planKhanImport    — matches each CSV row to a unit already in
 *                          LearningOS and decides what would change.
 *
 * THE SAFETY RULES (same spirit as src/lib/protectedWork.js):
 *   * The import only ever FILLS an empty grade. It never clears, lowers or
 *     replaces a grade already on a unit. A unit she graded by hand with a
 *     different score is shown as "different — left alone" for her to decide.
 *   * It never deletes or adds units. A Khan title with no matching unit is
 *     listed, not created.
 *   * Nothing is written until she has seen the preview and pressed Import,
 *     and the caller backs up first (see KhanImportPanel.jsx).
 * =============================================================================
 */
import { parseScore } from './gradeScale.js';

// ---------------------------------------------------------------------------
// 1. CSV
// ---------------------------------------------------------------------------

/** RFC-4180-ish CSV parser: quoted fields, doubled quotes, CRLF, BOM. */
export function parseCsv(text) {
  const src = String(text || '').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (inQuotes) {
      if (c === '"') {
        if (src[i + 1] === '"') { field += '"'; i++; } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && src[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some((v) => v.trim() !== '')) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((v) => v.trim() !== '')) rows.push(row);
  if (rows.length === 0) return { headers: [], records: [] };
  const headers = rows[0].map((h) => h.trim());
  const records = rows.slice(1).map((r) => {
    const o = {};
    headers.forEach((h, i) => { o[h] = (r[i] ?? '').trim(); });
    return o;
  });
  return { headers, records };
}

// ---------------------------------------------------------------------------
// 2. COLUMNS
// ---------------------------------------------------------------------------

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9%]+/g, ' ').trim();

// Ordered: the first pattern that matches a header wins for that role.
const COLUMN_PATTERNS = {
  student: [/^student name$/, /^student$/, /^name$/, /^nickname$/, /^username$/, /student/, /learner/],
  title: [/^assignment( name| title)?$/, /^content( title| name)?$/, /^title$/, /^exercise$/, /^skill$/, /assignment/, /content/, /title/],
  unit: [/^unit$/, /unit name/, /^unit title$/],
  score: [/^score$/, /^score %$/, /^percent( correct)?$/, /^%$/, /score/, /percent/, /grade/],
  // Real Khan header (Dec 2026): "Highest Number Of Questions Correct Ever".
  // Khan keeps a learner's best attempt as the score of record, so that wins
  // over "Number Of Questions Correct At Due Date".
  correct: [/highest number of questions correct/, /questions correct at due date/, /^(questions )?correct$/, /num(ber)? correct/, /^points( earned)?$/],
  total: [/total number of questions/, /^(questions )?total$/, /total questions/, /^out of$/, /^points possible$/, /possible/],
  url: [/assignment url/, /^url$/, /link/],
  type: [/assignment type/, /^type$/, /activity type/],
  status: [/^status$/, /^completion( status)?$/, /^completed$/],
  date: [/most recent completion date/, /completed (on|at|date)/, /^completion date$/, /^date completed$/, /submitted/, /^due( date)?$/, /date/]
};

/** Map each role to the header that fills it, or null. */
export function detectColumns(headers = []) {
  const used = new Set();
  const out = {};
  for (const [role, patterns] of Object.entries(COLUMN_PATTERNS)) {
    out[role] = null;
    for (const p of patterns) {
      const hit = headers.find((h) => !used.has(h) && p.test(norm(h)));
      if (hit) { out[role] = hit; used.add(hit); break; }
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// 3. MATCHING
// ---------------------------------------------------------------------------

// Words Khan adds around a unit name that LearningOS titles do not carry.
const NOISE = /\b(unit test|unit|quiz \d+|quiz|course challenge|mastery challenge|test|practice|lesson \d+|lesson)\b/g;

export function titleKey(s) {
  return norm(s).replace(NOISE, ' ').replace(/\b(and|the|of|a|an|with)\b/g, ' ').replace(/\s+/g, ' ').trim();
}

/** What kind of Khan activity a CSV title is. Only unit tests and challenges grade a unit. */
export function activityKind(title, type = '') {
  const t = `${norm(type)} ${norm(title)}`;
  if (/course challenge/.test(t)) return 'course-challenge';
  if (/unit test/.test(t)) return 'unit-test';
  if (/\bquiz\b/.test(t)) return 'quiz';
  return 'practice';
}

function scoreOf(rec, cols) {
  if (cols.correct && cols.total) {
    const p = parseScore(`${rec[cols.correct]}/${rec[cols.total]}`);
    if (p) return p;
  }
  if (cols.score) {
    const p = parseScore(rec[cols.score]);
    if (p) return p;
  }
  return null;
}

const urlPath = (u) => {
  try { return new URL(String(u)).pathname.replace(/\/+$/, '').toLowerCase(); } catch { return ''; }
};

/**
 * Match by link first: a unit test's address starts with its unit's address
 * (…/cc-sixth-grade-math/cc-6th-ratios-prop-topic/test/…). The longest unit
 * address that prefixes the assignment address wins.
 */
export function matchUnitByUrl(assignmentUrl, units) {
  const a = urlPath(assignmentUrl);
  if (!a) return null;
  let best = null;
  for (const u of units) {
    const p = urlPath(u.khanAcademyUrl);
    if (p && (a === p || a.startsWith(`${p}/`)) && (!best || p.length > urlPath(best.khanAcademyUrl).length)) best = u;
  }
  return best;
}

/** Find the one LearningOS unit a Khan title belongs to, or null. */
export function matchUnit(khanTitle, units, unitHint = '', assignmentUrl = '') {
  const byUrl = assignmentUrl ? matchUnitByUrl(assignmentUrl, units) : null;
  if (byUrl) return byUrl;
  const keys = [titleKey(unitHint), titleKey(khanTitle)].filter(Boolean);
  for (const k of keys) {
    const exact = units.filter((u) => titleKey(u.skillTitle) === k);
    if (exact.length === 1) return exact[0];
  }
  for (const k of keys) {
    // Containment either way, but only when it picks out exactly one unit and
    // the shorter side is a real phrase (not one stray word).
    const hits = units.filter((u) => {
      const uk = titleKey(u.skillTitle);
      if (!uk || !k) return false;
      const shorter = uk.length < k.length ? uk : k;
      if (shorter.split(' ').length < 2 && shorter.length < 8) return false;
      return k.includes(uk) || uk.includes(k);
    });
    if (hits.length === 1) return hits[0];
  }
  return null;
}

/** Student names found in the file, most rows first. */
export function studentsIn(records, cols) {
  if (!cols.student) return [];
  const counts = new Map();
  for (const r of records) {
    const s = r[cols.student];
    if (s) counts.set(s, (counts.get(s) || 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([s]) => s);
}

const KIND_RANK = { 'course-challenge': 3, 'unit-test': 2 };

/**
 * Decide what an import would do. Writes nothing.
 *
 * @param records  parsed CSV records
 * @param cols     detectColumns() result
 * @param units    the school's khanAcademyAssignments rows
 * @param student  which student's rows to use (null = all rows)
 * @returns { fill, same, different, practice, unmatched, unscored }
 *   fill      — [{ unit, percent, raw, khanTitle }]  empty grade → will be filled
 *   same      — already graded with this score, nothing to do
 *   different — graded by hand with another score: LEFT ALONE, shown to her
 *   practice  — quiz/practice scores on a matched unit (signal only, not a grade)
 *   unmatched — Khan titles with no LearningOS unit
 *   unscored  — rows with no usable score (not started, in progress)
 */
export function planKhanImport({ records = [], cols = {}, units = [], student = null } = {}) {
  const plan = { fill: [], same: [], different: [], practice: [], unmatched: [], unscored: [] };
  const best = new Map(); // unit.id -> best grading row
  for (const rec of records) {
    if (student && cols.student && rec[cols.student] !== student) continue;
    const khanTitle = cols.title ? rec[cols.title] : '';
    if (!khanTitle) continue;
    const score = scoreOf(rec, cols);
    if (!score) { plan.unscored.push({ khanTitle }); continue; }
    const unit = matchUnit(khanTitle, units, cols.unit ? rec[cols.unit] : '', cols.url ? rec[cols.url] : '');
    if (!unit) { plan.unmatched.push({ khanTitle, percent: score.percent }); continue; }
    const kind = activityKind(khanTitle, cols.type ? rec[cols.type] : '');
    if (!KIND_RANK[kind]) { plan.practice.push({ unit, khanTitle, kind, percent: score.percent }); continue; }
    const prev = best.get(unit.id);
    // Course challenge beats unit test; within a kind, the higher score (Khan
    // keeps a learner's best attempt as the score of record).
    if (!prev || KIND_RANK[kind] > KIND_RANK[prev.kind] || (KIND_RANK[kind] === KIND_RANK[prev.kind] && score.percent > prev.percent)) {
      best.set(unit.id, { unit, khanTitle, kind, percent: score.percent, raw: score.raw });
    }
  }
  for (const item of best.values()) {
    const { unit } = item;
    const hasPercent = Number.isFinite(Number(unit.gradePercent)) && unit.gradePercent !== null && unit.gradePercent !== '';
    if (!hasPercent && !unit.grade) plan.fill.push(item);
    // Waiting for a retake (lib/unitMastery.js): a new score is the retake.
    else if (!unit.completed && unit.retakeOn && (!hasPercent || Math.round(Number(unit.gradePercent)) !== item.percent)) plan.fill.push({ ...item, retake: true });
    else if (hasPercent && Math.round(Number(unit.gradePercent)) === item.percent) plan.same.push(item);
    else plan.different.push({ ...item, current: hasPercent ? `${Math.round(Number(unit.gradePercent))}%` : unit.grade });
  }
  return plan;
}

/** The struggle picture from a plan: matched scores under 70, by subject. */
export function lowScoresBySubject(plan, threshold = 70) {
  const out = {};
  for (const item of [...plan.fill, ...plan.same, ...plan.practice]) {
    if (item.percent < threshold) {
      const s = item.unit.subject || 'other';
      (out[s] = out[s] || []).push({ title: item.unit.skillTitle, khanTitle: item.khanTitle, percent: item.percent });
    }
  }
  return out;
}
