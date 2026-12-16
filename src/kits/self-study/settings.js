// ---------------------------------------------------------------------------
// THE SELF-STUDY KIT — SETTINGS.
//
// Every number the kit acts on lives here, named, and every school built on the
// kit may override any of them from its own folder. Nothing in the kit's screens
// or rules types a number of its own.
//
// ---- WHO THESE DEFAULTS ARE FOR ----
//
// An adult studying alone, in short sessions, around paid work, sometimes away
// for weeks. So:
//
//   * no calendar, no school days, no streaks — a gap is never "falling behind"
//   * nothing locks ahead — the path suggests a next lesson, it never forbids one
//   * review is capped per session, most overdue first, so coming back after a
//     month is a normal session and not a wall
//
// A school changes a value by exporting `settings` from its own folder; see
// settingsFor() below. Unknown keys are ignored rather than trusted.
// ---------------------------------------------------------------------------

export const DEFAULT_SETTINGS = Object.freeze({
  /** Share of a lesson's check questions answered right to count it as passed. */
  masteryBar: 0.8,

  /** Share of a written answer's key points covered to count it as right. */
  writtenPassShare: 0.75,

  /**
   * Expanding review gaps, in days. Right moves an item one step out; wrong
   * brings it back tomorrow. The last gap repeats.
   */
  reviewIntervals: Object.freeze([1, 3, 7, 16, 35, 70]),

  /** Most review questions offered in one sitting. The rest wait, unharmed. */
  reviewPerSession: 10,

  /** Whether lessons further along the path are closed until earlier ones pass. */
  lockAhead: false,

  /** Days away after which the home screen says "welcome back" and shows the gap. */
  welcomeBackAfterDays: 7
});

const NUMBER_KEYS = ['masteryBar', 'writtenPassShare', 'reviewPerSession', 'welcomeBackAfterDays'];

/**
 * A school's overrides laid over the defaults, keeping only values of the
 * right kind. A wrong value falls back to the default and is reported, so a typo
 * in a school folder cannot quietly turn the review queue off.
 */
export function settingsFor(overrides = {}) {
  const out = { ...DEFAULT_SETTINGS };
  const problems = [];
  for (const [key, value] of Object.entries(overrides || {})) {
    if (!(key in DEFAULT_SETTINGS)) {
      problems.push(`unknown setting "${key}"`);
      continue;
    }
    if (NUMBER_KEYS.includes(key)) {
      if (typeof value === 'number' && Number.isFinite(value) && value >= 0) out[key] = value;
      else problems.push(`"${key}" must be a number`);
    } else if (key === 'lockAhead') {
      if (typeof value === 'boolean') out[key] = value;
      else problems.push('"lockAhead" must be true or false');
    } else if (key === 'reviewIntervals') {
      if (Array.isArray(value) && value.length > 0 && value.every((n) => Number.isInteger(n) && n > 0)) {
        out[key] = Object.freeze([...value]);
      } else problems.push('"reviewIntervals" must be a list of whole days');
    }
  }
  return { settings: Object.freeze(out), problems };
}
