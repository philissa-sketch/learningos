import { useMemo, useState } from 'react';
import { prepareQuestion } from '../lib/questions.js';
import { termsById } from '../lib/glossary.js';
import { afterAnswer, dayKeyOf } from '../lib/review.js';
import { QuestionView } from './QuestionView.jsx';
import { ReadMore } from './ReadMore.jsx';
import { Button, Heading, Panel } from './ui.jsx';

/**
 * One lesson: read → practice (feedback straight away, not scored) → check
 * (scored, feedback at the end) → results.
 *
 * Practice and the check can both be left out of a lesson; a phase with no
 * questions is skipped rather than shown empty.
 */
export function LessonScreen({ lesson, school, records, settings, reviewById, onOpenTerm, onDone, onSaved }) {
  const [phase, setPhase] = useState('read');
  const [index, setIndex] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const practice = useMemo(() => (lesson.practice || []).map(prepareQuestion), [lesson, attempt]);
  const check = useMemo(() => (lesson.check || []).map(prepareQuestion), [lesson, attempt]);
  const terms = termsById(school.glossary || [], lesson.terms || []);
  const stage = (school.stages || []).find((s) => s.id === lesson.stage);
  const subject = (school.subjects || []).find((s) => s.id === lesson.subject);

  const startPractice = () => {
    setIndex(0);
    setPhase(practice.length ? 'practice' : check.length ? 'check' : 'results');
  };
  const startCheck = () => {
    setIndex(0);
    setAnswers([]);
    setPhase(check.length ? 'check' : 'results');
  };

  async function finishCheck(all) {
    const right = all.filter((a) => a.correct).length;
    const score = check.length ? right / check.length : 0;
    const passed = check.length > 0 && score >= settings.masteryBar;
    const today = dayKeyOf();
    const reviewItems = all.map((a) => ({
      ...afterAnswer(reviewById[a.questionId], a.questionId, a.correct, today, settings.reviewIntervals),
      lessonId: lesson.id
    }));
    setSaving(true);
    try {
      await records.recordCheck({ lessonId: lesson.id, score, passed, answers: all, reviewItems, at: new Date().toISOString() });
      await onSaved?.();
      setError(null);
    } catch (e) {
      setError(String(e?.message || e));
    } finally {
      setSaving(false);
      setPhase('results');
    }
  }

  const header = (
    <div className="mb-4 flex items-center justify-between gap-3">
      <button type="button" onClick={onDone} className="text-sm text-ink-500 hover:text-ink-100">
        ← Back to the path
      </button>
      <span className="text-xs text-ink-500">
        {[stage?.label, subject?.label].filter(Boolean).join(' · ')}
      </span>
    </div>
  );

  if (phase === 'read') {
    return (
      <div className="space-y-4">
        {header}
        <Heading sub={lesson.summary}>{lesson.title}</Heading>
        {(lesson.sections || []).map((s, i) => (
          <Panel key={i}>
            {s.heading && <p className="mb-1 font-semibold text-ink-100">{s.heading}</p>}
            <p className="whitespace-pre-line text-sm leading-relaxed text-ink-300">{s.text}</p>
          </Panel>
        ))}
        {terms.length > 0 && (
          <Panel>
            <p className="mb-2 text-xs uppercase tracking-wide text-ink-500">Terms in this lesson</p>
            <div className="flex flex-wrap gap-2">
              {terms.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onOpenTerm(t.id)}
                  className="rounded-full border border-space-700 bg-space-900 px-3 py-1 text-xs text-ink-100 hover:border-signal-cyan/50"
                >
                  {t.term}
                </button>
              ))}
            </div>
          </Panel>
        )}
        <ReadMore lesson={lesson} records={records} />
        {lesson.caseLink && (
          <Panel className="border-signal-amber/40">
            <p className="text-xs uppercase tracking-wide text-signal-amber">Check it against the live case</p>
            <p className="mt-1 text-sm text-ink-100">{lesson.caseLink}</p>
          </Panel>
        )}
        <Button onClick={startPractice}>{practice.length ? 'Start practice' : 'Go to the check'}</Button>
      </div>
    );
  }

  if (phase === 'practice') {
    const q = practice[index];
    return (
      <div className="space-y-4">
        {header}
        <p className="text-sm text-ink-500">
          Practice {index + 1} of {practice.length} — not scored
        </p>
        <QuestionView
          key={`p-${attempt}-${index}`}
          question={q}
          settings={settings}
          showFeedback
          onNext={() => (index + 1 < practice.length ? setIndex(index + 1) : startCheck())}
        />
      </div>
    );
  }

  if (phase === 'check') {
    const q = check[index];
    return (
      <div className="space-y-4">
        {header}
        <p className="text-sm text-ink-500">
          Check {index + 1} of {check.length} — scored, answers shown at the end
        </p>
        <QuestionView
          key={`c-${attempt}-${index}`}
          question={q}
          settings={settings}
          showFeedback={false}
          onAnswered={({ correct, answer }) => {
            const next = [...answers, { questionId: q.id, correct, answer }];
            setAnswers(next);
            if (index + 1 < check.length) setIndex(index + 1);
            else finishCheck(next);
          }}
        />
      </div>
    );
  }

  // results
  const right = answers.filter((a) => a.correct).length;
  const score = check.length ? right / check.length : 0;
  const passed = check.length > 0 && score >= settings.masteryBar;
  return (
    <div className="space-y-4">
      {header}
      <Heading>{lesson.title} — results</Heading>
      {saving && <p className="text-sm text-ink-500">Saving…</p>}
      {error && (
        <Panel className="border-signal-red/50">
          <p className="text-sm text-signal-red">This result could not be saved: {error}</p>
        </Panel>
      )}
      {check.length === 0 ? (
        <Panel>
          <p className="text-sm text-ink-300">This lesson has no check yet, so it cannot be marked passed.</p>
        </Panel>
      ) : (
        <Panel>
          <p className={`text-lg font-semibold ${passed ? 'text-signal-green' : 'text-signal-amber'}`}>
            {right} of {check.length} — {passed ? 'passed' : `not passed yet (the bar is ${Math.round(settings.masteryBar * 100)}%)`}
          </p>
          <p className="mt-1 text-sm text-ink-500">Every question you missed comes back in review tomorrow.</p>
        </Panel>
      )}
      {check.map((q, i) => {
        const a = answers[i];
        return (
          <Panel key={q.id}>
            <p className="text-sm font-semibold text-ink-100">{q.prompt}</p>
            <p className={`mt-1 text-sm ${a?.correct ? 'text-signal-green' : 'text-signal-red'}`}>{a?.correct ? 'Right' : 'Missed'}</p>
            {q.kind === 'choice' && (
              <>
                <p className="mt-1 text-sm text-ink-300">Answer: {q.choices[q.answer]}</p>
                {!a?.correct && q.choiceFeedback?.[a?.answer] && <p className="mt-1 text-sm text-ink-300">{q.choiceFeedback[a.answer]}</p>}
                <p className="mt-1 text-sm text-ink-500">{q.explanation}</p>
              </>
            )}
            {q.kind === 'written' && <p className="mt-1 whitespace-pre-line text-sm text-ink-300">Model answer: {q.modelAnswer}</p>}
          </Panel>
        );
      })}
      <div className="flex gap-2">
        <Button onClick={onDone}>Back to the path</Button>
        <Button
          kind="secondary"
          onClick={() => {
            setAttempt((n) => n + 1);
            setAnswers([]);
            setIndex(0);
            setPhase('read');
          }}
        >
          Go through it again
        </Button>
      </div>
    </div>
  );
}
