import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore.js';
import { MarigoldMessage } from '../Mentor/MarigoldMessage.jsx';
import { RetakeGarden } from '../Rewards/RetakeGarden.jsx';
import { gardenTarget, courseTestOf } from '../../lib/gardenTarget.js';
import { quarterIsOpen } from '../../config/quarterOpens.js';
import { round2On } from '../../lib/round2.js';

// Dec 28 2026: no plot for a course test in a quarter that has not opened.
// Her tries stay in the record and come back to the bed the day it opens.
function openQuartersOnly(byTest) {
  return Object.fromEntries(
    Object.entries(byTest || {}).filter(([id]) => {
      const q = courseTestOf(id)?.quarter;
      return !q || quarterIsOpen(q);
    })
  );
}

// ---------------------------------------------------------------------------
// STILL TO DO THIS WEEK. (Was Friday's "Finish Up" screen.)
//
// Dec 28 2026 (owner): Finish Up is no longer its own screen. This list now
// sits at the bottom of Today, under her schedule, so there is one place to
// look and nothing slips. Same lists, same rules as below.
//
// Gigi: "if she didnt finish everything she will have to make it up friday."
//
// Three lessons Monday to Wednesday, a test on Thursday, and this. No new
// lesson, no new test, no score. Just what is still open, in the order she met
// it, and the projects that have come due.
//
// ---- THE THINGS THIS SCREEN MUST NOT DO ----
//
// * It must not count how late she is. "3 weeks overdue" is a number that makes
//   a ten-year-old close the laptop.
// * It must not block anything. Nothing here gates anything else, the same as
//   the practice gate.
// * It must not be empty and silent. If she is caught up it says so out loud,
//   because the whole point of a catch-up day is that finishing it means
//   something. A blank screen reads like a bug.
// * It must not nag about work she was never going to have done. A lesson is
//   on this list only if a block on her timetable set it this week and she
//   has not read it (Dec 4 2026 — before that, the rest of any curriculum week
//   she had started showed up too, lessons no block had ever given her). See
//   lib/catchUp.js.
// ---------------------------------------------------------------------------

/**
 * "3 more after these" (Dec 4 2026). Friday shows the next one per course,
 * not the whole backlog — the rest are counted here so nothing is hidden.
 */
function MoreAfter({ n, what }) {
  if (!n) return null;
  return (
    <p className="mt-3 text-xs text-ink-500" data-more-after>
      + {n} more {what}
      {n === 1 ? '' : 's'} after these. Each one you finish brings the next one up.
    </p>
  );
}

