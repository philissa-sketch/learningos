// ---------------------------------------------------------------------------
// THE SKILLS BLOCK — Nov 30 2026.
//
// Approved: a daily practice block, three tracks — Math Fluency, Reading &
// Writing Foundations, Missed-Questions Review. Not a test. §9's rule for the
// warm-up applies here too: nothing in this file is a grade, and nothing it
// writes may land in the gradebook. It moves no strand, it sits no exam.
//
// ---- THREE STANDING RULES, ALL FROM THE Nov 30 2026 APPROVAL ----
//
//   1. Math Fluency is FILL-IN, never multiple choice. Picking the right
//      answer out of four is not the same skill as producing it, and
//      producing it is the one worth thirty seconds a day for six years.
//
//   2. Reading & Writing Foundations has NO "read it to me". Everywhere else
//      in this app, read-aloud is help (v3.80's whole reason for existing).
//      This track is the opposite kind of practice — decoding and writing
//      mechanics — and reading it to her would hand her the one thing she is
//      meant to be practising.
//
//   3. It is UNTIMED and it is NOT COUNTED toward her subject grades. It
//      reuses the existing spaced-review plumbing (lib/reviewQueue.js,
//      recordItemEvents with evidenceSource 'review') for its one track that
//      touches real graded content, and lib/gradebook.js reads only
//      `attempts` — never `reviewItems` — so that reuse is free. Math Fluency
//      and Reading & Writing Foundations touch NEITHER `attempts` NOR
//      `reviewItems`; they keep their own small state (see
//      store/useAppStore.js, skillsBlockState) so there is no way for a
//      future change to either of those two systems to accidentally pull
//      Skills Block results into a Georgia record.
//
// ---- "ONE STEP AT A TIME, NO MENU" ----
//
// Azianna's own rule, recorded before this block existed: she wants to be
// prompted one thing at a time, never handed a choice of what to do next.
// This file hands the SCREEN a fixed, ordered plan — math, then reading and
// writing, then review — and the screen runs it start to finish. Nothing
// here is a menu and nothing here should become one.
// ---------------------------------------------------------------------------

import { isoWeekdayOf } from '../config/schedule.js';
import { pickWarmUp } from './reviewQueue.js';
import { SENTENCE_FIX_BANK, gradeSentenceFix } from '../data/skillsBlock/sentenceFixBank.js';

// Re-exported so SkillsBlockView.jsx can pull every Skills Block helper from
// this one file, the same as pickSentenceFix beside it — rather than reaching
// into data/skillsBlock/sentenceFixBank.js directly for grading alone.
export { gradeSentenceFix };

// ---------------------------------------------------------------------------
// A SMALL SEEDED RNG, LOCAL TO THIS FILE.
//
// assessmentEngine.js has its own (hashString + seededRandom) but keeps them
// private — on purpose, the same reason this file does not import the Khan
// unit tables: one system's internals are not another system's dependency.
// This is the same two-line shape, not a shared one, so each file can change
// its own without checking the other.
// ---------------------------------------------------------------------------

function hashString(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return h >>> 0;
  };
}

