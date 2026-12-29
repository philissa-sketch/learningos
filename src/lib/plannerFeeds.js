// ---------------------------------------------------------------------------
// THE WORK THAT HAD NO DATE ON IT.
//
// ---- WHY THIS EXISTS (Aug 14, 2026) ----
//
// The parent: "there are writing journals with projects that I do not see the
// due dates for. If they aren't assigned, please assign them." And separately:
// "Add the garden to his planner."
//
// She was right on both, and the two turned out to be the same fault.
//
// **Forty-six pieces of real work carried no date.** Thirty of them — every
// writing prompt, the three aerospace builds, the thirteen science experiments
// — were scheduled only by SCHOOL WEEK NUMBER in weeklyWritingSchedule. The
// planner's own source file already named the consequence:
//
//     "the plan is keyed off the SCHOOL WEEK NUMBER and carries no due date,
//      so it is invisible to buildCalendarItems, which only knows about dated
//      assignments."
//
// The other sixteen — four Tinkercad projects, six robotics projects, and all
// six garden projects — were not scheduled anywhere at all. Three separate
// screens import gardenProjects and search for them by id, and none of those
// searches can ever match, because no gd7-* id appears in the schedule.
//
// So the garden had 42 dated Fridays, five builds with a start brief and a
// finish brief each, and three planting windows the app itself calls "the one
// deadline in this whole app that does not move" — and not one of them reached
// a planner, a calendar, or his board.
//
// ---- WHAT THIS FILE DOES, AND WHAT IT DELIBERATELY DOES NOT ----
//
// It DERIVES calendar items from schedules that already exist. It does not add
// a dueDate field to writingPrompts, gardenProjects or the experiment arrays,
// and that is the important decision: those arrays describe WHAT the work is.
// The week it falls in is a scheduling fact, and it already lives in
// weeklyWritingSchedule and gardenCalendar. Copying a date into the content
// file would create a second place to change it, and this codebase has been
// bitten four separate times by one fact living in two places.
//
// ---- THE DATE RULE ----
//
// Parent's decision, Aug 14 2026: **a week-numbered item is due on the FRIDAY
// of that week.** It matches how the daily writing drills already run — Monday
// to Thursday drills, Friday the real piece — and it lands the deadline on the
// flex day that exists to absorb what is behind.
// ---------------------------------------------------------------------------
import { toDateStr, addDays, todayDateStr, parseDateStr } from './scheduler.js';
import { academyContent } from '../content/academyContent.js';
import { isHoliday as slotIsHoliday, isSchoolDay as slotIsSchoolDay } from '../content/slots/timetable.js';
import { getSchoolWeekNumber as slotGetSchoolWeekNumber } from '../content/slots/writing.js';
import { optionalContent } from '../content/slots/optional.js';
import { QUARTER_SPANS } from './yearPlan.js';
import { findProjectById } from '../content/slots/projects.js';
import { openWorkOnly } from './openWork.js';

const { gardenBriefs = [], gardenBuildTrack = [], gardenCalendar = [] } = optionalContent(academyContent(), 'electives');
// Read at call time from the school that is open now — see
// src/content/slots/timetable.js (Sept 22, 2026).
const isHoliday = (...args) => slotIsHoliday(academyContent(), ...args);
const isSchoolDay = (...args) => slotIsSchoolDay(academyContent(), ...args);
const { SCHOOL_YEAR_START, weeklyWritingSchedule = {}, writingPrompts = [] } = academyContent().writing;
// Read at call time from the school that is open now — see
// src/content/slots/writing.js (Sept 21, 2026).
const getSchoolWeekNumber = (...args) => slotGetSchoolWeekNumber(academyContent(), ...args);

/**
 * The scheduled item with this id — a writing prompt, or a project from any
 * pool this school declares.
 *
 * Was a hand-written list of six pools, five of them named subjects the
 * platform had chosen in advance. The project half comes from the slot now, so
 * a school that takes up an elective nobody anticipated is searched without a
 * line being added here. The writing prompts stay named because they are one
 * pool, from one slot, and there is nothing to generalise.
 */
function findItemById(id) {
  return (writingPrompts || []).find((p) => p.id === id)
    || findProjectById(academyContent(), id)
    || null;
}

