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

const circle = {
  id: 'blk-open',
  subject: 'notes',
  label: 'Morning Circle',
  icon: '🌅',
  start: '09:00',
  minutes: 10,
  kind: 'open',
  note: 'Read your notes and look at today. It is a short winter-week day.'
};

const stretch = (id, start) => ({
  id,
  label: 'Stretch & Reset',
  icon: '🧘',
  start,
  minutes: 5,
  kind: 'break'
});

const READ_FIRST = 'Read each question yourself first. Tap 🔊 only if you are still stuck.';

export const SPECIAL_DAYS = {
  '2026-12-21': [
    circle,
    {
      id: 'ww-checkin',
      subject: 'checkin',
      label: 'Check-In: Grammar, Vocabulary, Reading',
      icon: '🌱',
      start: '09:10',
      minutes: 30,
      kind: 'signature',
      note: `About 8 questions each. ${READ_FIRST}`,
      link: { label: 'Open the Check-In', view: 'diagnostic', detail: 'Grammar, Vocabulary, Reading' }
    },
    stretch('ww-break-mon', '09:40'),
    {
      id: 'ww-skills-mon',
      subject: 'skills',
      label: 'Skills practice',
      icon: '🔁',
      start: '09:45',
      minutes: 10,
      kind: 'signature',
      note: '10 minutes, then stop.'
    }
  ],
  '2026-12-22': [
    circle,
    {
      id: 'ww-bookreport-tue',
      subject: 'writing',
      label: 'Book report: A Family of Poems',
      icon: '📚',
      start: '09:10',
      minutes: 30,
      kind: 'signature',
      note: 'Write your first draft.',
      link: { label: 'Open my book report', view: 'bookReport', detail: 'First draft' }
    },
    {
      id: 'ww-journal-tue',
      subject: 'journal',
      label: 'Journal',
      icon: '✏️',
      start: '09:40',
      minutes: 10,
      kind: 'signature',
      note: 'Write 5 sentences about anything you like.'
    }
  ],
  '2026-12-23': [
    circle,
    {
      id: 'ww-khan-grammar',
      label: 'Khan: Syntax: sentences and clauses',
      subject: 'writing',
      icon: '✍️',
      start: '09:10',
      minutes: 20,
      kind: 'core',
      note: 'Do the unit on Khan Academy.'
    },
    stretch('ww-break-wed', '09:30'),
    {
      id: 'ww-retakes',
      subject: 'catchup',
      label: 'Take 2 tests again',
      icon: '🌷',
      start: '09:35',
      minutes: 30,
      kind: 'signature',
      note: `Read the lesson again first, then the test. ${READ_FIRST}`,
      link: { label: 'Open my test garden', view: 'friday', detail: 'Pick 2 tests' }
    }
  ],
  '2026-12-24': [
    circle,
    {
      id: 'ww-bookreport-thu',
      subject: 'writing',
      label: 'Finish the book report',
      icon: '📚',
      start: '09:10',
      minutes: 20,
      kind: 'signature',
      note: 'Finish it and read it over once.',
      link: { label: 'Open my book report', view: 'bookReport', detail: 'Finish' }
    },
    {
      id: 'ww-projects',
      subject: 'projects',
      label: 'Show a grown-up 2 projects',
      icon: '🌿',
      start: '09:30',
      minutes: 10,
      kind: 'signature',
      note: 'Pick 2 projects you finished on Dec 11 and show what you made.',
      link: { label: 'Open my projects', view: 'projects', detail: 'Pick 2' }
    },
    {
      id: 'ww-skills-thu',
      subject: 'skills',
      label: 'Skills practice',
      icon: '🔁',
      start: '09:40',
      minutes: 10,
      kind: 'signature',
      note: '10 minutes, then stop. Then press Send my work.'
    }
  ]
};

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

// Dec 21 2026 (owner): "hide the planner on her today's page until next
// monday". Until this date (her local day, exclusive) Today shows only the
// day's blocks: the book report, project, keep-watching and Finish Up cards
// above them are hidden. Nothing is deleted; they come back on their own.
export const HIDE_TODAY_CARDS_UNTIL = '2026-12-28';

/** True while Today's extra cards are hidden. */
export function todayCardsHidden(date = new Date()) {
  return localDayKey(date) < HIDE_TODAY_CARDS_UNTIL;
}
