// ---------------------------------------------------------------------------
// HER SCHOOL DAY.
//
// Built like Lamar's, with a bell — the grandmother's instruction, word for
// word. His app rings between blocks and it is the single thing that makes a
// homeschool day feel like a school day rather than a long afternoon that never
// formally starts or ends.
//
// ---- WHY THESE TIMES ----
//
// This was a FOUR-HOUR instructional day. On Aug 13 Gigi asked for hour-long
// blocks on Maths, Reading and Language Arts & Writing. That is +90 minutes,
// so it was a 345-minute day. Nov 1: Gigi removed the break after Maths and the
// Journal & Quiet Reading block (she does those on her own time), so it is now
// a 345-minute day again — Social Studies and The Human Body are now both
// taught every day Monday to Thursday (30 minutes each) — 5h45 of teaching,
// running 9:00 to 3:35 once the two remaining breaks are counted, four days a week.
//
// Nov 30: Gigi approved a daily Skills Block (Math Fluency / Reading & Writing
// Foundations / Missed-Questions Review — see lib/skillsBlock.js), and to make
// room for it, The Science Lab, Social Studies and The Human Body moved from
// DAILY at 30 minutes to TUESDAY & THURSDAY ONLY at 25 minutes. That freed 90
// minutes on Monday/Wednesday and 15 minutes on Tuesday/Thursday. Her own
// choice of what to do with the freed time (of three options put to her): a
// full 30-minute Skills Block on Monday/Wednesday plus the REST of that freed
// time going to Garden & Herbalism Projects and Free Reading, rather than
// ending the day early or running a 90-minute Skills Block in one sitting. A
// short 15-minute blended Skills Block on Tuesday/Thursday uses exactly what
// those two days freed. See BLOCK DAYS below — this is the first block in this
// file whose PRESENCE, not just its label, depends on which day it is, and
// `days` / `minutesByDay` on a block is how that is declared.
//
// Dec 4 2026: the Monday/Wednesday Skills Block went back to the full
// 80-minute, three-part version (Math Fluency 25 / Reading & Writing
// Foundations 25 / Missed-Questions Review 30). That uses 80 of the 90 freed
// Monday/Wednesday minutes, so Garden & Herbalism Projects and Free Reading
// were dropped from those days (decided Dec 4 2026, over the alternatives of
// a longer day or a 10-minute garden slot), and the 10 minutes left over are
// a second Stretch & Reset after an 80-minute sitting. Because that is a
// break, Monday/Wednesday now teach 335 minutes and Tuesday/Thursday 345 —
// see PROMISED_MINUTES_BY_DAY. Friday is no longer blank: it carries a short
// Skills Check-In and the Catch-Up block.
//
// The arithmetic is not negotiable and is worth stating plainly: three subjects
// at an hour each is three hours before her own course, Science, Social
// Studies, the Journal or Morning Circle get any time at all. A four-hour day
// and three hour-long core blocks cannot both be true.
//
// For comparison, her brother's day is 5h15 of instruction across 08:30–16:45.
// Hers is now slightly more teaching in a shorter elapsed day, which is why a
// third break was added rather than leaving her one gap between lunch and home.
//
// Those two numbers are kept separate on purpose, and checks/check-timetable-
// trimmed.mjs verifies the first one, for EACH day shape. The initial draft of
// this file claimed four hours and contained three hours twenty, because
// breaks had quietly been counted toward the total. An hours figure that might
// one day be copied onto a state form has to be instruction only.
//
// Four focused hours is not a shortcut. Homeschooling a nine-year-old one-to-one
// removes almost everything a classroom spends its day on — roll, transitions,
// waiting for twenty-nine other children, re-explaining to the room. Four
// focused hours at a kitchen table covers what a school day covers, and every
// state that sets an hours requirement for home instruction is comfortably met
// by it.
//
// THE ONE THING WORTH WATCHING. A nine-year-old's genuine focus runs about
// twenty to thirty minutes. A sixty-minute block is not sixty minutes of focus
// — it is two or three shorter goes with something in between, and it only
// works if whoever is sitting with her treats it that way. Khan's own units
// break naturally at about that length, so the hour holds up if it is used as
// two units and a stretch rather than one long sitting.
//
// ---- WHAT IS AND IS NOT SCHEDULED ----
//
// The five Khan subjects get real blocks. The app's own courses get real
// blocks. The participation subjects — Singing, Movement, Garden, Kitchen —
// get blocks too, because a thing with no time on the timetable does not
// happen, and those are the parts she will remember in twenty years.
//
// This is a STARTING POINT, not a rule. Every block is editable in the Grown-Up
// Corner: rename it, move it, change the length, delete it, add your own. The
// default exists so that day one does not begin with a blank page.
// ---------------------------------------------------------------------------