/**
 * The day a given school week's work is due.
 *
 * Week 1 begins on SCHOOL_YEAR_START (a Monday), so the Friday of week N is
 * four days into that week. Computed through addDays/toDateStr rather than
 * date arithmetic on a timestamp, because everything in this app is a LOCAL
 * date and toISOString() has broken this codebase before.
 *
 * ---- THE HOLIDAY WALK-BACK (Aug 16, 2026) ----
 *
 * This returned the raw Friday when it shipped on Aug 14, and two of the
 * forty-two land on days the school calendar already calls closed:
 *
 *     week 21  ->  Fri Dec 25 2026   Christmas Day
 *     week 22  ->  Fri Jan  1 2027   New Year's Day
 *
 * Which meant a science experiment and a writing piece were both dated to
 * Christmas Day, in a planner whose entire purpose is telling a twelve-year-old
 * what is due. Nothing crashed and nothing looked broken -- the date was simply
 * a day nobody was going to work.
 *
 * ---- WHY THAT WALK-BACK WAS NOT ENOUGH (Sept 15, 2026) ----
 *
 * A school answers TWO questions about its calendar, and they are not the same
 * question. Reading one as the other is what left four deadlines standing.
 *
 *   IS SCHOOL OPEN?      the timetable slot -- isHoliday, isSchoolDay
 *   MAY WORK BE DUE?     the academic centre slot -- EXCLUDED_RANGES
 *
 * READ THIS BEFORE "FIXING" isHoliday. It is not missing the school breaks. It
 * is single days BY THE PARENT'S DECISION, stated Aug 9 2026 and recorded in
 * the timetable slot: *"we will take the actual holiday off for rest but not
 * the weeks."* For this family Thanksgiving week and the fortnight around
 * Christmas ARE school. Widening isHoliday to swallow the ranges would cancel
 * school on days she deliberately kept, and would quietly take eleven weekdays
 * back out of the year that yearPlan.js re-span to recover.
 *
 * What the ranges mean is narrower and separate: school runs, but nothing NEW
 * falls due -- a rest week, or the closing-out week at the end of the year. So
 * a deadline must clear BOTH, and the two lists stay two lists.
 *
 * ---- WHERE A DEADLINE GOES WHEN ITS WHOLE WEEK IS CLOSED TO DEADLINES ----
 *
 * Four weeks have no day that clears both: 17, 21, 22 and 43. Returning null
 * for them, which is what this did, drops seven real pieces of work out of the
 * planner -- a research paper and an engineering notebook among them. A
 * deadline nobody can see is worse than a deadline on a bad day.
 *
 * Parent's decision, Sept 15 2026: **the work is due the week school comes
 * back.** So the search is: back within the week first, because a nearer
 * deadline is never a surprise; then FORWARD to the first day that is open and
 * allows a deadline. Moving work later is a real decision about his workload,
 * and it is made here only when the alternative is the work vanishing.
 *
 * The exception is the end of the year, where there is no "comes back": the
 * closing-out window runs past the last day of school, so forward finds
 * nothing and the deadline goes to the last open day BEFORE it instead.
 *
 * Summer is deliberately not counted as somewhere the year can continue into.
 * yearPlan.js: *"Summer sits outside both on purpose -- it is a lighter
 * continuation, not a third semester."* A notebook due in May must not be
 * pushed into June.
 */

/** Days either side the search may reach. Bounded so a bad range cannot run away. */
const FORWARD_LIMIT_DAYS = 28;
const BACK_LIMIT_DAYS = 14;

/**
 * Why a deadline may not land on this date: 'closed', 'window', or null.
 *
 * The academic centre slot is read HERE rather than at module scope. The reads
 * at the top of this file are the older pattern and are evaluated once, before
 * a school can be switched; nothing new should join them.
 */
export function deadlineBlockedOn(dateStr) {
  if (isHoliday(dateStr)) return 'closed';
  const { EXCLUDED_RANGES = [] } = academyContent().academicCenter || {};
  const hit = (EXCLUDED_RANGES || []).find(([from, to]) => dateStr >= from && dateStr <= to);
  return hit ? 'window' : null;
}

/** The last day of school, ignoring Summer. Null if this school has no spans. */
function lastDayOfSchoolYear() {
  const ends = QUARTER_SPANS.filter((q) => q.id !== 'Summer').map((q) => q.end).filter(Boolean).sort();
  return ends.length ? ends[ends.length - 1] : null;
}

