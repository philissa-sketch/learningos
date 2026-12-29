import { useState } from 'react';
import { lessonCounts } from '../../lib/rotatingBlock.js';
import { useAppStore } from '../../store/useAppStore.js';
import { allWeeks, BANDS } from '../../config/assessment.js';
import { officialAttempt } from '../../lib/assessmentEngine.js';
import { troubleSpots, dayKeyOf, daysBetween } from '../../lib/reviewQueue.js';
import { bankItemById } from '../../data/assessments/appBank.js'; // v3.25 — every course
import { lessonById } from '../../data/lessons/appCourses.js'; // v3.95 — every course, at last
import { retakeState } from '../../lib/gradebook.js';
import { reportCard, cellText, progressText, CELL } from '../../lib/reportCard.js';

// ---------------------------------------------------------------------------
// THE GRADEBOOK.
//
// The half of the assessment system she never sees. She gets a band (Got it,
// Nearly there, Let's go back). A grown-up gets the number, every question,
// what she picked, and which lesson each miss traces back to. Nothing is
// softened: re-takes and failed attempts are all here.
//
// ---- SEPT 24 2026: ONE REPORT CARD, ONE SHAPE ----
//
// Gigi: "The grade book is confusing. Can we clean it up so that it is more
// uniform and makes sense?" She took the plan as recommended:
//
//   1. GRADES FIRST. The screen opens on one report card: every subject a row,
//      the same columns for every row (Quarter 1–4 and the Year). Built by
//      lib/reportCard.js; this file renders and does not calculate.
//   2. EVERY SUBJECT CARD IS THE SAME SHAPE. Grade, one line saying what
//      counts, a row per quarter that opens into the work. Before, courses,
//      Language Arts and Reading were three different layouts, and "nothing
//      yet" was written three different ways.
//   3. ONE NUMBER PER CELL. The grade of record is her latest attempt. Her best
//      is shown inside the quarter, beside the attempt it came from.
//   4. THREE GROUPS: Courses, Language Arts, Math. Language Arts is SIX
//      SEPARATE ROWS (Writing, Spelling, Vocabulary, Grammar from Khan, and
//      Reading two ways), never one blended grade: "I wanted to see the grades
//      separate because I wanted to see her improvements." Every row has a
//      First → latest column for the same reason. Khan rows are read from the
//      Khan tab, where they are still entered, and never blended into anything.
//   5. THE TOOLS MOVED TO TABS, UNCHANGED: What is sticking, Every test (with
//      how much was asked of her each day), Lesson checks. "What is sticking"
//      used to be first on this screen by an earlier decision; Gigi moved it
//      to its own tab so the grades come first.
//
// ---- DEC 28 2026: ONE PAGE, NO TABS ----
//
// Gigi: "what is sticking, every test, and lesson checks is confusing. there is
// so many things to look at." She took the cleanup as recommended. Now:
//
//   1. The report card.
//   2. "Go over these with her": the questions she keeps missing, with the
//      right answer and why. The Solid / Settling / Slipping counts are gone.
//   3. A card per subject, each quarter a dropdown: the week tests with every
//      try's score, the quarter exam, and the lessons she needs to redo. Only
//      those three things.
//
// The Every test and Lesson checks tabs were removed. Nothing she did was
// deleted: every attempt opens question by question from its week row.
//
// check-gradebook-uniform.mjs holds all of this.
// ---------------------------------------------------------------------------

const PROGRESS_STYLE = {
  up: 'font-700 text-sage-700',
  down: 'font-700 text-clay-500',
  same: 'text-ink-700',
  none: 'text-ink-500'
};

function lessonLabel(lessonId) {
  const l = lessonById(lessonId);
  return l ? `Lesson ${l.n} · ${l.title}` : lessonId;
}

function bandLabel(id) {
  return BANDS.find((b) => b.id === id)?.label || id;
}

const CELL_STYLE = {
  [CELL.graded]: 'font-700 text-ink-900',
  [CELL.notReached]: 'text-ink-500',
  [CELL.noClass]: 'text-[0.7rem] italic text-ink-500/70'
};