/**
 * A block is: { id, label, icon, start (24h "HH:MM"), minutes, kind, subject }
 *
 * `subject` is what the block OPENS — see lib/blockLinks.js. Without it a block
 * is a label on a timetable and she has to go and find the lesson herself,
 * which is six steps a nine-year-old will not take. Breaks and Singing have no
 * subject on purpose: there is nothing on a screen for them.
 *
 * kind drives nothing but colour and the Grown-Up Corner's grouping:
 *   'core'    — a Khan subject
 *   'signature' — Herbalism & Botany, or The Human Body
 *   'doing'   — participation: singing, movement, garden, kitchen
 *   'break'   — not instruction, and not counted as such
 *   'open'    — journal, reading, her own choosing
 *
 * ---- BLOCK DAYS (added Nov 30 2026) ----
 *
 * `days` — the ISO weekdays (1=Mon … 5=Fri) this block appears on.
 * Omitted means Monday to Thursday, 1-4, which is every block that existed
 * before Nov 30 and is still the default for anything new that does not set it.
 * Friday introduces nothing new (see catchUp.js), so only the two Friday
 * blocks — the Skills Check-In and Catch-Up (Dec 4 2026) — list day 5, and
 * they are Friday-only. Nothing that teaches new material claims Friday.
 *
 * `minutesByDay` — an override of `minutes` keyed by ISO weekday, for a block
 * that is the SAME block every day it runs but a different length on different
 * days (the Skills Block: 80 on Monday/Wednesday, 15 on Tuesday/Thursday). A
 * day missing from `minutesByDay` falls back to `minutes`.
 *
 * Both are read ONLY through blockVisibleOnDay / blockMinutesOnDay /
 * orderedBlocksForDay / instructionalMinutesForDay below — never compare
 * `block.days` or `block.minutesByDay` directly, since the fallback to "every
 * day" / "plain `minutes`" lives in those functions, not on the object.
 *
 * `start` stays a single fixed clock time even for a day-shaped block. That is
 * only safe because no two day-shaped blocks that SHARE a start slot are ever
 * both visible on the same day — verified by check-timetable-trimmed.mjs,
 * which checks each day shape (Mon/Wed and Tue/Thu) for gaps and overlaps
 * separately rather than assuming one chain fits every day.
 */
import { specialDayBlocks } from './winterWeek.js';