export function fridayOfSchoolWeek(week) {
  if (!Number.isFinite(week) || week < 1) return null;
  const monday = addDays(SCHOOL_YEAR_START, (week - 1) * 7);

  // 1. The latest day inside the week itself. Friday if it is free, else back.
  for (let back = 4; back >= 0; back -= 1) {
    const d = toDateStr(addDays(monday, back));
    if (!deadlineBlockedOn(d)) return d;
  }

  // 2. Nothing in the week is free. Forward to the day school comes back.
  const yearEnd = lastDayOfSchoolYear();
  for (let ahead = 5; ahead <= FORWARD_LIMIT_DAYS; ahead += 1) {
    const d = toDateStr(addDays(monday, ahead));
    if (yearEnd && d > yearEnd) break;
    if (isSchoolDay(d) && !deadlineBlockedOn(d)) return d;
  }

  // 3. The year ends inside the window. Back to the last open day before it.
  for (let back = 1; back <= BACK_LIMIT_DAYS; back += 1) {
    const d = toDateStr(addDays(monday, -back));
    if (isSchoolDay(d) && !deadlineBlockedOn(d)) return d;
  }

  return null;
}

/**
 * Every week-numbered writing prompt and hands-on project, as a dated calendar
 * item.
 *
 * ---- WHEN A WEEK'S PROMPT COUNTS AS DONE (rewritten Oct 27, 2026) ----
 *
 * It used to require a writingEntry IN THAT WEEK — never "ever", because the
 * pool repeats and an ever-check once made the home screen report five weeks
 * of writing as already finished. The repeat problem was real. The fix was
 * too narrow, and the parent found what it cost:
 *
 *   w7-paragraph was scheduled week 1 (Aug 3-9) and written Oct 13.
 *   w7-persuasive-writing was scheduled week 9 (Sep 28-Oct 4), written Oct 13.
 *
 * Both were DONE, and both sat in Past Due for ever, while the very same
 * entries queued for grading two panels away. Work finished late never
 * cleared anything.
 *
 * The window is now the right one: from this week's Monday up to the day
 * before this prompt comes round AGAIN. A late finish closes the week it
 * belonged to, and cannot reach forward and close a future one. A prompt
 * scheduled five times still needs five pieces of writing.
 *
 * `doneLate` says it was finished after its Friday, and `completedOn` when.
 * The row clears, and the record still says it was late — the parent's rule:
 * clear it like regular work, but keep that it was late.
 */
export function writingScheduleCalendarItems({ writingEntries = [] } = {}) {
  const items = [];
  // Every week each prompt is scheduled in, ascending — so a week knows when
  // its own prompt comes round next, which is where its window closes.
  const weeksByPrompt = new Map();
  for (const [weekStr, ids] of Object.entries(weeklyWritingSchedule || {})) {
    for (const id of ids) {
      const list = weeksByPrompt.get(id);
      if (list) list.push(Number(weekStr));
      else weeksByPrompt.set(id, [Number(weekStr)]);
    }
  }
  for (const list of weeksByPrompt.values()) list.sort((a, b) => a - b);

  for (const [weekStr, ids] of Object.entries(weeklyWritingSchedule || {})) {
    const week = Number(weekStr);
    const dueDate = fridayOfSchoolWeek(week);
    if (!dueDate) continue;
    const weekStart = toDateStr(addDays(SCHOOL_YEAR_START, (week - 1) * 7));
    const weekEnd = toDateStr(addDays(SCHOOL_YEAR_START, week * 7 - 1));

    for (const id of ids) {
      const item = findItemById(id);
      if (!item) continue;
      // Closes the day before this prompt is next scheduled; open to the end
      // of the year when it never is.
      const nextWeek = (weeksByPrompt.get(id) || []).find((w) => w > week);
      const windowEnd = nextWeek
        ? toDateStr(addDays(SCHOOL_YEAR_START, (nextWeek - 1) * 7 - 1))
        : null;
      const entry = writingEntries.find((e) => {
        if (e.promptId !== id || !e.completedAt) return false;
        const d = toDateStr(new Date(e.completedAt));
        return d >= weekStart && (!windowEnd || d <= windowEnd);
      });
      const completedOn = entry ? toDateStr(new Date(entry.completedAt)) : null;
      const done = Boolean(entry);
      items.push({
        key: `writing::${id}::w${week}`,
        title: item.title,
        subject: item.subject || 'reading',
        typeLabel: item.category === 'experiment' ? 'Hands-on project' : 'Writing Journal',
        dueDate,
        done,
        doneLate: done && completedOn > weekEnd,
        completedOn,
        source: 'writing-schedule',
        // The prompt this row IS, so a row can open it. See lib/itemTarget.js.
        promptId: id,
        schoolWeek: week
      });
    }
  }
  return items;
}