export function GradebookPanel() {
  // Raw state subscriptions, then derive — see the note in LessonsView.
  const attempts = useAppStore((s) => s.attempts);
  const reviewItems = useAppStore((s) => s.reviewItems);
  const lessonReads = useAppStore((s) => s.lessonReads);
  const khanGrades = useAppStore((s) => s.khanGrades);
  const writingMarks = useAppStore((s) => s.writingMarks);
  const spellingResults = useAppStore((s) => s.spellingResults);
  const attemptsByTest = useAppStore.getState().attemptsByTest();
  // Dec 28 2026 — round 1 (her first try at Quarters 1 and 2, before Jan 4
  // 2027), shown beside round 2. See lib/round2.js.
  const round1 = useAppStore((s) => s.round1);
  const round1ByTest = {};
  for (const a of round1?.attempts || []) (round1ByTest[a.testId] ||= []).push(a);

  const lessonsRead = Object.keys(lessonReads || {});
  const card = reportCard({ attempts, khanGrades, writingMarks, spellingResults });

  if (!attempts.length && !lessonsRead.length && !(khanGrades || []).length) {
    return (
      <div className="panel px-5 py-6">
        <h2 className="font-display text-lg text-ink-900">Nothing recorded yet</h2>
        <p className="mt-2 text-sm text-ink-700">
          This page fills in as she reads lessons and sits tests. She never sees a percentage; she
          sees Got it, Nearly there, or Let&apos;s go back. The numbers live here.
        </p>
      </div>
    );
  }

  return (
    <GradesPage
      card={card}
      attemptsByTest={attemptsByTest}
      round1ByTest={round1ByTest}
      round1Card={(round1?.attempts || []).length ? reportCard({ attempts: round1.attempts }) : null}
      reviewItems={reviewItems}
      lessonReads={lessonReads}
    />
  );
}

// ---------------------------------------------------------------------------
// GRADES
// ---------------------------------------------------------------------------

