/**
 * =============================================================================
 * PER-LEARNER PACING: pass marks, practice bar, moving on, review spacing.
 * =============================================================================
 *
 * ---- THE GAP (audit, Dec 16, 2026) ----
 *
 * "The learner profile drives nothing; mastery thresholds are hard-coded."
 * Every learner on this platform had to clear 90% to master a lesson, 80% on
 * in-lesson practice, and moved on after 2 tries at 80%, because those were
 * constants in the engine. A family could describe their child in the profile
 * and none of it changed how the child was taught.
 *
 * ---- WHAT THIS DOES ----
 *
 * The profile's "Pacing" section holds four answers a parent picks. This file
 * turns them into numbers, and the engine reads the numbers from here instead
 * of from constants. An unanswered question uses today's default, so a school
 * whose profile has no Pacing section behaves exactly as before.
 *
 * ---- WHY A MODULE-LEVEL VALUE ----
 *
 * The rules are read in many places (the lesson screen, Today, the board, the
 * roster), most of them plain functions with no access to the store. Each
 * browser tab runs one school at a time, and the store pushes that school's
 * pacing here whenever its profile loads or changes. Pure functions that need
 * the numbers can still be handed a pacing object directly, for tests.
 */
import { profileAnswers } from '../lib/learnerProfile.js';

export const DEFAULT_PACING = Object.freeze({
  masteryThreshold: 0.9,
  practiceThreshold: 0.8,
  moveOnAttempts: 2,
  moveOnAccuracy: 0.8,
  reviewSpacing: 1
});

/** Answer text → value. Keys are the exact option labels in learnerProfile.js. */
export const PACING_CHOICES = Object.freeze({
  passMark: Object.freeze({ '80%': 0.8, '85%': 0.85, '90% (default)': 0.9, '95%': 0.95 }),
  practiceBar: Object.freeze({ '70%': 0.7, '80% (default)': 0.8, '90%': 0.9 }),
  moveOn: Object.freeze({
    'After 2 tries at 80% or better (default)': 2,
    'After 3 tries at 80% or better': 3,
    'Never: they must reach the pass mark': Infinity
  }),
  reviewSpacing: Object.freeze({
    'Closer together (more review)': 0.6,
    'Standard (default)': 1,
    'Further apart (less review)': 1.5
  })
});

/** The pacing a profile asks for. Unknown or missing answers keep the default. */
export function pacingFromProfile(profile) {
  const a = profileAnswers(profile, 'pacing');
  const pick = (question, fallback) => {
    const value = PACING_CHOICES[question][a[question]];
    return value === undefined ? fallback : value;
  };
  return Object.freeze({
    masteryThreshold: pick('passMark', DEFAULT_PACING.masteryThreshold),
    practiceThreshold: pick('practiceBar', DEFAULT_PACING.practiceThreshold),
    moveOnAttempts: pick('moveOn', DEFAULT_PACING.moveOnAttempts),
    moveOnAccuracy: DEFAULT_PACING.moveOnAccuracy,
    reviewSpacing: pick('reviewSpacing', DEFAULT_PACING.reviewSpacing)
  });
}

let active = DEFAULT_PACING;

/** The running school's pacing. */
export function activePacing() {
  return active;
}

/** Set by the store when a school's profile loads or changes. */
export function setActivePacing(pacing) {
  active = pacing ? Object.freeze({ ...DEFAULT_PACING, ...pacing }) : DEFAULT_PACING;
}

/** "90%" for screens that tell the learner what masters a lesson. */
export function passMarkLabel(pacing = active) {
  return `${Math.round(pacing.masteryThreshold * 100)}%`;
}