/**
 * The garden, on real dates at last. Three feeds, because the garden genuinely
 * has three different kinds of deadline and flattening them would lose the one
 * that matters most.
 *
 *   1. THE FRIDAY BRIEF — 42 dated Fridays already in gardenCalendar. Weekly,
 *      after school, exactly where the timetable already puts it.
 *   2. THE FIVE BUILDS — each already has an opening brief and a closing brief
 *      in the data. Those two dates are a start date and a due date; nothing
 *      had ever read them as such.
 *   3. THE PLANTING WINDOWS — the hard ones. Nova's own copy on the Season tab
 *      says: "This is the one deadline in this whole app that does not move.
 *      Miss a window and you wait a year." It was rendered as a paragraph with
 *      no date attached and no warning.
 */
export function gardenCalendarItems({ gardenLog = [], writingEntries = [], year = 2026 } = {}) {
  const items = [];

  // --- 1. the weekly Friday brief ---
  for (const day of gardenCalendar || []) {
    if (!day?.date || day.closed) continue;
    const brief = (gardenBriefs || []).find((b) => b.id === day.briefId) || null;
    items.push({
      key: `garden-brief::${day.date}`,
      title: brief ? `Garden — ${brief.title}` : 'Garden — Friday session',
      subject: 'gardening',
      typeLabel: 'Garden (after school)',
      dueDate: day.date,
      schoolWeek: getSchoolWeekNumber(parseDateStr(day.date)),
      done: (gardenLog || []).some((r) => r.date === day.date),
      // A garden Friday cannot be made up — see getOverdueCalendarItems. The
      // session is credited if he logged that day and simply passes if he did
      // not; either way it never becomes a task waiting to be cleared.
      immovable: true,
      // The screen a row opens. Named HERE, in the school's own feed, so the
      // shared target rules (lib/itemTarget.js) never have to know its name.
      openView: 'garden',
      source: 'garden'
    });
  }

  // --- 2. the five builds: opened by one brief, closed by another ---
  for (const build of gardenBuildTrack || []) {
    const opens = (gardenBriefs || []).find((b) => b.opensProjectId === build.projectId);
    const closes = (gardenBriefs || []).find((b) => b.closesProjectId === build.projectId);
    if (!closes?.date) continue;
    const buildWriteUp = (writingEntries || []).find(
      (e) => e.promptId === build.projectId && e.completedAt
    );
    items.push({
      key: `garden-build::${build.projectId}`,
      title: `Build ${build.number} — ${build.title}`,
      subject: 'gardening',
      typeLabel: 'Garden build',
      dueDate: closes.date,
      startBy: opens?.date || null,
      // Derived, not stored — the journal prints "week N" for every item and a
      // dash beside a garden build looked like missing data rather than a
      // different kind of scheduling.
      schoolWeek: getSchoolWeekNumber(parseDateStr(closes.date)),
      // WAS HARDCODED false UNTIL OCT 27, 2026, with a comment saying the
      // write-up happens through the Writing Journal — and then never asking
      // the Writing Journal. So a finished build stayed past due for ever.
      // The parent: "The Sun Survey was already completed." It was: his
      // journal holds an entry for gd7-project-sun-survey. The write-up IS
      // the completion, and now it is read as one.
      done: Boolean(buildWriteUp),
      doneLate: Boolean(buildWriteUp) && toDateStr(new Date(buildWriteUp.completedAt)) > closes.date,
      completedOn: buildWriteUp ? toDateStr(new Date(buildWriteUp.completedAt)) : null,
      // The write-up IS a Journal project with this id; carried so the row can
      // open the place he types it. See lib/itemTarget.js.
      promptId: build.projectId,
      openView: 'garden',
      source: 'garden'
    });
  }

  /**
   * --- 3. the planting windows ---
   *
   * Hardcoded in SeasonCalendarView as three text rows with no year on them.
   * They are given the school year here rather than being read from that
   * component, because a display component is the wrong owner for a deadline —
   * but the strings are kept identical so the two cannot describe different
   * crops.
   */
  const PLANTING_WINDOWS = [
    { date: `${year}-08-15`, crops: 'Beets, broccoli, cabbage, carrots, collards, kale, leeks, mustard, spinach, Swiss chard' },
    { date: `${year}-08-30`, crops: 'Brussels sprouts, Chinese cabbage, cauliflower, garlic, onions' },
    { date: `${year}-10-15`, crops: 'Leaf lettuces, radishes (window opened Sep 15)' }
  ];
  for (const w of PLANTING_WINDOWS) {
    items.push({
      key: `garden-planting::${w.date}`,
      title: `Planting window closes — ${w.crops}`,
      subject: 'gardening',
      typeLabel: 'Planting deadline',
      dueDate: w.date,
      // Counted done if anything was planted inside the fortnight before it.
      done: (gardenLog || []).some(
        (r) => r.kind === 'planting' && r.date && r.date <= w.date && r.date >= toDateStr(addDays(new Date(`${w.date}T12:00:00`), -14))
      ),
      source: 'garden',
      openView: 'garden',
      immovable: true
    });
  }

  return items;
}

