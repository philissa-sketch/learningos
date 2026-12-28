import { useEffect, useMemo, useRef, useState } from 'react';
import { prepareQuestion } from '../lib/questions.js';
import { afterAnswer, dayKeyOf } from '../lib/review.js';
import { clockText, mockCount, mockPool, pickMock, scoreMock } from '../lib/mock.js';
import { Button, Heading, Panel } from './ui.jsx';

/**
 * The full practice exam. Laid out like the real one: sections, a clock, no
 * feedback until the end, and a section closes once it is finished.
 *
 * Saved after every answer and every few seconds, so closing the tab, or the
 * computer going to sleep, loses nothing. The clock can be paused.
 */
export function MockScreen({ records, school, settings, reviewItems, history = [], onSaved, onDone }) {
  const mock = school.mock;
  const [state, setState] = useState(undefined); // undefined = loading, null = none in progress
  const [running, setRunning] = useState(false);
  const [confirmFinish, setConfirmFinish] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const stateRef = useRef(null);
  stateRef.current = state;

  const poolSize = useMemo(() => mockPool(school).length, [school]);
  const total = mockCount(mock);

  useEffect(() => {
    records
      .mockInProgress()
      .then((s) => setState(s || null))
      .catch((e) => setError(String(e?.message || e)));
  }, []);

  const save = (next) => {
    setState(next);
    records.saveMockInProgress(next).catch((e) => setError(String(e?.message || e)));
  };

  // The clock: ticks only while running, saved every 15 seconds.
  useEffect(() => {
    if (!running) return undefined;
    let ticks = 0;
    const t = setInterval(() => {
      const s = stateRef.current;
      if (!s || s.onBreak) return;
      const next = { ...s, secondsLeft: s.secondsLeft - 1 };
      ticks += 1;
      if (next.secondsLeft <= 0) {
        clearInterval(t);
        finishExam({ ...next, secondsLeft: 0 }, true);
        return;
      }
      if (ticks % 15 === 0) save(next);
      else setState(next);
    }, 1000);
    return () => clearInterval(t);
  }, [running]);

  // Save on the way out, so a closed tab keeps the clock where it was.
  useEffect(() => () => stateRef.current && records.saveMockInProgress(stateRef.current).catch(() => {}), []);

  function start() {
    const { sections } = pickMock({ school, reviewItems, seed: `${Date.now()}` });
    const prepared = sections.map((sec) =>
      sec.map(({ q, lesson }) => {
        const p = prepareQuestion(q);
        return { questionId: q.id, lessonId: lesson.id, lessonTitle: lesson.title, prompt: p.prompt, choices: p.choices, correctIndex: p.answer, explanation: p.explanation, choiceFeedback: p.choiceFeedback };
      })
    );
    const next = { startedAt: new Date().toISOString(), sections: prepared, answers: {}, flags: {}, section: 0, index: 0, secondsLeft: Math.round(mock.minutes * 60), onBreak: false, breakEndsAt: null };
    save(next);
    setRunning(true);
  }

  function finishExam(s, timeUp = false) {
    setRunning(false);
    const items = s.sections.flat().map((it) => ({ ...it, answer: s.answers[it.questionId] ?? null }));
    const score = scoreMock(items, mock.domains || []);
    const today = dayKeyOf();
    const reviewById = new Map(reviewItems.map((r) => [r.questionId, r]));
    const reviewUpdates = items.map((it) => ({
      ...afterAnswer(reviewById.get(it.questionId), it.questionId, it.answer === it.correctIndex, today, settings.reviewIntervals),
      lessonId: it.lessonId
    }));
    const summary = {
      on: today,
      at: new Date().toISOString(),
      right: score.right,
      total: score.total,
      byDomain: score.byDomain,
      minutesUsed: Math.round((mock.minutes * 60 - s.secondsLeft) / 60),
      timeUp
    };
    records
      .finishMock(summary, reviewUpdates)
      .then(() => onSaved?.())
      .catch((e) => setError(String(e?.message || e)));
    setResult({ summary, items });
    setState(null);
  }

  if (error) {
    return (
      <Panel className="border-signal-red/50">
        <p className="text-signal-red">The practice exam could not be saved or opened: {error}</p>
        <p className="mt-1 text-sm text-ink-500">Your answers so far are kept up to the last save. Reload the page.</p>
      </Panel>
    );
  }
  if (state === undefined) return <p className="text-ink-500">Opening the practice exam…</p>;

  // ---- Results ----
  if (result) {
    const { summary, items } = result;
    const share = summary.total ? summary.right / summary.total : 0;
    const missed = items.filter((it) => it.answer !== it.correctIndex);
    return (
      <div className="space-y-4">
        <Heading sub={summary.timeUp ? 'Time ran out; unanswered questions count as wrong.' : `Finished in ${summary.minutesUsed} minutes.`}>
          {mock.label}: {summary.right} of {summary.total} ({Math.round(share * 100)}%)
        </Heading>
        <Panel>
          <p className={share >= (mock.target ?? 0.75) ? 'font-semibold text-signal-green' : 'font-semibold text-signal-amber'}>
            {share >= (mock.target ?? 0.75)
              ? `At or above your ${Math.round((mock.target ?? 0.75) * 100)}% target.`
              : `Below your ${Math.round((mock.target ?? 0.75) * 100)}% target. The areas below show where to spend the next weeks.`}
          </p>
          <table className="mt-3 w-full text-sm">
            <tbody>
              {summary.byDomain.map((d) => (
                <tr key={d.label} className="border-t border-space-700">
                  <td className="py-1 text-ink-300">{d.label}</td>
                  <td className="py-1 text-right text-ink-100">
                    {d.right} / {d.total} {d.total ? `(${Math.round((d.right / d.total) * 100)}%)` : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-xs text-ink-500">
            The real exam reports a scaled score (500 passes), not a percentage. Use this as a guide, and compare it with the free IRS sample questions.
            Every missed question is now due in Review tomorrow.
          </p>
        </Panel>
        {missed.length > 0 && (
          <Panel>
            <p className="font-semibold text-ink-100">What you missed ({missed.length})</p>
            <ol className="mt-2 space-y-3 text-sm">
              {missed.map((it) => (
                <li key={it.questionId} className="border-t border-space-700 pt-2">
                  <p className="text-ink-100">{it.prompt}</p>
                  {it.answer != null && <p className="mt-1 text-signal-red">Your answer: {it.choices[it.answer]}</p>}
                  {it.answer != null && it.choiceFeedback?.[it.answer] && <p className="text-ink-300">{it.choiceFeedback[it.answer]}</p>}
                  {it.answer == null && <p className="mt-1 text-signal-red">Not answered.</p>}
                  <p className="mt-1 text-signal-green">Answer: {it.choices[it.correctIndex]}</p>
                  <p className="text-ink-300">{it.explanation}</p>
                  <p className="text-xs text-ink-500">From “{it.lessonTitle}”</p>
                </li>
              ))}
            </ol>
          </Panel>
        )}
        <Button onClick={onDone}>Back to the path</Button>
      </div>
    );
  }

  // ---- Nothing in progress: the start page ----
  if (state === null) {
    const last = history.slice(-5);
    return (
      <div className="space-y-4">
        <Heading sub="Set aside a block of time. It is not part of your daily 30 minutes.">{mock.label}</Heading>
        <Panel>
          <ul className="list-disc space-y-1 pl-5 text-sm text-ink-300">
            <li>
              {total} questions in {mock.sections.length} sections ({mock.sections.join(' / ')}), {Math.floor(mock.minutes / 60)} hours
              {mock.minutes % 60 ? ` ${mock.minutes % 60} minutes` : ''} on the clock, like the real exam.
            </li>
            <li>A {mock.breakMinutes || 10}-minute break is offered between sections. The clock stops during it.</li>
            <li>You can go back and change answers within a section until you finish it. Then it closes.</li>
            <li>No answers are shown until the end. Every missed question then comes back in Review.</li>
            <li>It saves as you go. You can pause the clock and come back later.</li>
          </ul>
          {poolSize < total && (
            <p className="mt-2 text-sm text-signal-amber">The question bank has {poolSize} exam-style questions, so this sitting will be {poolSize} questions.</p>
          )}
          <div className="mt-3">
            <Button onClick={start}>Start the practice exam</Button>
          </div>
        </Panel>
        {last.length > 0 && (
          <Panel>
            <p className="text-sm font-semibold text-ink-100">Earlier sittings</p>
            <ul className="mt-1 text-sm text-ink-300">
              {last.map((h) => (
                <li key={h.at}>
                  {h.on}: {h.right} / {h.total} ({Math.round((h.right / h.total) * 100)}%)
                </li>
              ))}
            </ul>
          </Panel>
        )}
      </div>
    );
  }

  // ---- In progress ----
  const section = state.sections[state.section];
  const lastSection = state.section === state.sections.length - 1;

  if (state.onBreak) {
    return (
      <div className="space-y-4">
        <Heading sub={`Section ${state.section} of ${state.sections.length} is finished and closed.`}>Break</Heading>
        <Panel>
          <p className="text-ink-300">
            The exam clock is stopped. Take up to {mock.breakMinutes || 10} minutes. Time left on the exam: {clockText(state.secondsLeft)}.
          </p>
          <div className="mt-3">
            <Button
              onClick={() => {
                save({ ...state, onBreak: false });
                setRunning(true);
              }}
            >
              Start section {state.section + 1}
            </Button>
          </div>
        </Panel>
      </div>
    );
  }

  if (!running) {
    const answered = Object.keys(state.answers).length;
    return (
      <div className="space-y-4">
        <Heading sub={`Section ${state.section + 1} of ${state.sections.length} · ${answered} of ${total} answered · ${clockText(state.secondsLeft)} left`}>
          {mock.label}: paused
        </Heading>
        <Button onClick={() => setRunning(true)}>Resume the clock</Button>
      </div>
    );
  }

  const q = section[state.index];
  const picked = state.answers[q.questionId];
  const flagged = Boolean(state.flags[q.questionId]);
  const unanswered = section.filter((it) => state.answers[it.questionId] == null).length;
  const go = (i) => save({ ...state, index: i });

  function finishSection() {
    setConfirmFinish(false);
    if (lastSection) {
      finishExam(state);
      return;
    }
    setRunning(false);
    save({ ...state, section: state.section + 1, index: 0, onBreak: true });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-ink-300">
          Section {state.section + 1} of {state.sections.length} · Question {state.index + 1} of {section.length}
        </p>
        <div className="flex items-center gap-3">
          <span className={`font-mono text-sm ${state.secondsLeft < 600 ? 'text-signal-amber' : 'text-ink-100'}`}>{clockText(state.secondsLeft)} left</span>
          <Button
            kind="secondary"
            onClick={() => {
              setRunning(false);
              save(stateRef.current);
            }}
          >
            Pause and save
          </Button>
        </div>
      </div>

      <Panel>
        <p className="font-semibold text-ink-100">{q.prompt}</p>
        <div className="mt-3 space-y-2">
          {q.choices.map((c, i) => (
            <button
              key={i}
              type="button"
              onClick={() => save({ ...state, answers: { ...state.answers, [q.questionId]: i } })}
              className={`block w-full rounded-lg border px-3 py-2 text-left text-sm transition ${
                picked === i ? 'border-signal-cyan bg-signal-cyan/10 text-ink-100' : 'border-space-700 bg-space-900 text-ink-300 hover:border-signal-cyan/50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button kind="secondary" disabled={state.index === 0} onClick={() => go(state.index - 1)}>
            Back
          </Button>
          <Button kind="secondary" onClick={() => save({ ...state, flags: { ...state.flags, [q.questionId]: !flagged } })}>
            {flagged ? 'Unflag' : 'Flag to come back'}
          </Button>
          {state.index + 1 < section.length ? (
            <Button onClick={() => go(state.index + 1)}>Next</Button>
          ) : (
            <Button onClick={() => setConfirmFinish(true)}>{lastSection ? 'Finish the exam' : 'Finish this section'}</Button>
          )}
        </div>
      </Panel>

      <Panel>
        <p className="text-xs text-ink-500">This section · cyan = answered · amber = flagged</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {section.map((it, i) => {
            const a = state.answers[it.questionId] != null;
            const f = state.flags[it.questionId];
            return (
              <button
                key={it.questionId}
                type="button"
                onClick={() => go(i)}
                className={`h-8 w-8 rounded text-xs ${i === state.index ? 'ring-2 ring-ink-100' : ''} ${
                  f ? 'bg-signal-amber/30 text-ink-100' : a ? 'bg-signal-cyan/30 text-ink-100' : 'bg-space-900 text-ink-500'
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        {!confirmFinish && state.index + 1 < section.length && (
          <div className="mt-3">
            <Button kind="secondary" onClick={() => setConfirmFinish(true)}>
              {lastSection ? 'Finish the exam' : 'Finish this section'}
            </Button>
          </div>
        )}
        {confirmFinish && (
          <div className="mt-3 rounded border border-signal-amber/50 p-3 text-sm">
            <p className="text-ink-100">
              {unanswered > 0 ? `${unanswered} question${unanswered === 1 ? ' is' : 's are'} still unanswered. ` : ''}
              {lastSection ? 'Finish and see your score?' : 'Once finished, this section closes and you cannot come back to it.'}
            </p>
            <div className="mt-2 flex gap-2">
              <Button onClick={finishSection}>{lastSection ? 'Finish and score' : 'Finish the section'}</Button>
              <Button kind="secondary" onClick={() => setConfirmFinish(false)}>
                Keep working
              </Button>
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
}
