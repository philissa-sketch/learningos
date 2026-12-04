// ---------------------------------------------------------------------------
// WHEN A TEST IS CELEBRATED (Dec 4 2026).
//
// Asked for: confetti and a sound "when an attempt lands in a passing band
// (got-it, or the reading equivalent)", and "a retake that converts a fail into
// a pass must be visibly bigger and different".
//
//   'pass'     — this try reached got-it (90%+, BANDS in config/assessment.js).
//                A reading test uses the same band on its percent.
//   'comeback' — a RE-TAKE that reached got-it when no earlier try of the same
//                test had. The bigger one.
//   null       — anything else. No confetti for 70–89%: that clears the week
//                (lib/rotatingBlock.js) but it is "nearly", not "got it".
//
// Pure, so the store can attach it to the attempt it saves and a check can
// test it without a screen.
// ---------------------------------------------------------------------------

import { bandFor } from '../config/assessment.js';

/** An attempt's score as a fraction, from `fraction` or `percent`. */
export function fractionOf(attempt) {
  if (!attempt) return 0;
  if (Number.isFinite(Number(attempt.fraction)) && attempt.fraction != null) return Number(attempt.fraction);
  if (Number.isFinite(Number(attempt.percent)) && attempt.percent != null) return Number(attempt.percent) / 100;
  if (attempt.total) return (Number(attempt.right) || 0) / attempt.total;
  return 0;
}

export function reachedGotIt(attempt) {
  return bandFor(fractionOf(attempt)).id === 'got-it';
}

/**
 * @param earlier  this test's earlier attempts (oldest first), not including `attempt`
 * @param attempt  the attempt just finished
 * @returns 'pass' | 'comeback' | null
 */
export function celebrationFor(earlier, attempt) {
  if (!reachedGotIt(attempt)) return null;
  const before = earlier || [];
  if (before.length && !before.some(reachedGotIt)) return 'comeback';
  return 'pass';
}

/**
 * How big the party is. The screen and the sound both read this, so a
 * comeback can never end up looking like an ordinary pass.
 */
export const CELEBRATION_STYLE = {
  pass: { pieces: 60, seconds: 2.6, colors: ['#f4b6c2', '#f7d774', '#a8c8a0', '#c9b6e4'], title: 'Got it!', notes: [523, 659, 784] },
  comeback: {
    pieces: 160,
    seconds: 4.2,
    colors: ['#f7d774', '#e8a33d', '#f4b6c2', '#a8c8a0', '#c9b6e4', '#ffffff'],
    title: 'You came back and got it!',
    notes: [392, 523, 659, 784, 1047]
  }
};

// ---------------------------------------------------------------------------
// SEEDS LANDING (Dec 4 2026)
//
// "A visible seeds-landing animation when seeds are earned, especially from a
// retake pass." Seeds are still paid for SITTING a test, never for the score
// (SEEDS in config/assessment.js) — this only makes the arrival visible. A
// re-take that comes back to pass already pays its sitting's seeds; what is
// bigger is the landing, not the amount.
// ---------------------------------------------------------------------------

/** Ledger kinds that are not seeds arriving. */
const NOT_ARRIVING = ['reserve', 'unreserve', 'spend', 'deduct'];

/**
 * The seed entries in `ledger` that are new since `seenIds` and are seeds
 * ARRIVING (earned or granted, not saved, spent or taken back).
 */
export function seedArrivals(seenIds, ledger) {
  const seen = seenIds instanceof Set ? seenIds : new Set(seenIds || []);
  return (ledger || []).filter(
    (e) => e && e.currency === 'seed' && Number(e.amount) > 0 && !NOT_ARRIVING.includes(e.kind) && !seen.has(e.entryId)
  );
}

/** How a landing looks: a comeback within the last few seconds makes it big. */
export const COMEBACK_WINDOW_MS = 15000;

export function landingFor(arrivals, lastCelebration, now = Date.now()) {
  const amount = (arrivals || []).reduce((n, e) => n + Number(e.amount || 0), 0);
  if (!amount) return null;
  const recent = lastCelebration && now - Date.parse(lastCelebration.at) < COMEBACK_WINDOW_MS;
  const big = !!recent && lastCelebration.kind === 'comeback';
  return { amount, big, seeds: Math.min(big ? 24 : 10, Math.max(3, amount)) };
}
