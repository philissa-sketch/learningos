// ---------------------------------------------------------------------------
// WINTER WEEK, Dec 21–24 2026. Added Dec 20 2026 at the owner's request:
// "I want the schedule to be in the app."
//
// The owner set this week aside for make-up work and re-measuring her
// Check-In (Grammar, Vocabulary, Reading). On these four dates her day is
// THIS list instead of her normal timetable. Every screen that shows her day
// (Today, Morning Circle, Home, the bell) reads it through
// orderedBlocksForDay() in config/schedule.js, so nothing else needs to know.
// Her saved timetable is not touched; on Dec 28 the normal week comes back
// by itself.
//
// The rule all week, decided by the owner Dec 20: she reads it herself first
// and taps the speaker only if she is still stuck. No automatic read-aloud.
//
// `link` sends the block's button to one of her screens directly
// (lib/blockLinks.js reads it before anything else). Words a child can read
// here follow the same rule as everywhere: no "behind", no "catch up".
//
// To add another special day: add its date (YYYY-MM-DD, her local date) and a
// block list. To cancel one: delete its date.
// ---------------------------------------------------------------------------

// Dec 21 2026 (owner): "The winter week plan is the book report, projects,
// finish up are there. Catchup is what she does. The normal week is what is
// hidden." So Dec 21–27 has NO timetable blocks at all: Today shows only its
// cards (book report, project, keep-watching, Finish Up). The block lists that
// were here Dec 20 (Check-In, journal, Khan grammar...) are in git history.
// Monday's Check-In re-measure is still reachable from Home ("Keep going").
export const SPECIAL_DAYS = {
  '2026-12-21': [],
  '2026-12-22': [],
  '2026-12-23': [],
  '2026-12-24': [],
  '2026-12-25': [],
  '2026-12-26': [],
  '2026-12-27': []
};

/** The line Today shows in place of the day on a break day. */
export const BREAK_DAY_NOTE = 'Winter week: no timetable. Your work is in the cards above: Finish Up, your book report and your project.';

/** Her local date as YYYY-MM-DD. */
export function localDayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** The special block list for this date, or null on a normal day. */
export function specialDayBlocks(date = new Date()) {
  return SPECIAL_DAYS[localDayKey(date)] || null;
}
