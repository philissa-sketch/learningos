/**
 * ======================================================================
 * A SUGGESTED GRADE SHE CONFIRMS. (Dec 20, 2026.)
 * ======================================================================
 *
 * The parent: "I don't know if I am being too lenient on my son with his
 * grading. Is there a way a built in grader can be added?" Reading his
 * record: on his own work she grades about one letter high (a 61-word
 * essay got a B+), and pieces copied from AI pages got A+.
 *
 * This scores the four journal rubric rows from things a string can
 * honestly measure. It is plain rules, no AI, and every score comes with
 * the reason, so she can see why and overrule it. It never saves a grade.
 *
 *   structure  the drill's required parts (DRILL_REQUIREMENTS) or, when a
 *              drill names none, paragraphs and sentences
 *   detail     length against the prompt's minimum, plus specifics
 *              (numbers, names, units), minus vague words
 *   clarity    sentence length: run-ons and one-line blobs
 *   mechanics  capitals / end punctuation problems per sentence
 *              (writingCheck.mechanicsIssues; spelling stays hers)
 *
 * OWN WORDS FIRST. When the text carries AI-page leftovers or arrived
 * faster than anyone types, every row is suggested at 1 and it says why:
 * copied work earns no credit until she decides it is his.
 */
import { mechanicsIssues, taskIssues, sentencesOf, wordsOf } from './writingCheck.js';
import { ownWordsFacts } from './ownWords.js';
import { percentToLetter } from './gradeScale.js';

export const RUBRIC_KEYS = ['structure', 'clarity', 'detail', 'mechanics'];

/** The same arithmetic the store uses when she saves (gradeWritingEntryRubric). */
export function rubricPercent(scores) {
  const v = RUBRIC_KEYS.map((k) => Number(scores?.[k]));
  if (v.some((n) => !Number.isFinite(n) || n < 1 || n > 4)) return null;
  const avg = v.reduce((a, b) => a + b, 0) / v.length;
  return Math.round(60 + ((avg - 1) / 3) * 40);
}

const clamp = (n) => Math.max(1, Math.min(4, n));
const VAGUE = /\b(good|bad|nice|cool|stuff|things?|a lot|lots|very|really|awesome|fun|kind of|sort of)\b/gi;

function paragraphsOf(text) {
  return String(text || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

/** Specifics a reader could picture: numbers, units, names mid-sentence. */
export function specificsOf(text) {
  const s = String(text || '');
  const numbers = (s.match(/\b\d+(\.\d+)?\b/g) || []).length;
  const names = sentencesOf(s)
    .map((x) => x.split(/\s+/).slice(1).filter((w) => /^[A-Z][a-z]{2,}/.test(w)).length)
    .reduce((a, b) => a + b, 0);
  return numbers + names;
}

export function suggestJournalRubric(text, { requirements = [], minWords = 0, typingMs = null } = {}) {
  const words = wordsOf(text).length;
  const sentences = sentencesOf(text);
  const why = {};
  const scores = {};

  const own = ownWordsFacts({ text, typingMs });
  if (own.tells.length || own.tooFast) {
    const reason = own.tells.length
      ? `Looks copied from an AI page (${own.tells[0]}). If it isn't his, it earns no credit.`
      : `${words} words typed in ${own.minutes} min, faster than anyone composes. If it isn't his, it earns no credit.`;
    for (const k of RUBRIC_KEYS) { scores[k] = 1; why[k] = reason; }
    return finish(scores, why, { copied: true });
  }
  if (words === 0) {
    for (const k of RUBRIC_KEYS) { scores[k] = 1; why[k] = 'Nothing written.'; }
    return finish(scores, why);
  }

  // ---- structure ----
  if (requirements.length) {
    const missing = taskIssues(text, requirements).length;
    scores.structure = clamp(4 - missing);
    why.structure = missing === 0
      ? `Did every part the drill asked for (${requirements.length}).`
      : `Missed ${missing} of ${requirements.length} parts the drill asked for.`;
  } else {
    const paras = paragraphsOf(text).length;
    const n = sentences.length;
    scores.structure = paras >= 3 && n >= 6 ? 4 : paras >= 2 || n >= 5 ? 3 : n >= 3 ? 2 : 1;
    why.structure = `${paras} paragraph${paras === 1 ? '' : 's'}, ${n} sentence${n === 1 ? '' : 's'}.`;
  }

  // ---- detail ----
  const spec = specificsOf(text);
  const vague = (String(text).match(VAGUE) || []).length;
  const ratio = minWords > 0 ? words / minWords : 1;
  let detail;
  if (ratio < 0.5) detail = 1;
  else if (ratio < 1) detail = 2;
  else detail = spec >= 3 && ratio >= 1.25 ? 4 : spec >= 1 ? 3 : 2;
  if (vague / words > 0.04 && detail > 1) detail -= 1;
  scores.detail = detail;
  why.detail = [
    minWords > 0 ? `${words} of ${minWords} words asked` : `${words} words`,
    `${spec} specific${spec === 1 ? '' : 's'} (numbers, names)`,
    vague ? `${vague} vague word${vague === 1 ? '' : 's'} ("good", "stuff", "a lot")` : null
  ].filter(Boolean).join(', ') + '.';

  // ---- clarity ----
  const lengths = sentences.map((x) => wordsOf(x).length);
  const avg = lengths.reduce((a, b) => a + b, 0) / Math.max(1, lengths.length);
  const runOns = lengths.filter((n) => n > 35).length;
  let clarity;
  if (sentences.length === 1 && words > 40) clarity = 1;
  else if (avg > 30 || avg < 4) clarity = 2;
  else clarity = runOns === 0 ? 4 : runOns === 1 ? 3 : 2;
  // Two sentences are too few to show he can carry a reader.
  const tooShort = sentences.length < 3;
  if (tooShort) clarity = Math.min(clarity, 2);
  scores.clarity = clarity;
  why.clarity = tooShort
    ? `Only ${sentences.length} sentence${sentences.length === 1 ? '' : 's'}, too short to show it reads clearly.`
    : runOns
    ? `${runOns} run-on sentence${runOns === 1 ? '' : 's'} (over 35 words); average ${Math.round(avg)} words a sentence.`
    : `Average ${Math.round(avg)} words a sentence, no run-ons.`;

  // ---- mechanics ----
  const issues = mechanicsIssues(text);
  const count = issues.reduce((a, i) => a + (Number(i.count) || 1), 0);
  const rate = count / Math.max(1, sentences.length);
  scores.mechanics = rate === 0 ? 4 : rate <= 0.15 ? 3 : rate <= 0.4 ? 2 : 1;
  why.mechanics = count === 0
    ? 'Capitals and end punctuation are right. Check spelling yourself.'
    : `${count} capital or punctuation problem${count === 1 ? '' : 's'} in ${sentences.length} sentences. Check spelling yourself.`;

  return finish(scores, why);
}

function finish(scores, why, extra = {}) {
  const percent = rubricPercent(scores);
  return { scores, why, percent, letter: percentToLetter(percent), ...extra };
}

/** How far her grade sits above the suggestion, in percentage points. */
export function aboveSuggestion(herScores, suggestion) {
  const hers = rubricPercent(herScores);
  if (hers === null || !suggestion || suggestion.percent === null) return null;
  return hers - suggestion.percent;
}
