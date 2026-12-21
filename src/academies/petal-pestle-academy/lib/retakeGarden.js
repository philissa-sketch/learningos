// ---------------------------------------------------------------------------
// THE RE-TAKE GARDEN BED (Dec 4 2026).
//
// Asked for: "a retake-backlog garden view: failed and retake-queue tests
// shown as an empty or wilted garden bed that blooms as each is retaken and
// passed."
//
// One plot per test that is, or was, owed:
//
//   'empty'  — a test that is ready to sit and never has been. Bare soil.
//   'wilted' — sat, under the pass mark, and a re-take is still to come.
//   'bloom'  — under the pass mark at first, then re-taken and PASSED. This is
//              the whole point of the bed: it fills with flowers as she
//              comes back to things.
//   'rested' — three tries used without the pass mark. The week opened anyway
//              (weekTestCleared in lib/rotatingBlock.js). A small green
//              sprout, not a dead plant: a grown-up sits down with her on
//              these (retakeStatus says so), and the bed does not shame her.
//
// A test passed first time is not in the bed — it was never a re-take.
// Weekly tests and reading tests (Thursday and quarter) both plant here.
//
// The pass mark is the one her locks use (70%, Dec 4 2026). Pure: attempts in,
// plots out, so a check can grow a bed without a screen.
// ---------------------------------------------------------------------------

export const GARDEN_PASS_PERCENT = 70;
export const GARDEN_MAX_TRIES = 3;

/** Attempt kinds that are tests (weekly, quarter, reading Thursday/quarter). */
export const GARDEN_TEST_KINDS = ['weekly', 'quarter', 'reading-test', 'reading-quarter'];

const passed = (a) => Number(a?.percent) >= GARDEN_PASS_PERCENT;

/**
 * @param attemptsByTest { testId: attempt[] } (oldest first or not — sorted here)
 * @param owedTestIds    tests ready to sit (e.g. Catch-Up's list)
 * @param titleOf        (testId, latestAttempt) => label
 * @returns { plots: [{ testId, title, state, tries, best }], counts: { empty, wilted, bloom, rested } }
 */
export function retakeGarden({ attemptsByTest = {}, owedTestIds = [], titleOf = (id, a) => a?.title || id } = {}) {
  const plots = [];
  for (const [testId, raw] of Object.entries(attemptsByTest || {})) {
    const list = (raw || []).filter((a) => a && GARDEN_TEST_KINDS.includes(a.kind));
    if (!list.length) continue;
    list.sort((a, b) => (a.at < b.at ? -1 : 1));
    if (passed(list[0])) continue; // passed first time: never in the bed
    const best = Math.max(...list.map((a) => Number(a.percent) || 0));
    const state = list.slice(1).some(passed) ? 'bloom' : list.length >= GARDEN_MAX_TRIES ? 'rested' : 'wilted';
    const latest = list[list.length - 1];
    // Dec 21 2026: every try's score, oldest first (Gigi: "I want to see her tries scores").
    const scores = list.map((a) => Math.round(Number(a.percent) || 0));
    plots.push({ testId, title: titleOf(testId, latest), state, tries: list.length, best, scores, at: latest.at });
  }
  for (const testId of owedTestIds || []) {
    if (plots.some((p) => p.testId === testId)) continue;
    if ((attemptsByTest?.[testId] || []).some((a) => a && GARDEN_TEST_KINDS.includes(a.kind))) continue;
    plots.push({ testId, title: titleOf(testId, null), state: 'empty', tries: 0, best: null, scores: [], at: null });
  }
  // Waiting ones first (what she can do something about), flowers last.
  const order = { wilted: 0, empty: 1, rested: 2, bloom: 3 };
  plots.sort((a, b) => order[a.state] - order[b.state] || String(a.at || '').localeCompare(String(b.at || '')));
  const counts = { empty: 0, wilted: 0, bloom: 0, rested: 0 };
  for (const p of plots) counts[p.state]++;
  return { plots, counts };
}

/** What each plot looks like. Read by the screen; kept here so a check can see a bloom is a flower. */
export const PLOT_LOOK = {
  empty: { icon: '🟫', word: 'Ready to plant' },
  wilted: { icon: '🥀', word: 'Waiting for a re-take' },
  rested: { icon: '🌱', word: 'Resting — talk it over with a grown-up' },
  bloom: { icon: '🌷', word: 'Bloomed — re-taken and passed!' }
};

/**
 * HOW MUCH OF THE BED TO SHOW (Dec 4 2026). On her Dec 4 data the bed would
 * have had 48 waiting plots — the same wall of work Friday's lists were cut
 * down from. So every flower she has grown (bloom, rested) is always shown,
 * and at most `maxWaiting` of the waiting plots (wilted, then empty); the rest
 * are counted.
 */
export const GARDEN_MAX_WAITING = 8;

export function gardenView(plots, maxWaiting = GARDEN_MAX_WAITING) {
  const waiting = (plots || []).filter((p) => p.state === 'wilted' || p.state === 'empty');
  const grown = (plots || []).filter((p) => p.state === 'bloom' || p.state === 'rested');
  const shownWaiting = waiting.slice(0, maxWaiting);
  return { visible: [...shownWaiting, ...grown], hiddenWaiting: waiting.length - shownWaiting.length };
}