function seededRandom(seed) {
  let a = seed();
  return () => {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeRng(seedKey) {
  return seededRandom(hashString(String(seedKey)));
}

function randInt(rng, min, max) {
  // inclusive both ends
  return min + Math.floor(rng() * (max - min + 1));
}

function shuffleInPlace(list, rng) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// ---------------------------------------------------------------------------
// MATH FLUENCY — six tiers, fill-in only.
//
// Tiers only ever move by one, and only after a run of answers in the same
// direction (applyMathOutcome, below) — never from a single lucky or unlucky
// question. A tier that moved on one answer would be noise wearing the name
// of a measurement, and this is explicitly NOT a measurement (rule 3 above).
// ---------------------------------------------------------------------------

export const MATH_TIER_COUNT = 6;
export const MATH_TIER_LABELS = {
  1: 'Addition facts',
  2: 'Subtraction facts',
  3: 'Addition & subtraction within 20',
  4: 'Multiplication facts',
  5: 'Division facts',
  6: 'Mixed multiplication & division'
};

function mathItemFor(tier, rng, idSeed) {
  let a, b, op, answer, prompt;
  switch (tier) {
    case 1: {
      a = randInt(rng, 0, 9);
      b = randInt(rng, 0, 9);
      op = '+';
      answer = a + b;
      break;
    }
    case 2: {
      // minuend first, so the fact stays a whole-number subtraction within 20
      a = randInt(rng, 0, 20);
      b = randInt(rng, 0, a);
      op = '−';
      answer = a - b;
      break;
    }
    case 3: {
      if (rng() < 0.5) {
        a = randInt(rng, 0, 20);
        b = randInt(rng, 0, 20 - a);
        op = '+';
        answer = a + b;
      } else {
        a = randInt(rng, 0, 20);
        b = randInt(rng, 0, a);
        op = '−';
        answer = a - b;
      }
      break;
    }
    case 4: {
      a = randInt(rng, 0, 10);
      b = randInt(rng, 0, 10);
      op = '×';
      answer = a * b;
      break;
    }
    case 5: {
      // built from the multiplication fact so it always divides evenly
      b = randInt(rng, 1, 10);
      answer = randInt(rng, 1, 10);
      a = b * answer;
      op = '÷';
      break;
    }
    default: {
      // tier 6: a two-digit number by a one-digit number, either operation
      if (rng() < 0.5) {
        b = randInt(rng, 2, 12);
        answer = randInt(rng, 2, 12);
        a = b * answer;
        op = '÷';
      } else {
        a = randInt(rng, 2, 12);
        b = randInt(rng, 2, 12);
        op = '×';
        answer = a * b;
      }
    }
  }
  prompt = `${a} ${op} ${b}`;
  return { id: `mf-${idSeed}-${tier}-${a}${op}${b}`, tier, prompt, answer: String(answer) };
}

/** `count` fill-in facts at one tier, no two with the same prompt. */
export function buildMathSet(tier, count, seedKey) {
  const t = Math.max(1, Math.min(MATH_TIER_COUNT, tier || 1));
  const rng = makeRng(`math|${seedKey}|${t}`);
  const items = [];
  const seenPrompts = new Set();
  let guard = 0;
  while (items.length < count && guard < count * 25) {
    guard++;
    const item = mathItemFor(t, rng, items.length);
    if (seenPrompts.has(item.prompt)) continue;
    seenPrompts.add(item.prompt);
    items.push(item);
  }
  return items;
}

/**
 * ONE fact, generated fresh — for a session that adjusts tier question by
 * question rather than building the whole set up front.
 *
 * ---- WHY THIS EXISTS BESIDE buildMathSet ----
 *
 * The tier is adaptive (applyMathOutcome, below) and the UI is meant to feel
 * that way within a single session, not just tomorrow — three right in a
 * row should visibly move her up before the set she is answering has ended.
 * A pre-built set of six fixed its tier at the first question; this lets the
 * screen ask for item N+1 only once it knows what item N's answer did to the
 * tier.
 *
 * `seedKey` should include the item's position (e.g. `${dayKey}|skillsMath|3`)
 * so the same session never regenerates an identical fact twice by accident.
 */
export function generateMathItem(tier, seedKey) {
  const t = Math.max(1, Math.min(MATH_TIER_COUNT, tier || 1));
  const rng = makeRng(`math1|${seedKey}|${t}`);
  return mathItemFor(t, rng, seedKey);
}

/**
 * Move the adaptive tier after one answer.
 *
 * Three right in a row moves up one tier. Two wrong in a row moves down one
 * tier. Either move resets BOTH streaks, so a tier change always starts the
 * count fresh rather than carrying a streak across the boundary it just
 * crossed.
 */
export function applyMathOutcome(state, correct) {
  const tier = state?.tier ?? 1;
  const correctStreak = state?.correctStreak ?? 0;
  const wrongStreak = state?.wrongStreak ?? 0;
  if (correct) {
    const streak = correctStreak + 1;
    if (streak >= 3) return { tier: Math.min(MATH_TIER_COUNT, tier + 1), correctStreak: 0, wrongStreak: 0 };
    return { tier, correctStreak: streak, wrongStreak: 0 };
  }
  const streak = wrongStreak + 1;
  if (streak >= 2) return { tier: Math.max(1, tier - 1), correctStreak: 0, wrongStreak: 0 };
  return { tier, correctStreak: 0, wrongStreak: streak };
}

/** Grading a typed math answer: digits only, trimmed — "12 " is 12. */
export function gradeMathAnswer(item, typed) {
  const given = String(typed ?? '').trim();
  return given === item.answer;
}

// ---------------------------------------------------------------------------
// READING & WRITING FOUNDATIONS — two fill-in activities, no read-aloud.
//
//   · Word Unscramble — her REAL current spelling list (lib/wordStudy.js),
//     letters shuffled, typed back in order. Reuses the list a grown-up
//     already sees on her spelling test, so this never invents a second list
//     for the same week.
//   · Sentence Fix — one blank per sentence, from the small authored bank in
//     data/skillsBlock/sentenceFixBank.js.
// ---------------------------------------------------------------------------

/** A scrambled version of `word`, never equal to the word itself (length > 2). */
function scramble(word, rng) {
  const letters = word.split('');
  if (letters.length < 3) return letters.join('');
  let out = letters.join('');
  let guard = 0;
  while (out.toLowerCase() === word.toLowerCase() && guard < 20) {
    out = shuffleInPlace([...letters], rng).join('');
    guard++;
  }
  return out;
}

/**
 * `count` word-unscramble items from her real current spelling list.
 * `wordListEntries` is the `.list` array wordListFor() already returns —
 * this file never recomputes the list itself, so the Skills Block and her
 * spelling test can never quietly disagree about which ten words are hers
 * this week.
 */
export function buildWordUnscramble(wordListEntries, count, seedKey) {
  const rng = makeRng(`wu|${seedKey}`);
  const pool = shuffleInPlace([...(wordListEntries || [])], rng).slice(0, count);
  return pool.map((entry) => ({
    id: `wu-${entry.word.toLowerCase()}`,
    word: entry.word,
    scrambled: scramble(entry.word, rng),
    answer: entry.word.toLowerCase()
  }));
}

export function gradeWordUnscramble(item, typed) {
  return String(typed ?? '').trim().toLowerCase() === item.answer;
}

/**
 * `count` Sentence Fix items, preferring ones NOT in `recentIds` so the same
 * handful does not repeat two sessions running. Falls back to the whole bank
 * once there is not enough unseen material left — thirty items is not enough
 * to hold out forever against a four-times-a-week block.
 */
export function pickSentenceFix(count, seedKey, recentIds = []) {
  const recent = new Set(recentIds);
  const rng = makeRng(`sf|${seedKey}`);
  const fresh = shuffleInPlace(SENTENCE_FIX_BANK.filter((x) => !recent.has(x.id)), rng);
  const stale = shuffleInPlace(SENTENCE_FIX_BANK.filter((x) => recent.has(x.id)), rng);
  return [...fresh, ...stale].slice(0, count);
}

// ---------------------------------------------------------------------------
// MISSED-QUESTIONS REVIEW — the existing Leitner queue, a bigger helping.
//
// Deliberately calls pickWarmUp rather than writing a second picker: one
// retrieval policy in this app, not two (see pickWarmUp's own comment). What
// is different is the pool — this excludes whatever she has already
// answered today, including this morning's warm-up, so the Skills Block
// never just repeats the doorway.
// ---------------------------------------------------------------------------

export function pickSkillsReview(reviewItems, dayKey, eligibleQuestionIds, excludeIds, count) {
  const excluded = new Set(excludeIds || []);
  const pool = (eligibleQuestionIds || []).filter((id) => !excluded.has(id));
  return pickWarmUp(reviewItems, dayKey, pool, count);
}

// ---------------------------------------------------------------------------
// THE SESSION PLAN — how many of each, by day.
//
// Nov 30 2026 approved a bite-sized 30-minute version Monday/Wednesday, to
// leave room for Garden & Herbalism Projects and Free Reading.
//
// Dec 4 2026: Monday/Wednesday went back to the FULL 80-minute, three-part
// version — Math Fluency 25 min, Reading & Writing Foundations 25 min,
// Missed-Questions Review 30 min (`parts`, below; the screen shows them as
// "Part 1 of 3" and so on). Garden and Free Reading came off those two days
// to make the room (config/schedule.js). Tuesday/Thursday keep the short
// BLENDED version — every track still runs, just fewer items in each, rather
// than dropping a track to save time.
//
// The session is still UNTIMED: there is no clock on the screen. The minutes
// in `parts` are what the timetable allows; the item counts are sized so an
// unhurried nine-year-old fills roughly that time (about 35–40 seconds a math
// fact with feedback, a little over a minute per reading item, about a minute
// and a half per review question). If she finishes early, she finishes early.
//
// Friday (Dec 4 2026) runs the CHECK-IN: the same three tracks, a short fixed
// helping, whose results are SAVED per Friday (skillsBlockState.checkIns) so a
// grown-up can see week over week whether the practice is working. It is
// still not graded and still never touches `attempts`.
// ---------------------------------------------------------------------------

export const SKILLS_BLOCK_PLAN = {
  // Dec 20 2026 (owner): Mon/Wed back to 30 minutes, so the full plan is sized
  // for 10 + 10 + 10. Still three parts, still untimed.
  full: {
    kind: 'full',
    math: 15,
    wordUnscramble: 5,
    sentenceFix: 5,
    review: 7,
    parts: { math: 10, reading: 10, review: 10 }
  },
  short: { kind: 'short', math: 3, wordUnscramble: 2, sentenceFix: 1, review: 2 },
  checkIn: { kind: 'checkIn', math: 10, wordUnscramble: 4, sentenceFix: 4, review: 5 }
};

/** Monday/Wednesday → full; Tuesday/Thursday → short; Friday → checkIn.
 *  A weekend falls back to short (nothing schedules it, but a grown-up can
 *  still open the screen by hand). */
export function skillsBlockPlanForDay(date = new Date()) {
  const dow = isoWeekdayOf(date);
  if (dow === 1 || dow === 3) return SKILLS_BLOCK_PLAN.full;
  if (dow === 5) return SKILLS_BLOCK_PLAN.checkIn;
  return SKILLS_BLOCK_PLAN.short;
}

/** How many Friday check-ins are kept — a school year of Fridays and a bit. */
export const CHECK_IN_HISTORY_LIMIT = 40;

/** Right-out-of-total for a list of booleans. */
function tally(outcomes) {
  const list = (outcomes || []).map(Boolean);
  return { right: list.filter(Boolean).length, total: list.length };
}

/**
 * One Friday check-in, as stored. Pure, so the check can run it.
 * `mathTierStart` is where the adaptive tier stood when she began; `mathTierEnd`
 * is where her answers left it. Accuracy alone would hide progress (a harder
 * tier lowers it), so both are kept side by side.
 */
export function buildCheckInRecord({ dayKey, mathTierStart, mathTierEnd, mathOutcomes, readingOutcomes, reviewOutcomes }) {
  return {
    dayKey,
    mathTierStart,
    mathTierEnd,
    math: tally(mathOutcomes),
    reading: tally(readingOutcomes),
    review: tally(reviewOutcomes)
  };
}

/** Newest first, one per day (a re-run the same Friday replaces that day's), capped. */
export function addCheckIn(checkIns, record) {
  const rest = (checkIns || []).filter((c) => c.dayKey !== record.dayKey);
  return [record, ...rest].slice(0, CHECK_IN_HISTORY_LIMIT);
}