export const DEFAULT_SCHEDULE = [
  {
    id: 'blk-open',
    subject: 'notes',
    label: 'Morning Circle',
    icon: '🌅',
    start: '09:00',
    minutes: 15,
    kind: 'open',
    note: 'Read Gigi and Mom’s notes, look at the day, water something.'
  },
  {
    id: 'blk-math',
    subject: 'math',
    label: 'Mathematics',
    icon: '🔢',
    start: '09:15',
    minutes: 60,
    kind: 'core',
    note: 'Khan Academy — the unit on My Plan.'
  },
  {
    id: 'blk-reading',
    subject: 'reading',
    label: 'Reading',
    icon: '📖',
    start: '10:15',
    minutes: 60,
    // Sept 24 2026: her own Reading course now (lib/readingProgress.js), not
    // Khan, so it is her course. Dr. Marigold reads this note out loud.
    kind: 'signature',
    note: 'Today’s reading lesson, then your book.'
  },
  {
    id: 'blk-writing',
    subject: 'writing',
    label: 'Language Arts & Writing',
    icon: '✏️',
    start: '11:50',
    // Sept 24 2026, Gigi: Language Arts gets its own section, then Spelling &
    // Vocabulary, like Lamar's. The 15 minutes come out of this block, so her
    // day is the same length.
    minutes: 45,
    kind: 'core',
    note: 'Khan Academy for grammar and mechanics, and your book report step.'
  },
  {
    id: 'blk-words',
    subject: 'words',
    label: 'Spelling & Vocabulary',
    icon: '🔤',
    start: '12:35',
    // Dec 20 2026: back on Friday, where its Friday tests live. The Dec 4
    // Friday rework left it off, and no spelling or vocabulary test was taken
    // after Nov 20.
    startByDay: { 5: '11:00' },
    days: [1, 2, 3, 4, 5],
    minutes: 15,
    kind: 'signature',
    note: 'Today’s spelling and vocabulary activities.'
  },
  {
    id: 'blk-herbalism',
    subject: 'herbalism',
    label: 'Herbalism & Botany',
    icon: '🌿',
    start: '12:50',
    minutes: 45,
    kind: 'signature',
    note: 'Her signature course. Hands in the dirt where possible.'
  },
  {
    id: 'blk-lunch',
    label: 'Lunch',
    icon: '🥣',
    start: '11:15',
    minutes: 35,
    kind: 'break',
    note: 'Kitchen herbs count as school on the days she cooks.'
  },
  {
    // ADDED WITH THE HOUR-LONG CORE BLOCKS (v3.2). Three sixty-minute subjects
    // pushed everything else into the afternoon, and the old day had her going
    // from lunch to home time on one break. She is nine. A fourteen-hundred
    // start on Science after ninety minutes of solid work is a block that
    // happens on paper and not in the room.
    id: 'blk-break2',
    label: 'Stretch & Reset',
    icon: '🌤️',
    start: '13:35',
    minutes: 15,
    kind: 'break',
    note: 'Get up, go outside, look at something green.'
  },
  {
    // ---- SKILLS BLOCK (added Nov 30 2026) ----
    //
    // Gigi approved a daily Skills Block — Math Fluency, Reading & Writing
    // Foundations, Missed-Questions Review — adaptive, untimed, and NOT
    // counted toward subject grades (see lib/skillsBlock.js and
    // lib/skillsGrade.js). Math Fluency is fill-in, never multiple choice.
    //
    // It runs Monday to Thursday, but not the same length every day — the FULL
    // three-part session Monday/Wednesday (80 min since Dec 4 2026: Math
    // Fluency 25, Reading & Writing Foundations 25, Missed-Questions Review
    // 30 — it was a bite-sized 30 from Nov 30) and a SHORTER, blended session
    // Tuesday/Thursday (15 min, exactly what those two days freed when The
    // Science Lab, Social Studies and The Human Body moved to 25 minutes).
    // `minutesByDay` is how one block is two different lengths on different
    // days — see the note on BLOCK DAYS above. Friday's check-in is its own
    // block (blk-skills-checkin, below), not a third length of this one.
    id: 'blk-skills',
    subject: 'skills',
    label: 'Skills Block',
    icon: '🧩',
    start: '13:50',
    // Dec 20 2026 (owner, declutter audit): Mon/Wed back to 30 minutes. The
    // 80-minute version was ticked 11 times in three weeks and actually done 5.
    minutes: 30,
    minutesByDay: { 1: 30, 2: 15, 3: 30, 4: 15 },
    kind: 'signature',
    note: 'Practice, not graded. Math Fluency, then Reading & Writing Foundations, then a Missed-Questions round — one at a time.'
  },
  {
    // Dec 20 2026 (owner, declutter audit): the Journal comes back Mon/Wed/Fri.
    // It came off the timetable Nov 1 ("on her own time") and her last entry
    // was Oct 28. A thing with no time on the timetable does not happen.
    // Mon/Wed it takes the place of the Stretch & Reset that followed the old
    // 80-minute Skills Block; Friday it follows Spelling & Vocabulary.
    id: 'blk-journal',
    subject: 'journal',
    label: 'Journal',
    icon: '📓',
    start: '14:20',
    startByDay: { 5: '11:15' },
    minutes: 15,
    days: [1, 3, 5],
    kind: 'signature',
    note: 'Write 5 sentences. What did you notice, make or wonder about today?'
  },
  {
    // Tue/Thu only from Nov 30 2026 (was daily, 30 min) — see the Skills Block
    // note above for why. `days` makes this block disappear on Monday and
    // Wednesday rather than merely renaming or shortening it.
    id: 'blk-science',
    subject: 'science',
    // v3.42: was 'Science'. §4 of the master plan has called this block
    // "The Science Lab" since v3.24 and the link beneath it now says so too.
    // A block whose name and whose link disagree is the smaller version of the
    // fault this version exists to fix.
    label: 'The Science Lab',
    icon: '🔬',
    start: '14:05',
    minutes: 25,
    days: [2, 4],
    kind: 'core',
    // v3.5 — this block ALTERNATES BY QUARTER, declared in config/curriculumPlan.js
    // and enforced by scripts/check-curriculum-volume.mjs, which fails if the two
    // courses ever claim the same quarter or leave one empty.
    //
    //   Q1, Q2  The Science Lab (moved from Q1+Q3, Oct 27 2026, Gigi) — the Georgia standards a garden cannot reach:
    //           forces, gravity, simple machines, light, sound, stars, the moon.
    //   Q3, Q4  (Human Body has since moved to the 2:45 rotation; this time is garden/projects)
    //   (old note) The Human Body — ENRICHMENT, and labeled that way on purpose. No
    //           Georgia fourth-grade standard covers the human body; cells and
    //           inherited traits are fifth grade. It stays because it is the course
    //           she opens the app for, and it is not counted as her science.
    //
    // Alternating by quarter rather than by day keeps the three-lessons-then-a-
    // review-day week intact for both. Alternating by day would give each
    // course two lessons a week and no week at all.
    // Sept 23, 2026: this line is read to her by Dr. Marigold ("Right now it is
    // …"). It used to end "— The Human Body moved to the 2:45 rotating block at
    // v3.22", a note for grown-ups that she heard aloud. That history lives in
    // the comment above.
    note: 'The Science Lab this quarter, Tuesday and Thursday. In Q3 and Q4 this time is for the garden and your projects.'
  },
  {
    // ---- THIS BLOCK CHANGES SUBJECT BY DAY (v3.22) ----
    //
    // Gigi: "I will like social studies and the human body to be 2 days a week.
    // They can rotate ex. mon social studies, tues Human Body, etc."
    //
    //   Tue  Social Studies      Thu  Social Studies
    //
    // Nov 30 2026: this block (and Science, and the Human Body below) moved
    // from daily-at-30-minutes to Tuesday/Thursday-only at 25 minutes, to make
    // room for the new Skills Block. It used to meet Monday to Thursday; see
    // the Skills Block note above for why.
    //
    // The label and icon stored here are the TUESDAY ones and are resolved at
    // render time by src/lib/rotatingBlock.js — this is one day template reused
    // Tuesday and Thursday, so no stored string can be right on more than one
    // day. Her brother's app hit the same wall and solved it the same way.
    //
    // What it bought: Social Studies went from 96 lessons to 64, and The Human
    // Body stopped sitting idle for two quarters of every year.
    id: 'blk-social',
    subject: 'social',
    rotating: true,
    label: 'Social Studies',
    icon: '🌍',
    start: '14:30',
    minutes: 25,
    days: [2, 4],
    kind: 'core',
    // NOT Khan. Khan Academy has no elementary social studies at all — their
    // own support desk says so, and their SY26-27 content announcement covers
    // only US History and US Government & Civics, both high-school courses.
    // This block has no lesson behind it until the app grows one. The Grown-Up
    // Corner says that rather than sending a nine-year-old to a course written
    // for a seventeen-year-old.
    note: 'Social Studies, Tuesday and Thursday. The app teaches it — Khan has no elementary social studies at all.'
  },
  {
    // Tue/Thu only from Nov 30 2026 (was Mon-Thu, 30 min) — see the Skills
    // Block note above.
    id: 'blk-body',
    subject: 'body',
    label: 'The Human Body',
    icon: '🫀',
    start: '14:55',
    minutes: 25,
    days: [2, 4],
    kind: 'core',
    note: 'The Human Body, Tuesday and Thursday.'
  },
  // Garden & Herbalism Projects (blk-garden) and Free Reading (blk-freeread)
  // ran Monday/Wednesday from Nov 30 to Dec 4 2026, in the time the 80-minute
  // Skills Block now uses. Removed, not hidden — see the Dec 4 note at the top
  // of this file, and check-timetable-trimmed.mjs, which asserts they stay gone.
  {
    // ---- FRIDAY (added Dec 4 2026) ----
    //
    // Friday used to carry no blocks at all. It is testing and catch-up: a
    // short Skills Check-In first — the same three tracks as the Skills Block,
    // fewer items, saved so a grown-up can see week by week whether the
    // practice is working (components/Parent/SkillsBlockPanel.jsx) — then
    // Catch-Up for anything from the week she has not finished. Neither one
    // introduces new material, which is the rule Friday has always kept.
    //
    // The 9:00–11:15 shape is a starting default, editable in the Grown-Up
    // Corner like every other block: Catch-Up ends where lunch starts on the
    // other four days.
    id: 'blk-skills-checkin',
    subject: 'skills',
    label: 'Skills Check-In',
    icon: '🧩',
    start: '09:00',
    minutes: 20,
    days: [5],
    kind: 'signature',
    note: 'A short Friday check on Math Fluency, Reading & Writing, and review — not graded. It shows whether your practice is working.'
  },
  {
    id: 'blk-catchup',
    subject: 'catchup',
    // Dec 20 2026: renamed from "Catch-Up" — the app's own rule is that she
    // never reads "catch up" or "behind". The id stays, so nothing else moves.
    label: 'Friday Finish',
    icon: '🧺',
    start: '09:20',
    minutes: 100,
    days: [5],
    kind: 'open',
    note: 'Finish anything from this week you have not gotten to yet — lessons, the Thursday test, spelling.'
  },
  {
    id: 'blk-doing',
    label: 'Singing & Movement',
    icon: '🎵',
    start: '15:20',
    // Dec 20 2026: Mon/Wed end earlier now the Skills Block is 30 minutes.
    startByDay: { 1: '14:35', 3: '14:35' },
    minutes: 15,
    kind: 'doing',
    note: 'Singing most days, yoga most days. Not graded, not optional.'
  }
];

