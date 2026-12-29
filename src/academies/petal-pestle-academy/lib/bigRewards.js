// ---------------------------------------------------------------------------
// BIGGER REWARDS — Dec 28 2026 (owner, item 17): bigger rewards for first-try
// vocab, re-take passes, Mom-OK'd work and a finished topic week, and "Can Dr.
// Marigold let her know as well when she did a great job to earn the points".
//
// Each bonus is paid in Petals (the greenhouse money) and leaves a note that
// Dr. Marigold reads to her at the top of Today next time she opens it, naming
// what she did and what it earned. A note waits until she taps "Thanks", so a
// reward Mom gives on the Grown-Up side is still told to her later.
//
// Re-take passes already pay most (PASS_PETALS.comeback 40 vs 20, with
// fireworks) and the celebration screen names them, so they leave no note.
// ---------------------------------------------------------------------------

export const BIG_REWARDS = {
  firstTryVocab: 25, // vocabulary test at 70%+ (one try each week)
  momOkProject: 20, // on top of the project's own petals
  momOkReport: 30, // a finished book report Mom says counts
  topicWeek: 30 // first pass of a topic week's Friday test
};

export const VOCAB_BONUS_PERCENT = 70;

/** Dr. Marigold's words for each bonus. */
export function rewardLine(kind, { title = '', right, total, petals } = {}) {
  const p = `${petals} bonus petals`;
  switch (kind) {
    case 'firstTryVocab':
      return `You got ${right} of ${total} on your vocabulary test on the first try! That earned you ${p} for your greenhouse.`;
    case 'momOkProject':
      return `Mom said your project${title ? ` “${title}”` : ''} counts! Great work. You earned your project petals and ${p}.`;
    case 'momOkReport':
      return `Mom said your book report counts! Reading it to her was a big job. You earned ${p}.`;
    case 'topicWeek':
      return `You finished the whole week on ${title || 'your topic'} and passed the test! That earned you ${p}.`;
    default:
      return `Great job! You earned ${p}.`;
  }
}
