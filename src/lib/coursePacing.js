// ---------------------------------------------------------------------------
// THE SUBJECTS THE ACADEMY ACTUALLY TEACHES, AND WHETHER THEY FIT THE YEAR.
//
// ---- WHY THIS EXISTS (Nov 30, 2026) ----
//
// The parent, looking at the exam board: "So he hasn't been completing
// Technology?" He had. Seven lessons, every one mastered at 90-100%. He was
// also seven of forty, in a subject with its own block five days a week.
//
// Nothing had told her, and the reason is in one line of PacingSection.jsx:
//
//     const quarters = yearPacing(khanAcademyAssignments || []);
//
// The pacing panel counts KHAN ROWS. Technology has six of those, two done,
// none left before Summer — so the panel reported Technology as the healthiest
// subject on the board while its real course sat at seven of forty. Aerospace,
// Social Studies and Robotics were invisible to it in the same way. Those four
// are exactly the subjects that own a real block every school day; they are
// the curriculum this app was built to teach, and pacing could not see any of
// them.
//
// This file is the second track, beside the Khan one, not instead of it. The
// Khan model in lib/pacing.js is about DAYS OWNED versus DAYS NEEDED inside a
// quarter, and is shaped around Khan units; a lesson course is a simpler
// thing — a pile of lessons and the weeks left to do them in.
//
// ---- THE PARENT'S CONSTRAINT, WHICH SHAPES EVERY VERDICT BELOW ----
//
// "I don't want there to be an overwhelming amount of work for him."
//
// So this deliberately does NOT answer "how hard must he push". A per-subject
// rate read alone is misleading — 1.3 lessons a week sounds like nothing until
// four subjects each want it on top of the Khan core. Two things follow:
//
//   * `combinedPerWeek` is reported, because the total is what becomes
//     overwhelming, and no single row can show it.
//   * a row that does not fit names the VALVE — Summer, or trimming the list —
//     rather than a rate he has to hit. A subject that needs more than its own
//     blocks can hold is a planning problem, not a child who is behind.
// ---------------------------------------------------------------------------

/** Lessons, excluding quarterly exams — an exam is not a lesson to pace. */
const isExam = (lesson) => /^exam-/.test(lesson?.id || '');
const isSummer = (lesson) => /Summer/i.test(lesson?.quarter || '');

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Weeks between two dates, never negative and never zero — a rate with a zero
 * denominator is an Infinity on her screen.
 */
function weeksBetween(from, to) {
  const ms = new Date(to).getTime() - new Date(from).getTime();
  return Math.max(ms / WEEK_MS, 0.1);
}

/**
 * The rate he has ACTUALLY sustained in a subject: mastered lessons across the
 * span from his first to his most recent one.
 *
 * Deliberately the whole span, gaps included. Technology's seven lessons run
 * Aug 7 to Nov 23 with nothing at all through October, and a rate that quietly
 * dropped the empty weeks would read 3/wk and promise something the year has
 * never once seen.
 */
export function demonstratedRate(dates) {
  const clean = dates.filter(Boolean).sort();
  if (clean.length < 2) return null;
  const span = weeksBetween(clean[0], clean[clean.length - 1]);
  return clean.length / span;
}

/**
 * One subject's course, measured.
 *
 * `blocksPerWeek` is what the timetable gives the subject — the ceiling on
 * what could be done without taking time from something else. Crossing it is
 * the difference between "this needs a change of pace" and "this cannot fit,
 * whatever he does".
 */
export function subjectCourse({ subject, lessons, lessonProgress = {}, today, lastDay, blocksPerWeek = 5, target = null, summerCatchUp = null }) {
  const own = lessons.filter((l) => l.subject === subject && !isExam(l));
  const preSummer = own.filter((l) => !isSummer(l));
  const summer = own.filter(isSummer);
  const mastered = own.filter((l) => lessonProgress[l.id]?.mastered);
  const started = own.filter((l) => lessonProgress[l.id]);
  const remaining = preSummer.filter((l) => !lessonProgress[l.id]?.mastered).length;

  const weeksLeft = weeksBetween(today, lastDay);
  const required = remaining / weeksLeft;
  const demonstrated = demonstratedRate(mastered.map((l) => lessonProgress[l.id]?.lastCompletedDate));

  /**
   * A TARGET BEATS A HABIT. (Nov 30, 2026.)
   *
   * This used to judge a course against the rate he had happened to keep in
   * it, which flatters exactly the courses that have been starved: measure a
   * course against its own starvation and it always looks fine. Where the
   * school sets a target for a course, that is what the row is judged on.
   * Where it sets none, the old reading stands.
   *
   * `demonstrated` is still carried either way - the target says what the
   * plan asks, and his own pace says whether the plan is honest.
   */
  let state;
  if (remaining === 0) state = 'done';
  else if (required > blocksPerWeek) state = 'overflow';
  else if (target !== null) {
    /**
     * "FITS" MUST NOT MEAN "FINE". (Nov 30, 2026.)
     *
     * The first cut of this returned 'fits' whenever the remaining rows fit
     * inside the target - and every daily course came back green while he
     * was running at a third of the rate they were set to. That is the same
     * blindness this file was written to end: a panel that reported health
     * while Technology sat at seven of forty.
     *
     * So the plan fitting and him keeping to it are two answers, not one.
     * 'behind' means the year still works IF the target is met, and he is
     * not meeting it yet - which is a scheduling conversation, not a verdict
     * on him.
     */
    if (required > target) state = 'stretch';
    else if (demonstrated !== null && demonstrated < target) state = 'behind';
    else state = 'fits';
  }
  else if (demonstrated === null) state = 'unstarted';
  else if (required <= demonstrated) state = 'fits';
  else state = 'stretch';

  /**
   * SUMMER CATCH-UP. (Dec 20, 2026.) A school can let a subject spill into
   * its summer session. What will not fit before the last day at the
   * course's own pace goes there, if the summer has room for it after its
   * own lessons; then the row reads 'summer' instead of a plan that fails.
   */
  let toSummer = 0;
  let summerRoom = 0;
  const sc = summerCatchUp;
  if (sc && Array.isArray(sc.subjects) && sc.subjects.includes(subject) && sc.start && sc.end) {
    summerRoom = Math.max(0, Math.floor(weeksBetween(sc.start, sc.end) * (sc.perWeek || 0)) - summer.length);
    const pace = target !== null ? target : blocksPerWeek;
    toSummer = Math.max(0, Math.ceil(remaining - pace * weeksLeft));
    if ((state === 'stretch' || state === 'overflow') && toSummer > 0 && toSummer <= summerRoom) state = 'summer';
  }

  return {
    subject,
    total: own.length,
    done: mastered.length,
    started: started.length,
    remaining,
    summerRows: summer.length,
    toSummer,
    summerRoom,
    weeksLeft,
    required,
    demonstrated,
    target,
    blocksPerWeek,
    state
  };
}

