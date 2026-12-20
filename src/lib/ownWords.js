/**
 * ======================================================================
 * HIS OWN WORDS. (Dec 20, 2026.)
 * ======================================================================
 *
 * The parent asked whether she grades too easily. Reading his record showed
 * a different problem first: four journal entries were pasted straight out
 * of an AI search page (the page's own buttons came along: "AI Mode",
 * "You said", "AI responses may include mistakes"), and about ten more read
 * like AI text. Some of those got an A+.
 *
 * She chose: block pasting in his writing boxes, keep it in research notes
 * (copying a quote into notes is how research works). Three parts live here,
 * all plain rules, no AI:
 *
 *   1. aiTells(text)    the leftovers a copy from an AI page carries.
 *   2. typing clock     minutes he actually typed, gaps over a minute ignored.
 *   3. ownWordsFacts()  the line her grading screen shows.
 *
 * A FACT, NOT A VERDICT. A flag says "this text contains X". Whether it is
 * his is still her call, the same rule the check-problem count follows.
 */

/** Pieces of an AI page or chat that come along when the text is copied. */
export const AI_TELLS = [
  { label: 'AI page buttons ("AI Mode")', re: /\bAI Mode\b/i },
  { label: 'chat leftovers ("You said")', re: /\bYou said\b[:\s]/i },
  { label: 'AI disclaimer', re: /AI (responses|overviews?) may (include|contain|display)/i },
  { label: 'page buttons ("Open sidebar", "Show more")', re: /\b(Open sidebar|Show (more|all)|Copy link|Regenerate)\b/i },
  { label: 'chatbot offer ("Would you like…")', re: /\bWould you like (me )?to\b/i },
  { label: 'chatbot opener ("Certainly!", "Great question")', re: /\b(Certainly!|Great question|I hope this helps|As an AI\b)/i },
  { label: 'chatbot wording ("delve", "tapestry", "In summary,")', re: /\b(delve|delving|tapestry|multifaceted|In summary,|In conclusion, it is (important|clear))/i },
  { label: 'markdown symbols (**, ###)', re: /(\*\*[^*\n]+\*\*|^#{2,}\s)/m },
  { label: 'source tags ("[1]", "+2")', re: /(\[\d+\]|\s\+\d\s*$)/m }
];

export function aiTells(text) {
  const s = String(text || '');
  if (!s.trim()) return [];
  return AI_TELLS.filter((t) => t.re.test(s)).map((t) => t.label);
}

/** A pause longer than this is a break, not typing. */
export const IDLE_GAP_MS = 60 * 1000;

/** Add one keystroke to a running total. Pure, so it can be tested. */
export function addTypingTime(clock, now) {
  const last = clock?.lastAt || 0;
  const gap = last ? now - last : 0;
  const add = gap > 0 && gap <= IDLE_GAP_MS ? gap : 0;
  return { ms: (clock?.ms || 0) + add, lastAt: now };
}

export const minutesOf = (ms) => Math.round((Number(ms) || 0) / 60000);

/**
 * The line shown beside his work. Words per minute is the plainest test:
 * a 7th grader composing types about 5–20 words a minute. 300 words in two
 * minutes did not come from the keyboard.
 */
export function ownWordsFacts({ text, typingMs, pasteBlocked } = {}) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
  const tells = aiTells(text);
  const facts = { words, tells, minutes: null, wpm: null, tooFast: false, pasteBlocked: Number(pasteBlocked) || 0 };
  if (Number.isFinite(typingMs) && typingMs > 0) {
    facts.minutes = Math.max(1, minutesOf(typingMs));
    facts.wpm = Math.round(words / (typingMs / 60000));
    facts.tooFast = words >= 60 && facts.wpm > 45;
  } else if (Number.isFinite(typingMs) && words >= 60) {
    // Recorded, and zero: the words arrived without typing.
    facts.minutes = 0;
    facts.tooFast = true;
  }
  return facts;
}