/**
 * WHEN IS THIS ONE DUE — for any journal item, from either feed.
 *
 * ---- WHY (Aug 17, 2026) ----
 *
 * The parent, looking at the Writing Journal: "Why doesn't it show where all
 * the journals are linked to and when they are due?"
 *
 * Because that screen groups by CATEGORY and prints difficulty and minutes. The
 * dates have existed since Aug 14 — 93 dated writing items and 5 dated garden
 * builds — and the journal read neither. **The fourth time in this project that
 * the data was right and the screen was not asking.**
 *
 * Two feeds have to be consulted, which is why this helper exists rather than
 * the component doing it inline: week-numbered work is dated by
 * writingScheduleCalendarItems, and the six garden builds are dated by
 * gardenCalendarItems from their own opening and closing briefs. A component
 * that knew about only one would show six items as unscheduled, and be wrong.
 *
 * Returns the NEXT occurrence on or after today, how many times it is scheduled
 * across the year, and how many have been missed — because a prompt like
 * Mission Report comes round seven times, and "due Aug 14" is the wrong answer
 * in December.
 */
export function scheduleForItem(itemId, { writingEntries = [], gardenLog = [], today = todayDateStr(), year = 2026, openOnly = false } = {}) {
  const writing = writingScheduleCalendarItems({ writingEntries })
    .filter((i) => i.key.startsWith('writing::' + itemId + '::'));
  const builds = gardenCalendarItems({ gardenLog, year })
    .filter((i) => i.key === 'garden-build::' + itemId);
  const scheduled = [...writing, ...builds].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  if (scheduled.length === 0) return null;
  // `openOnly` leaves out turns in a quarter that has not opened. An item with
  // no other turn says so, and the learner's list drops its card.
  const all = openOnly ? openWorkOnly(scheduled, parseDateStr(today)) : scheduled;
  if (all.length === 0) return { laterOnly: true };

  const next = all.find((i) => i.dueDate >= today && !i.done) || null;
  const missed = all.filter((i) => i.dueDate < today && !i.done);
  const shown = next || all[all.length - 1];

  return {
    times: all.length,
    all,
    next,
    missed: missed.length,
    doneCount: all.filter((i) => i.done).length,
    /** What a card should print: what is coming, or the last one if all are past. */
    show: shown,
    startBy: shown.startBy || null
  };
}

/** Everything this module produces, in one call. */
export function derivedPlannerItems(sources = {}) {
  return applyCalendarAdjustments([...writingScheduleCalendarItems(sources), ...gardenCalendarItems(sources)]);
}

/**
 * A SCHOOL'S OWN CALENDAR DECISIONS, for rows with no record to edit.
 * (Dec 20, 2026.)
 *
 * Week-numbered Journal items and garden builds are derived, not stored, so a
 * parent who decides "this one is due on make-up week" or "this one is not
 * owed any more" had nowhere to say so. A school's CALENDAR_ADJUSTMENTS
 * (migrations slot) does:
 *
 *   moveTo   { key: 'YYYY-MM-DD' } — the row shows on that date instead.
 *   setAside [key, ...]           — the row is kept, marked `setAside`, and
 *                                   never counts as past due. Finishing it
 *                                   still marks it done.
 */
