// ---------------------------------------------------------------------------
// WHAT COUNTS AS A REAL REFLECTION (Nov 26, 2026)
//
// Her words, as his teacher: "I have informed him multiple times that he should
// be writing in paragraphs so I know that he is learning."
//
// Until today the box took `"d"` and moved on. The standard existed, she had
// given it repeatedly, and the screen let him past it every time — so catching
// it fell to her, by hand, after the fact, on every lesson. This module puts
// the standard where the work happens.
//
// His record, for calibration: 78 reflections, median 19 words, 45 of them over
// ten words. He can already do this. The gate is not a new demand, it is the
// existing demand made real.
//
// ---- WHY 20 AND NOT A PARAGRAPH ----
//
// A paragraph is nearer 40-50 words, and that is the eventual target. But the
// Lesson Engine currently asks for a reflection on EVERY beat, and one lesson
// has six — `ae7-lift-2`, Nov 4, produced 'hard', 'intresting', 'ok',
// 'intresting', 'ok', 'interesting'. A 50-word gate six times in one sitting is
// 300 words of reflection per lesson, which would not produce paragraphs; it
// would produce resentment and padding.
//
// ---- WHY 15, AND HOW THAT NUMBER WAS CHOSEN ----
//
// Not by judgement — by running the rule over all 78 reflections he has
// actually written. The first draft of this file said 20, and 20 was wrong:
// it blocked SEVEN genuinely good answers, including
//
//   "Lift is the upward force that pushes a wing into the sky when air moves
//    past it."                                                      (17 words)
//   "Historiography is the study of how historians write about the past — and
//    why our understanding changes."                                (19 words)
//
// His median reflection is 19 words. A 20-word floor sits ON his median, which
// means roughly half his honest work gets refused — the fastest way to teach a
// child that the rule is arbitrary and the effort is pointless.
//
// His real answers divide cleanly. The junk is 1-7 words (33 of them, mostly
// one). The real work starts at 16. Exactly one entry sits between, a 10-word
// line in capitals. A floor of 15 blocks every piece of junk, blocks that one
// too, and refuses nothing he has ever written in earnest.
//
// **When the per-lesson count is trimmed to two or three real reflections,
// raise this toward 40-50 and the paragraphs follow.** The two numbers belong
// together and should move together — a high floor asked six times a lesson
// produces padding, not paragraphs.
//
// ---- WHY WORDS AND NOT SENTENCES ----
//
// The daily writing drills count sentences, deliberately, because counting
// words on a five-sentence structure exercise rewards padding. This is the
// opposite situation: a twelve-year-old typing an explanation does not reliably
// punctuate, and a sentence detector would reject good thinking for a missing
// full stop. A word count is predictable, visible as he types, and cannot be
// argued with.
// ---------------------------------------------------------------------------

/** Default floor. See the note above before changing it. */
export const REFLECTION_MIN_WORDS = 15;

/**
 * Distinct-word floor, to stop the obvious cheat.
 *
 * "ok ok ok ok ok…" clears any word count. Requiring a spread of different
 * words costs an honest answer nothing — twenty words of real explanation are
 * essentially never eight of the same one — and makes the lazy path longer than
 * the real one, which is the only kind of anti-cheat worth having.
 */
export const REFLECTION_MIN_DISTINCT = 8;

export function reflectionWords(text) {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * Judge one reflection. Pure, so the guard can exercise it directly and the
 * screen and any future report read the same rule rather than two copies.
 *
 * Returns the counts as well as the verdict because the screen shows him the
 * number as he types — a gate that will not say how far off he is reads as
 * the app being broken.
 */
export function checkReflection(text, minWords = REFLECTION_MIN_WORDS, minDistinct = REFLECTION_MIN_DISTINCT) {
  const words = reflectionWords(text);
  const distinct = new Set(words.map((w) => w.toLowerCase().replace(/[^a-z0-9']/gi, ''))).size;
  const needed = Math.max(0, minWords - words.length);
  // The distinct floor never exceeds the word floor: on a 10-word setting,
  // demanding 8 different words is reasonable; demanding 8 of 5 is impossible.
  const distinctFloor = Math.min(minDistinct, minWords);

  if (words.length < minWords) {
    return {
      ok: false,
      words: words.length,
      distinct,
      needed,
      reason: 'too-short',
      message: `${needed} more word${needed === 1 ? '' : 's'} to go — explain it like you are teaching someone who has never heard of it.`
    };
  }
  if (distinct < distinctFloor) {
    return {
      ok: false,
      words: words.length,
      distinct,
      needed: 0,
      reason: 'repetitive',
      message: 'That is the same word over and over — write what you actually understood.'
    };
  }
  return { ok: true, words: words.length, distinct, needed: 0, reason: null, message: null };
}