/**
 * THE NUMBER THE PLAN PROMISES, in one place.
 *
 * The master plan, the Grown-Up Corner's printed total and check-schedule.mjs
 * all read this. Before v3.2 the check hard-coded "about four hours" and the
 * plan said the same thing in prose — two copies of a fact that can drift, and
 * the kind of number that could end up on a state form.
 *
 * Aug 13: Gigi asked for hour-long Maths, Reading and Language Arts blocks.
 * That is +90 minutes, so 240 became 340. The honest response was to change
 * this constant and let the check hold the rest of the app to it — not to widen
 * the check until the failure went away.
 *
 * Nov 30 2026: Science/Social/Body moved to Tuesday/Thursday-only at 25
 * minutes and the Skills Block (plus, on Monday/Wednesday, Garden & Herbalism
 * Projects and Free Reading) was added to fill the freed time. Both day
 * shapes land on the SAME total by design — see the arithmetic in the Skills
 * Block comment above — so this stays ONE number for every school day rather
 * than splitting into a Monday/Wednesday figure and a Tuesday/Thursday figure.
 * check-timetable-trimmed.mjs verifies this is still true for BOTH day shapes,
 * not just assumed from the arithmetic in a comment.
 */
// v3.3 — the Herbalism block grew from 40 to 45 so it matches the §10 lesson
// specification (5 + 12 + 20 + 8). The alternative was cutting the Activity to
// 15, and the Activity is the twenty minutes she is away from the screen with
// her hands in something. That was the wrong thing to shorten to protect a
// round number. Everything after 1:55 shifted five minutes later.
//
// Dec 4 2026: the "one number for every school day" above stopped being true.
// The 80-minute Monday/Wednesday Skills Block leaves a 10-minute break before
// Singing & Movement, so Monday/Wednesday teach 335; Tuesday/Thursday still
// teach 345; Friday (Skills Check-In + Catch-Up) teaches 135. This constant
// stays the Tuesday/Thursday figure; PROMISED_MINUTES_BY_DAY is the per-day
// promise, and check-timetable-trimmed.mjs holds every weekday to it.
export const PROMISED_INSTRUCTIONAL_MINUTES = 345;
export const PROMISED_MINUTES_BY_DAY = { 1: 300, 2: 345, 3: 300, 4: 345, 5: 150 };