export function applyCalendarAdjustments(items, adjustments) {
  const adj = adjustments || optionalContent(academyContent(), 'migrations').CALENDAR_ADJUSTMENTS || {};
  const moveTo = adj.moveTo && typeof adj.moveTo === 'object' ? adj.moveTo : {};
  const setAside = new Set(Array.isArray(adj.setAside) ? adj.setAside : []);
  if (!Object.keys(moveTo).length && !setAside.size) return items;
  return items.map((i) => {
    let next = i;
    const to = moveTo[i.key];
    if (to && !i.done) next = { ...next, dueDate: to, movedFrom: i.dueDate };
    if (setAside.has(i.key) && !i.done) next = { ...next, setAside: true };
    return next;
  });
}

/**
 * The garden work for one specific day, for the Mission Control board.
 *
 * ---- MON-THU, ADDED NOV 2 2026 ----
 *
 * The parent: "He doesn't go to the garden like he should." Friday already
 * had a real session (below) — a dated brief from gardenCalendar, sometimes
 * a build, sometimes a harvest or a planting window. Mon-Thu had NOTHING,
 * because gardenCalendar only has Friday dates in it, and that is by design:
 * the 25 briefs average 102 minutes and most of them want a real block, not
 * four more days a week of lesson content nobody asked for.
 *
 * So Mon-Thu gets the smallest honest thing instead of a bigger fake one: a
 * plain "go look" habit, no brief, no `whyToday`, done the moment ANY
 * garden-log entry lands that day — watering, an observation, a measurement,
 * whatever he actually did out there. It is a nudge, not an assignment, and
 * it is written to read that way (no estMinutes beyond the quick number
 * below, no due date, nothing that can go "missed").
 */
export function gardenForDate(dateStr = todayDateStr(), { gardenLog = [] } = {}) {
  const day = (gardenCalendar || []).find((d) => d.date === dateStr);
  if (day && !day.closed) {
    const brief = (gardenBriefs || []).find((b) => b.id === day.briefId) || null;
    return {
      date: day.date,
      briefId: day.briefId,
      title: brief?.title || 'Garden session',
      estMinutes: brief?.estMinutes ?? null,
      whyToday: brief?.whyToday || day.suggestion || null,
      done: (gardenLog || []).some((r) => r.date === dateStr)
    };
  }
  if (day && day.closed) return null;

  // No Friday calendar entry for this date at all — check whether it is a
  // Mon-Thu light-check day. `getDay()` on a parsed local date: 1=Mon..4=Thu.
  const weekday = parseDateStr(dateStr)?.getDay();
  if (weekday === null || weekday === undefined || weekday < 1 || weekday > 4) return null;
  // A school may pause the Mon-Thu check for a season (Dec 20, 2026: winter,
  // nothing logged since Oct 23). migrations.GARDEN_CHECK_PAUSE = [from, until),
  // the same window its timetable block is paused for.
  const checkPause = optionalContent(academyContent(), 'migrations').GARDEN_CHECK_PAUSE;
  if (Array.isArray(checkPause) && dateStr >= checkPause[0] && dateStr < checkPause[1]) return null;

  return {
    date: dateStr,
    briefId: null,
    title: 'Garden Check — water & look',
    estMinutes: 15,
    whyToday: null,
    done: (gardenLog || []).some((r) => r.date === dateStr)
  };
}

export { getSchoolWeekNumber, findItemById as findScheduledItem };

/**
 * A SCHOOL CAN PAUSE ITS PLANNER ON THE LEARNER'S SCREENS. (Dec 21, 2026.)
 *
 * migrations.PLANNER_PAUSE = [from, until). Inside it, rows that came from
 * the parent's Planner tab (source 'planner') are left off the learner's
 * Today page and Morning Meeting. Every other row stays, and the parent's
 * own Planner tab is never filtered.
 */
export function plannerPausedOn(dateStr) {
  const p = optionalContent(academyContent(), 'migrations').PLANNER_PAUSE;
  return Array.isArray(p) && Boolean(dateStr) && dateStr >= p[0] && dateStr < p[1];
}

export function withoutPausedPlanner(items, dateStr) {
  if (!plannerPausedOn(dateStr)) return items;
  return (items || []).filter((i) => i?.source !== 'planner');
}