export function CatchUpView({ onNavigate }) {
  // Subscribe to the raw state and derive, for the same reason LessonsView does:
  // a selector that builds a fresh object re-renders on every unrelated change.
  const lessonReads = useAppStore((s) => s.lessonReads);
  const attempts = useAppStore((s) => s.attempts);
  const projectStatus = useAppStore((s) => s.projectStatus);

  const work = useAppStore.getState().catchUp();
  // A lesson link opens that lesson directly, past the in-order lock — so
  // every row of a course opens that course's FIRST owed lesson, and she
  // still does them in order.
  // Dec 4 2026: worked out in lib/catchUp.js (firstOwedByCourse) across BOTH
  // lists — a lesson to redo comes before anything new, as the lock requires.
  const firstDueByCourse = work.firstOwed || {};
  const [openProject, setOpenProject] = useState(null);

  // Dec 21 2026: a test card goes straight to the work (lib/gardenTarget.js):
  // the lesson to re-read first, else the test itself.
  const goTo = (plot) => {
    const st = useAppStore.getState();
    const t = gardenTarget(plot, { attemptsByTest: st.attemptsByTest(), lessonReads: st.lessonReads });
    onNavigate?.(t.view, t.course || null, t.lesson || null, t.test || null);
  };

  // Dec 28 2026 (owner): "it doesn't make any sense to have her retake this
  // work now if we are adding them to qtr 3 and 4." Until round 2 starts
  // (Jan 4 2027) the re-take garden and the lessons-to-redo list are hidden:
  // that Quarter 1/2 work comes back fresh in round 2. Nothing is deleted.
  const beforeRound2 = !round2On(new Date());
  const garden = beforeRound2 ? (
    <p className="mt-6 rounded-petal bg-cream-200 px-4 py-3 text-sm text-ink-700" data-retakes-paused>
      No re-takes this week. You will learn these lessons again, a new way, starting Monday, January 4.
    </p>
  ) : (
    <RetakeGarden
      attemptsByTest={openQuartersOnly(useAppStore.getState().attemptsByTest())}
      owedTestIds={(work.tests || []).map((t) => t.testId)}
      onOpen={(plot) => goTo(plot)}
    />
  );

  // ---- she has not started the year ----
  if (!work.started) {
    return (
      <section id="still-to-do" data-still-to-do className="mt-8 border-t-2 border-cream-300 pt-6">
        <header>
          <p className="label-caps">Still to do this week</p>
          <h2 className="mt-1 font-display text-2xl text-ink-900">Nothing left to finish</h2>
        </header>
        <div className="mt-5">
          <MarigoldMessage
            text="You have not started a lesson yet, so there is nothing behind you. Open My Lessons and begin at Module 1 — Friday will fill itself in when it needs to."
            tone="start"
          />
        </div>
        <button
          type="button"
          onClick={() => onNavigate?.('lessons')}
          className="mt-5 rounded-full bg-sage-500 px-6 py-2.5 font-700 text-white hover:bg-sage-700"
        >
          🌱 Go to My Lessons
        </button>
      </section>
    );
  }

  // ---- she is caught up ----
  if (work.total === 0) {
    return (
      <section id="still-to-do" data-still-to-do className="mt-8 border-t-2 border-cream-300 pt-6">
        <header>
          <p className="label-caps">Still to do this week</p>
          <h2 className="mt-1 font-display text-2xl text-ink-900">You are all caught up</h2>
          <p className="mt-2 text-sm text-ink-700">
            Every lesson read, every test sat, every project finished, right up to Quarter{' '}
            {work.marker.quarter} Week {work.marker.week}.
          </p>
        </header>
        <div className="mt-5">
          <MarigoldMessage
            text="Nothing is waiting for you. That is not luck — you did the work on the days it was set. Today is yours: go and look at your garden, or read ahead if you want to."
            tone="win"
          />
        </div>
        {garden}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate?.('journal')}
            className="rounded-full border border-cream-300 bg-white px-4 py-2 text-sm font-700 text-ink-700 hover:border-sage-500"
          >
            📓 Plant Detective Log
          </button>
          <button
            type="button"
            onClick={() => onNavigate?.('lessons')}
            className="rounded-full border border-cream-300 bg-white px-4 py-2 text-sm font-700 text-ink-700 hover:border-sage-500"
          >
            🌱 Read ahead
          </button>
        </div>
      </section>
    );
  }

  // ---- there is work open ----
  return (
    <section id="still-to-do" data-still-to-do className="mt-8 border-t-2 border-cream-300 pt-6">
      <header>
        <p className="label-caps">Still to do this week</p>
        <h2 className="mt-1 font-display text-2xl text-ink-900">Lessons and re-takes to finish</h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-700">
          Lessons to try again, lessons your timetable set this week that you have not done yet, your
          re-take garden, and any projects still open. Do these when your day's blocks are finished.
        </p>
      </header>

      {/* ---- lessons to redo (Dec 4 2026): read, practice not passed — from
          any week, oldest first, with the day she read it ---- */}
      {!beforeRound2 && (work.redo || []).length > 0 && (
        <section className="mt-6 rounded-petal border-2 border-gold-500/60 bg-gold-300/15 px-5 py-5" data-redo-lessons>
          <h2 className="font-display text-xl text-ink-900">
            ↻ Lessons to try again{' '}
            <span className="text-sm font-400 text-ink-500">({work.redo.length})</span>
          </h2>
          <p className="mt-1 text-xs text-ink-700">
            You read these, but the practice at the end did not pass yet. Do the practice again and each one
            counts. Here is the next one in each course.
          </p>
          <div className="mt-3 space-y-2">
            {work.redoNext.shown.map((l) => (
              <button
                key={l.lessonId}
                type="button"
                onClick={() => onNavigate?.('lessons', l.course, firstDueByCourse[l.course])}
                className="flex w-full items-center gap-3 rounded-petal border border-cream-300 bg-white px-4 py-3 text-left hover:border-gold-500"
              >
                <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-gold-300/40 text-xs font-700 text-ink-700">
                  ↻
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-700 text-ink-900">{l.title}</span>
                  <span className="block text-[0.7rem] text-ink-500">
                    Quarter {l.quarter} · Week {l.week} · {l.weekTitle}
                    {l.readAt
                      ? ` · read ${new Date(l.readAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`
                      : ''}
                  </span>
                </span>
                <span className="text-xs text-ink-500">→</span>
              </button>
            ))}
          </div>
          <MoreAfter n={work.redoNext.more} what="lesson" />
        </section>
      )}

      {/* ---- this week's lessons: set by a block this week, never read ---- */}
      {work.lessons.length > 0 && (
        <section className="panel mt-6 px-5 py-5">
          <h2 className="font-display text-xl text-ink-900">
            🌱 This week's lessons{' '}
            <span className="text-sm font-400 text-ink-500">({work.lessons.length})</span>
          </h2>
          <div className="mt-3 space-y-2">
            {work.lessons.map((l) => (
              <button
                key={l.lessonId}
                type="button"
                onClick={() => onNavigate?.('lessons', l.course, firstDueByCourse[l.course])}
                className="flex w-full items-center gap-3 rounded-petal border border-cream-300 bg-white px-4 py-3 text-left hover:border-sage-500"
              >
                <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-cream-200 text-xs font-700 text-ink-700">
                  {l.module ?? '·'}
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-700 text-ink-900">{l.title}</span>
                  <span className="block text-[0.7rem] text-ink-500">
                    Quarter {l.quarter} · Week {l.week} · {l.weekTitle}
                  </span>
                </span>
                <span className="text-xs text-ink-500">→</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ---- the re-take garden (Dec 4 2026): every test to come back to is a
          plot, and each one re-taken and passed blooms. Beside the list. ---- */}
      {garden}

      {/* ---- tests ----
          Dec 21 2026: the list of tests to sit is gone. Gigi: "She gets
          to the tests by completing the lessons." A skipped test still shows
          as a bare plot in the garden above, and tapping it opens the test. */}

      {/* ---- projects ---- */}
      {work.projects.length > 0 && (
        <section className="mt-6 rounded-petal border-2 border-gold-500/50 bg-gold-300/15 px-5 py-5">
          <h2 className="font-display text-xl text-ink-900">
            🛠️ Projects due{' '}
            <span className="text-sm font-400 text-ink-500">({work.projects.length})</span>
          </h2>
          <p className="mt-1 text-xs text-ink-700">
            A project is two weeks of work. Petals for finishing it — never for how it turned out.
          </p>

          <div className="mt-3 space-y-3">
            {work.projectsNext.shown.map((p) => {
              const open = openProject === p.id;
              return (
                <article key={p.id} className="rounded-petal border border-cream-300 bg-white px-4 py-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base text-ink-900">{p.title}</h3>
                    <p className="text-[0.7rem] text-ink-500">
                      Module {p.module} · due Quarter {p.quarter} Week {p.dueWeek}
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-ink-700">{p.what}</p>
                  <p className="mt-1 text-[0.7rem] text-ink-500">{p.runs}</p>

                  <button
                    type="button"
                    onClick={() => setOpenProject(open ? null : p.id)}
                    className="mt-2 text-xs font-700 text-lavender-700 hover:underline"
                  >
                    {open ? 'Hide the steps' : 'Show me what to do'}
                  </button>

                  {open && (
                    <div className="mt-3 space-y-3 border-t border-cream-200 pt-3">
                      <div>
                        <p className="label-caps text-ink-500">What you need</p>
                        <ul className="mt-1 list-disc pl-5 text-xs text-ink-700">
                          {p.needs.map((n) => (
                            <li key={n}>{n}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="label-caps text-ink-500">Steps</p>
                        <ol className="mt-1 list-decimal space-y-1 pl-5 text-xs text-ink-700">
                          {p.steps.map((st) => (
                            <li key={st}>{st}</li>
                          ))}
                        </ol>
                      </div>
                      <div className="rounded-xl bg-sage-300/20 px-3.5 py-2.5">
                        <p className="label-caps text-ink-500">Finished looks like</p>
                        <p className="mt-0.5 text-xs text-ink-900">{p.done}</p>
                      </div>
                      {p.note && <p className="text-[0.7rem] text-ink-500">{p.note}</p>}
                    </div>
                  )}

                  {/* Dec 20 2026: this used to be "✓ I finished this", which
                      finished a project with no steps, write-up or photo. On
                      Dec 11, 8 projects were finished from here in under a
                      minute. Finishing now happens only in Academic Center ›
                      Projects, behind its steps / write-up / photo gate. */}
                  <button
                    type="button"
                    onClick={() => onNavigate?.('projects')}
                    className="mt-3 rounded-full bg-gold-500 px-5 py-2 text-sm font-700 text-ink-900 hover:bg-gold-700"
                  >
                    Open this project →
                  </button>
                </article>
              );
            })}
          </div>
          <MoreAfter n={work.projectsNext.more} what="project" />
        </section>
      )}

      <p className="mt-6 text-center text-xs text-ink-500">
        Up to date as far as Quarter {work.marker.quarter}, Week {work.marker.week}. Nothing after
        that counts as behind.
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={() => onNavigate?.('lessons')}
          className="rounded-full border border-cream-300 bg-white px-4 py-2 text-sm font-700 text-ink-700 hover:border-sage-500"
        >
          🌱 My Lessons
        </button>
      </div>
    </section>
  );
}

export default CatchUpView;