function GradesPage({ card, attemptsByTest, round1ByTest = {}, round1Card = null, reviewItems, lessonReads }) {
  return (
    <div className="space-y-4">
      <section className="panel px-5 py-5">
        <h2 className="font-display text-lg text-ink-900">Report card</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead>
              <tr className="border-b border-cream-300 text-[0.7rem] uppercase tracking-wide text-ink-500">
                <th className="py-2 pr-3">Subject</th>
                {card.quarters.map((q) => (
                  <th key={q} className="py-2 pr-3">
                    Q{q}
                  </th>
                ))}
                <th className="py-2 pr-3">Year</th>
                <th className="py-2">First → latest</th>
              </tr>
            </thead>
            {card.groups.map((g) => (
              <tbody key={g.id}>
                <tr>
                  <td colSpan={card.quarters.length + 3} className="pb-1 pt-3 label-caps text-ink-500">
                    {g.label}
                  </td>
                </tr>
                {g.rows.map((r) => (
                  <tr key={r.id} className="border-b border-cream-200">
                    <td className="py-2 pr-3">
                      <a href={`#gb-${r.id}`} className="font-700 text-ink-900 underline decoration-dotted">
                        {r.emoji} {r.label}
                      </a>
                    </td>
                    {r.cells.map((c) => (
                      <td key={c.quarter} className={`tnum py-2 pr-3 ${CELL_STYLE[c.state]}`}>
                        {cellText(c)}
                      </td>
                    ))}
                    <td className="tnum py-2 pr-3 font-700 text-ink-900">{r.year ? cellText(r.year) : '—'}</td>
                    <td className={`tnum whitespace-nowrap py-2 text-xs ${PROGRESS_STYLE[r.progress?.direction || 'none']}`}>
                      {progressText(r.progress)}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
        <p className="mt-3 text-[0.7rem] text-ink-500">
          <span className="font-700">—</span> not reached yet (never a zero) ·{' '}
          <span className="italic">no class</span> that course has no class that quarter · each grade is
          her latest attempt; her best is inside the quarter below · <span className="font-700">First → latest</span>{' '}
          is her first score and her newest, so you can see her improve.
        </p>
      </section>

      {round1Card && <Round1Card card={round1Card} />}

      <GoOverThese reviewItems={reviewItems} />

      {card.groups.map((g) => (
        <section key={g.id} className="space-y-3">
          <p className="label-caps px-1 text-ink-500">{g.label}</p>
          {g.rows.map((r) => (
            <SubjectCard key={r.id} row={r} attemptsByTest={attemptsByTest} round1ByTest={round1ByTest} lessonReads={lessonReads} />
          ))}
        </section>
      ))}
    </div>
  );
}

/**
 * ONE SUBJECT, THE SAME SHAPE FOR EVERY SUBJECT: its Year grade, one line of
 * what counts, and a row per quarter that opens into the work behind it.
 */
function SubjectCard({ row, attemptsByTest, round1ByTest, lessonReads }) {
  const [openQuarter, setOpenQuarter] = useState(null);
  const weeks = allWeeks();
  return (
    <div id={`gb-${row.id}`} className="panel scroll-mt-4 px-5 py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-base text-ink-900">
          {row.emoji} {row.label}
        </h3>
        <span className="tnum text-sm font-700 text-ink-900">{row.year ? cellText(row.year) : '—'}</span>
      </div>
      <p className="mt-1 text-xs text-ink-700">{row.counts}</p>
      {row.progress && (
        <p className={`tnum mt-1 text-xs ${PROGRESS_STYLE[row.progress.direction]}`}>
          First → latest: {progressText(row.progress)} ({row.progress.count} results)
        </p>
      )}

      <div className="mt-3 space-y-1.5">
        {row.cells.map((c) => {
          const open = openQuarter === c.quarter;
          const reached =
            c.state === CELL.graded ||
            (row.detail === 'course' && Object.keys(round1ByTest || {}).some((id) => id.startsWith(`${row.subject?.id}-q${c.quarter}-`)));
          return (
            <div key={c.quarter} className="rounded-petal border border-cream-300 bg-white">
              <button
                type="button"
                disabled={!reached}
                onClick={() => setOpenQuarter(open ? null : c.quarter)}
                className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left ${
                  reached ? '' : 'cursor-default opacity-60'
                }`}
              >
                <span className="text-sm font-700 text-ink-900">Quarter {c.quarter}</span>
                <span className={`tnum text-sm ${CELL_STYLE[c.state]}`}>{cellText(c)}</span>
              </button>
              {open &&
                (row.detail === 'course' ? (
                  <QuarterWeeks subject={row.subject} quarter={c.quarter} weeks={weeks} attemptsByTest={attemptsByTest} round1ByTest={round1ByTest} lessonReads={lessonReads} />
                ) : (
                  <QuarterList items={row.itemsByQuarter[c.quarter] || []} />
                ))}
            </div>
          );
        })}
      </div>

      {row.outside > 0 && (
        <p className="mt-2 text-[0.7rem] text-ink-500">
          {row.outside} result{row.outside === 1 ? '' : 's'} from outside the four quarters (summer)
          count in the Year only.
        </p>
      )}
    </div>
  );
}

/** Everything graded in one quarter of a subject that has no weekly tests. */
function QuarterList({ items }) {
  return (
    <div className="border-t border-cream-200 px-3.5 py-3">
      <ul className="space-y-1.5 text-xs">
        {items.map((it) => (
          <li key={it.id} className="flex items-baseline justify-between gap-3">
            <span className="text-ink-900">
              {it.label}
              {it.day && <span className="ml-2 text-ink-500">{it.day}</span>}
            </span>
            <span className="tnum flex-none font-700 text-ink-900">
              {it.score}
              {Number.isFinite(it.best) && <span className="ml-1 font-400 text-ink-500">(best {it.best}%)</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Round 1 report card: her first try at Quarters 1 and 2 (Aug–Dec 2026). Courses only. */
function Round1Card({ card }) {
  const courses = card.groups.find((g) => g.id === 'courses') || card.groups[0];
  if (!courses) return null;
  return (
    <section className="panel px-5 py-5" data-round1-card>
      <h2 className="font-display text-lg text-ink-900">Round 1 · her first try (Aug–Dec 2026)</h2>
      <p className="mt-1 text-xs text-ink-700">
        Quarters 1 and 2 are taught again from Jan 4 as round 2. Her first-try grades stay here, and each week below
        shows her round 1 tries beside round 2.
      </p>
      <table className="mt-3 w-full text-left text-sm">
        <thead>
          <tr className="border-b border-cream-300 text-[0.7rem] uppercase tracking-wide text-ink-500">
            <th className="py-2 pr-3">Subject</th>
            <th className="py-2 pr-3">Q1</th>
            <th className="py-2 pr-3">Q2</th>
          </tr>
        </thead>
        <tbody>
          {courses.rows.map((r) => (
            <tr key={r.id} className="border-b border-cream-200">
              <td className="py-2 pr-3 font-700 text-ink-900">
                {r.emoji} {r.label}
              </td>
              {r.cells.slice(0, 2).map((c) => (
                <td key={c.quarter} className={`tnum py-2 pr-3 ${CELL_STYLE[c.state]}`}>
                  {cellText(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

// ---------------------------------------------------------------------------
// GO OVER THESE WITH HER (Dec 28 2026) — the questions she keeps missing.
// What was "What is sticking", without the Solid / Settling / Slipping counts.
// ---------------------------------------------------------------------------

function GoOverThese({ reviewItems }) {
  const trouble = troubleSpots(reviewItems, 8);
  const today = dayKeyOf();
  if (!trouble.length) return null;
  return (
    <section className="panel px-5 py-5" data-go-over>
      <h2 className="font-display text-lg text-ink-900">Go over these with her</h2>
      <p className="mt-1 text-xs text-ink-700">
        The questions she misses most, from her tests and her daily warm-ups. Ten minutes on these is worth more
        than another test.
      </p>
      <div className="mt-3 space-y-1.5">
        {trouble.map((it) => {
          const q = bankItemById(it.questionId);
          if (!q) return null;
          const overdue = daysBetween(it.dueOn, today);
          return (
            <div key={it.questionId} className="rounded-petal border border-cream-300 bg-white px-3.5 py-2.5">
              <p className="text-sm text-ink-900">{q.prompt}</p>
              <p className="mt-0.5 text-[0.7rem] text-ink-500">
                {lessonLabel(q.lesson)} · seen {it.seen}, missed {it.missed} ·{' '}
                {overdue >= 0 ? 'due now' : `back in ${-overdue} day${overdue === -1 ? '' : 's'}`}
              </p>
              <p className="mt-1 text-[0.7rem] text-ink-700">
                Right answer: <span className="font-700">{q.choices[q.answer]}</span> — {q.why}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** The weeks inside one quarter of one subject, each opening to its questions. */
function QuarterWeeks({ subject, quarter, weeks, attemptsByTest, round1ByTest = {}, lessonReads = {} }) {
  const [openWeek, setOpenWeek] = useState(null);

  // A blended subject has no weekly tests — it lists what it does have.
  if (subject.kind !== 'course') {
    const rows = subject.assessments.filter((a) => a.quarter === quarter);
    return (
      <div className="border-t border-cream-200 px-3.5 py-3">
        <ul className="space-y-1.5 text-xs">
          {rows.map((a) => (
            <li key={a.id} className="flex items-baseline justify-between gap-3">
              <span className="text-ink-900">{a.label}</span>
              <span className="tnum flex-none font-700 text-ink-900">{a.percent}%</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const inQuarter = weeks.filter((w) => w.course === subject.id && w.quarter === quarter);
  const examId = `${subject.id}-q${quarter}-final`;
  const exam = officialAttempt(attemptsByTest[examId]);
  // Read, but the practice at the end not passed: the lessons to redo.
  const redo = inQuarter.flatMap((w) =>
    (w.lessons || [])
      .filter((id) => lessonReads[id] && !lessonCounts(lessonReads[id]))
      .map((id) => {
        const p = lessonReads[id].practice;
        return { id, week: w.n, check: p ? `${p.correct}/${p.asked}` : null };
      })
  );

  return (
    <div className="border-t border-cream-200 px-3.5 py-3">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-cream-200 text-[0.65rem] uppercase tracking-wide text-ink-500">
            <th className="py-1.5 pr-3">Week</th>
            <th className="py-1.5 pr-3">Score</th>
            <th className="py-1.5 pr-3">Band</th>
            <th className="py-1.5 pr-3">Attempts</th>
            <th className="py-1.5">Taken</th>
          </tr>
        </thead>
        <tbody>
          {inQuarter.map((w) => {
            const list = attemptsByTest[w.id] || [];
            const off = officialAttempt(list);
            const open = openWeek === w.id;
            return (
              <WeekRow
                key={w.id}
                label={`Week ${w.n} · ${w.title}`}
                off={off}
                attempts={list.length}
                scores={list.map((a) => a.percent)}
                round1={(round1ByTest[w.id] || []).map((a) => a.percent)}
                best={bestOf(list)}
                open={open}
                onToggle={() => setOpenWeek(open ? null : w.id)}
              />
            );
          })}
          <WeekRow
            label={`Quarter ${quarter} Exam`}
            off={exam}
            attempts={(attemptsByTest[examId] || []).length}
            scores={(attemptsByTest[examId] || []).map((a) => a.percent)}
            round1={(round1ByTest[examId] || []).map((a) => a.percent)}
            best={bestOf(attemptsByTest[examId])}
            open={openWeek === examId}
            onToggle={() => setOpenWeek(openWeek === examId ? null : examId)}
            highlight
          />
        </tbody>
      </table>
      <p className="mt-2 text-[0.65rem] text-ink-500">
        The score is her latest attempt. Every re-take is counted in Attempts.
      </p>
      {redo.length > 0 && (
        <div className="mt-3 rounded-petal border border-gold-500/50 bg-gold-300/15 px-3 py-2" data-quarter-redo>
          <p className="text-[0.7rem] font-700 text-ink-900">Lessons to redo ({redo.length})</p>
          <ul className="mt-1 space-y-0.5 text-[0.7rem] text-ink-700">
            {redo.map((r) => (
              <li key={r.id}>
                Week {r.week} · {lessonLabel(r.id)}
                {r.check && <span className="text-ink-500"> · check {r.check}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function WeekRow({ label, off, attempts, scores = [], round1 = [], best, open, onToggle, highlight }) {
  const sat = Boolean(off);
  const retake = retakeState(attempts);
  return (
    <>
      <tr className={`border-b border-cream-200 ${highlight ? 'bg-gold-300/15' : ''}`}>
        <td className="py-2 pr-3 font-700 text-ink-900">
          {sat ? (
            <button type="button" onClick={onToggle} className="text-left underline decoration-dotted">
              {label}
            </button>
          ) : (
            label
          )}
          {/* Dec 28 2026: her round 1 tries (before Jan 4 2027), beside round 2. */}
          {round1.length > 0 && (
            <span data-round1-scores className="block text-[0.65rem] font-400 text-ink-500">
              Round 1: {round1.map((n) => `${Math.round(Number(n) || 0)}%`).join(' → ')}
            </span>
          )}
        </td>
        <td className="tnum py-2 pr-3">
          {sat ? `${off.right}/${off.total} · ${off.percent}%` : '—'}
          {sat && Number.isFinite(best) && best !== off.percent && (
            <span className="block text-[0.65rem] text-ink-500">best {best}%</span>
          )}
        </td>
        <td className="py-2 pr-3">{sat ? bandLabel(off.bandId) : 'Not sat'}</td>
        <td className="tnum py-2 pr-3">
          {attempts ? `${retake.used} of ${retake.cap}` : '—'}
          {/* Dec 21 2026: every try's score, oldest first. */}
          {scores.length > 1 && (
            <span data-try-scores className="block text-[0.65rem] text-ink-700">
              {scores.map((n) => `${Math.round(Number(n) || 0)}%`).join(' → ')}
            </span>
          )}
          {retake.atCap && (
            <span className="block text-[0.65rem] font-700 text-clay-500">no re-takes left</span>
          )}
        </td>
        <td className="py-2 text-ink-500">{off?.dayKey || '—'}</td>
      </tr>
      {open && sat && (
        <tr>
          <td colSpan={5} className="pb-3">
            <div className="rounded-petal border border-cream-300 bg-white">
              <AttemptDetail attempt={off} />
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

/**
 * One attempt, question by question — what she picked and what was right.
 *
 * Lifted out of the attempts list at v3.95 so the subject drill and the full
 * chronological list render from ONE implementation. Two copies of this would
 * disagree the first time either was touched.
 */
function AttemptDetail({ attempt }) {
  return (
    <div className="border-t border-white/60 bg-white/70 px-4 py-3">
      {attempt.revisit?.length > 0 && (
        <p className="mb-2 text-xs text-ink-700">
          Sent back to:{' '}
          {attempt.revisit.map((r) => lessonLabel(r.lesson).replace('Lesson ', 'L')).join(', ')}
        </p>
      )}
      <ol className="space-y-1.5 text-xs">
        {(attempt.rows || []).map((r, i) => {
          const q = bankItemById(r.questionId);
          return (
            <li key={r.questionId} className="flex gap-2">
              <span
                className={`mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full text-[0.6rem] font-700 ${
                  r.correct ? 'bg-sage-500 text-white' : 'bg-clay-500 text-white'
                }`}
              >
                {r.correct ? '✓' : '✗'}
              </span>
              <span>
                <span className="text-ink-900">
                  {i + 1}. {q?.prompt || r.questionId}
                </span>
                {!r.correct && (
                  <span className="block text-ink-700">
                    {r.skipped
                      ? 'Left blank.'
                      : `She chose "${q?.choices?.[r.chosen] ?? r.chosen}". Right answer: "${q?.choices?.[r.answer] ?? r.answer}".`}
                  </span>
                )}
                <span className="block text-[0.65rem] text-ink-500">{lessonLabel(r.lesson)}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Her highest percentage on a test, for the "best" line beside the latest. */
function bestOf(list) {
  const scored = (list || []).filter((a) => Number.isFinite(a.percent));
  return scored.length ? Math.max(...scored.map((a) => a.percent)) : null;
}
