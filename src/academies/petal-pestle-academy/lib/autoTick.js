// ---------------------------------------------------------------------------
// AUTO-TICK — a work block ticks itself when the work is saved (Dec 20 2026).
//
// The declutter audit: since Nov 30 the Skills Block was ticked 11 times and
// actually done 5. Eight projects were marked done on one day with no
// check-ins. A hand tick records that a button was pressed, not that work
// happened. So for every block whose work the app itself saves, the tick
// comes from the saved work, and the hand tick is switched off.
//
// workDoneToday() answers:
//   true  — today's work for this block is saved
//   false — it is not, yet
//   null  — the app cannot see this block's work (Khan math and grammar,
//           Friday Finish, Singing & Movement, breaks). Those keep the hand
//           tick exactly as before.
//
// Pure, so a check can run it.
// ---------------------------------------------------------------------------

/** A timestamp (ISO string or ms) as her local YYYY-MM-DD. */
export function localDay(at) {
  if (at == null) return null;
  const d = new Date(at);
  if (Number.isNaN(d.getTime())) return null;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// Her app courses: lesson id prefix and test id prefix.
const COURSES = {
  herbalism: { lesson: 'hb-', test: 'herbalism' },
  science: { lesson: 'sl-', test: 'sciencelab' },
  social: { lesson: 'ss-', test: 'social' },
  body: { lesson: 'body-', test: 'humanbody' }
};

/** The subjects whose work the app saves, and so tick themselves. */
export const AUTO_TICK_SUBJECTS = ['reading', 'words', 'journal', 'skills', ...Object.keys(COURSES)];

export function workDoneToday(block, state, dayKey) {
  const subject = block?.subject;
  if (!subject || !AUTO_TICK_SUBJECTS.includes(subject)) return null;
  // Friday's Skills Check-In saves the same way as the Skills Block.
  const s = state || {};

  if (subject === 'skills') return s.skillsBlockState?.lastSkillsDay === dayKey;
  if (subject === 'journal') return (s.journal || []).some((e) => localDay(e.at) === dayKey);
  if (subject === 'words') return (s.spellingResults || []).some((r) => (r.dayKey || localDay(r.at)) === dayKey);
  if (subject === 'reading') {
    return (s.attempts || []).some((a) => String(a.kind || '').startsWith('reading') && (a.dayKey || localDay(a.at)) === dayKey);
  }

  const c = COURSES[subject];
  const readToday = Object.values(s.lessonReads || {}).some(
    (r) => String(r.lessonId || '').startsWith(c.lesson) && localDay(r.lastReadAt) === dayKey
  );
  if (readToday) return true;
  return (s.attempts || []).some(
    (a) => String(a.testId || '').startsWith(c.test) && (a.dayKey || localDay(a.at)) === dayKey
  );
}