/** "09:15" -> 555. Minutes since midnight, for sorting and bell timing. */
export function toMinutes(hhmm) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || '').trim());
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h < 0 || h > 23 || min < 0 || min > 59) return null;
  return h * 60 + min;
}

/** 555 -> "9:15 AM". Twelve-hour, because she is nine. */
export function toClock(minutes) {
  if (minutes == null) return '';
  const h24 = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  const period = h24 < 12 ? 'AM' : 'PM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

/** Blocks in clock order, each with start/end in minutes. Never mutates input.
 *
 * This walks the blocks EXACTLY as given — it does not know about `days` or
 * `minutesByDay` at all. For "today", use orderedBlocksForDay below, which
 * resolves those first and then calls this. This one stays day-blind on
 * purpose: the Grown-Up Corner editor (SchedulePanel) still wants to see and
 * edit every block, including ones that are not visible today. */
export function orderedBlocks(blocks) {
  return (blocks || [])
    .map((b) => {
      const startMin = toMinutes(b.start);
      const mins = Math.max(1, Math.floor(Number(b.minutes) || 0));
      return { ...b, startMin, endMin: startMin == null ? null : startMin + mins, minutes: mins };
    })
    .filter((b) => b.startMin != null)
    .sort((a, b) => a.startMin - b.startMin);
}

/** Which block is running at a given wall-clock minute, or null between them. */
export function blockAt(blocks, nowMinutes) {
  return orderedBlocks(blocks).find((b) => nowMinutes >= b.startMin && nowMinutes < b.endMin) || null;
}

/** Instructional minutes — breaks excluded, because a records page that counts
 *  lunch as instruction is not a record anyone should file. */
export function instructionalMinutes(blocks) {
  return orderedBlocks(blocks)
    .filter((b) => b.kind !== 'break')
    .reduce((sum, b) => sum + b.minutes, 0);
}

/**
 * ---- DAY-SHAPED BLOCKS (added Nov 30 2026) ----
 *
 * Everything below resolves `days` and `minutesByDay` for one real calendar
 * day, so a block that is not visible today is not shown today, and a block
 * that is a different length today is that length today — WITHOUT changing
 * what is stored (the Grown-Up Corner still edits one array, the same array
 * for every day, exactly as it always has).
 */

/** ISO weekday for a Date, 1 = Monday … 7 = Sunday. Local calendar day, not
 *  UTC, same rule as lib/rotatingBlock.js's isoWeekday — duplicated here
 *  (three lines) rather than imported, so config/schedule.js never depends on
 *  lib/, which only ever imports config/ today. */
export function isoWeekdayOf(date) {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return null;
  const js = d.getDay(); // 0 = Sunday
  return js === 0 ? 7 : js;
}

/** The ISO weekdays a block appears on. Omitted `days` means every weekday —
 *  every block that existed before Nov 30 2026, and anything new that does not
 *  set it, is unaffected by this. */
export function blockDays(block) {
  return Array.isArray(block?.days) && block.days.length ? block.days : [1, 2, 3, 4];
}

/** Is this block visible on this ISO weekday? A block with no `days` runs
 *  Monday to Thursday and is false on Friday/weekend. Only a block that lists
 *  5 in its `days` (the two Friday blocks, Dec 4 2026) appears on Friday;
 *  nothing is ever visible on a weekend. */
export function blockVisibleOnDay(block, dow) {
  return blockDays(block).includes(dow);
}

/** This block's length on this ISO weekday — `minutesByDay[dow]` if the block
 *  has one, otherwise plain `minutes`. */
export function blockMinutesOnDay(block, dow) {
  if (block?.minutesByDay && Object.prototype.hasOwnProperty.call(block.minutesByDay, dow)) {
    return Math.max(1, Math.floor(Number(block.minutesByDay[dow]) || 0));
  }
  return Math.max(1, Math.floor(Number(block?.minutes) || 0));
}

/** orderedBlocks, but for ONE real day: blocks not visible that day are
 *  dropped, and a day-shaped block's length for that day replaces `minutes`
 *  before start/end are computed. This is what every screen that shows "her
 *  day" (Today, Morning Circle, the Home summary card, the bell) should call —
 *  never orderedBlocks(blocks) directly, or Science/Social/Body/Skills Block
 *  show up every day at the wrong length. */
export function orderedBlocksForDay(blocks, date = new Date()) {
  const dow = isoWeekdayOf(date);
  // Dec 20 2026: a special day (config/winterWeek.js) replaces the timetable
  // for that one date. Her saved timetable is untouched.
  const special = specialDayBlocks(date);
  if (special) return orderedBlocks(special.map((b) => ({ ...b })));
  const visible = (blocks || [])
    .filter((b) => blockVisibleOnDay(b, dow))
    // `startByDay` (Dec 20 2026): one block, a different start on some days —
    // the same idea as `minutesByDay`.
    .map((b) => ({ ...b, start: b.startByDay?.[dow] || b.start, minutes: blockMinutesOnDay(b, dow) }));
  return orderedBlocks(visible);
}

/** instructionalMinutes, but for ONE real day — see orderedBlocksForDay. */
export function instructionalMinutesForDay(blocks, date = new Date()) {
  return orderedBlocksForDay(blocks, date)
    .filter((b) => b.kind !== 'break')
    .reduce((sum, b) => sum + b.minutes, 0);
}

export const KIND_STYLES = {
  core: { chip: 'bg-lavender-300/40 text-lavender-700', dot: '#8E6FC6', label: 'Khan' },
  signature: { chip: 'bg-sage-300/40 text-sage-700', dot: '#4F7A4B', label: 'Her course' },
  doing: { chip: 'bg-blush-300/40 text-blush-700', dot: '#E88AA0', label: 'Doing' },
  break: { chip: 'bg-cream-200 text-ink-500', dot: '#CFC8C0', label: 'Break' },
  open: { chip: 'bg-gold-300/40 text-gold-700', dot: '#D9A82F', label: 'Open' }
};
