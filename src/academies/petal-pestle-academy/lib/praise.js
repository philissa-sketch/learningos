// ---------------------------------------------------------------------------
// DR. MARIGOLD, WHEN SHE GETS ONE RIGHT (Dec 4 2026).
//
// Asked for: "Correct-answer feedback, voiced as Dr. Marigold … in weekly
// tests, reading tests and lessons. Rotate at least 8 varied lines with no
// repeats."
//
// Before this a right answer got a ✓ and nothing else, while a wrong one got a
// whole sentence. A child reads that balance as "the app only talks to me when
// I'm wrong."
//
// ---- THE RULES THE LINES FOLLOW ----
//   · Marigold's voice: a botanist, warm, short. One sentence.
//   · They praise the THINKING (reading closely, checking, remembering), never
//     "you're so smart" — praise for being clever teaches a child to avoid the
//     hard question that might show she isn't.
//   · No line mentions petals, seeds or a score. Being right is never paid
//     (see the header of lib/economy.js), and the praise must not hint it is.
//
// ---- NO REPEATS ----
// A deck: every line is used once, in a shuffled order, before any line comes
// back, and a new shuffle never starts with the line the last one ended on.
// One deck is shared by every screen (praiseDeck), so a lesson and then a
// test do not both open with the same line.
// ---------------------------------------------------------------------------

export const PRAISE_LINES = [
  'Yes — you read that carefully, and it shows.',
  'Exactly right. That is how a good herbalist pays attention.',
  'Spot on. You remembered the part that matters.',
  'That’s it. You looked twice before you chose, didn’t you?',
  'Right again — that one was tucked away, and you found it.',
  'Lovely work. You put the pieces together yourself.',
  'Correct. I’d write that one in my field notebook.',
  'Yes! You didn’t let the tricky choice fool you.',
  'Well spotted. That came from reading, not guessing.',
  'Just right — steady and sure, like a good root.',
  'You’ve got it. That idea has taken hold.',
  'Beautifully done. You knew why, not only what.'
];

export const MIN_PRAISE_LINES = 8;

/** A fair shuffle. `rand` is injectable so a check can make it repeatable. */
function shuffle(list, rand) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * A deck of praise lines. next() never gives the same line twice in a row and
 * uses every line once before any comes back.
 */
export function makePraiseDeck(lines = PRAISE_LINES, rand = Math.random) {
  let pile = [];
  let last = null;
  return {
    next() {
      if (!lines.length) return '';
      if (!pile.length) {
        pile = shuffle(lines, rand);
        // The new round must not open with the line the last round closed on.
        if (lines.length > 1 && pile[0] === last) pile.push(pile.shift());
      }
      last = pile.shift();
      return last;
    }
  };
}

/** The one deck every screen draws from. */
export const praiseDeck = makePraiseDeck();

/**
 * Lines that stay put. A results screen re-renders; the line under question 3
 * must not change each time it does. `lineFor(key)` draws once per key.
 */
export function makePraiseBook(deck = praiseDeck) {
  const given = new Map();
  return {
    lineFor(key) {
      if (!given.has(key)) given.set(key, deck.next());
      return given.get(key);
    }
  };
}