/**
 * Every subject that owns a daily block, plus the combined weekly load.
 *
 * A subject with lessons is ALWAYS returned, even at zero remaining — the bug
 * this file exists for was a subject being absent from pacing entirely, and a
 * row that says "done" is how absence stays visible.
 */
export function coursePacing({ lessons = [], lessonProgress = {}, subjects = [], today, lastDay, blocksPerWeek = 5, targets = {}, summerCatchUp = null }) {
  const rows = subjects
    .filter((subject) => lessons.some((l) => l.subject === subject && !isExam(l)))
    .map((subject) =>
      subjectCourse({
        subject, lessons, lessonProgress, today, lastDay, blocksPerWeek, summerCatchUp,
        target: Number.isFinite(targets[subject]) ? targets[subject] : null
      })
    );

  return {
    rows,
    combinedPerWeek: rows.reduce((n, r) => n + r.required, 0),
    combinedTarget: rows.reduce((n, r) => n + (r.target ?? 0), 0),
    weeksLeft: rows[0]?.weeksLeft ?? weeksBetween(today, lastDay)
  };
}

/**
 * The sentence beside the number, written for her, in the house style: never a
 * demand on him, always the state of the plan.
 */
export function courseNote(row, label) {
  const per = (n) => `${n.toFixed(1)}/wk`;
  const name = label || row.subject;
  switch (row.state) {
    case 'done':
      return `All ${row.total} done. Nothing left before Summer.`;
    case 'overflow':
      return `${row.remaining} left needs ${per(row.required)}, more than the ${row.blocksPerWeek} blocks a week ${name} owns. This cannot fit as it stands — it needs Summer rows or a shorter list, not a faster pace.`;
    case 'summer': {
      const pace = row.target !== null ? row.target : row.blocksPerWeek;
      return `${row.remaining} left. About ${row.remaining - row.toSummer} fit before the last day at ${per(pace)}; the other ${row.toSummer} finish in Summer catch-up, which has room for ${row.summerRoom}.`;
    }
    case 'unstarted':
      return `${row.remaining} left, none started yet. The year wants ${per(row.required)}; the blocks are there for it.`;
    case 'behind':
      return `${row.remaining} left at ${per(row.required)}, inside the ${per(row.target)} this course is set to — so the year still works at the target. He has been doing ${per(row.demonstrated)}, which is the gap to close.`;
    case 'fits':
      if (row.target !== null) {
        const his = row.demonstrated === null ? 'nothing yet' : per(row.demonstrated);
        return `${row.remaining} left at ${per(row.required)}, inside the ${per(row.target)} this course is set to. He has been doing ${his}.`;
      }
      return `${row.remaining} left at ${per(row.required)}. He has been doing ${per(row.demonstrated)} — this fits at the pace he already keeps.`;
    case 'stretch':
      if (row.target !== null) {
        const spill = row.summerRows > 0
          ? `${name} has ${row.summerRows} Summer rows to spill into`
          : `${name} has no Summer rows to spill into`;
        return `${row.remaining} left wants ${per(row.required)}, above the ${per(row.target)} this course is set to. The target needs raising or the list needs shortening — ${spill}.`;
      }
      return `${row.remaining} left wants ${per(row.required)}, against the ${per(row.demonstrated)} he has kept so far. The blocks exist; the gap is weeks that went by empty${row.summerRows > 0 ? `, and ${name} has ${row.summerRows} Summer rows to spill into` : ', and this subject has no Summer rows to spill into'}.`;
    default:
      return '';
  }
}
