import { useEffect, useState } from 'react';
import { prepareQuestion } from '../lib/questions.js';
import { afterAnswer, dayKeyOf } from '../lib/review.js';
import { pickMixed } from '../lib/today.js';
import { QuestionView } from './QuestionView.jsx';
import { Button, Empty, Heading, Panel } from './ui.jsx';

/**
 * The weekly mixed review: questions from across one part, interleaved, the way
 * the real exam asks them. Each answer also moves that question on the spaced
 * review schedule, and is saved the moment it is given. The score is kept so
 * the home screen can show the trend.
 */
export function MixedScreen({ records, school, settings, reviewItems, history = [], onSaved, onDone }) {
  const today = dayKeyOf();
  const reviewById = new Map(reviewItems.map((r) => [r.questionId, r]));
  const label = school.today?.mixed?.label || 'Mixed review';

  // Fixed when the screen opens, so answering does not reshuffle the set.
  const [plan] = useState(() => {
    const picked = pickMixed({ school, reviewItems, dayKey: today });
    return { picked, prepared: picked.map((p) => prepareQuestion(p.q)) };
  });
  const [earlier] = useState(() => history.slice(-4));
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(false);
  const finished = plan.picked.length > 0 && at >= plan.picked.length;

  // Keep the score once, when the last answer is in.
  useEffect(() => {
    if (!finished || saved) return;
    setSaved(true);
    records
      .addMixedResult({ on: today, right, total: plan.picked.length, at: new Date().toISOString() })
      .then(() => onSaved?.())
      .catch((e) => setError(String(e?.message || e)));
  }, [finished]);

  if (plan.picked.length === 0) {
    return (
      <div className="space-y-4">
        <Heading>{label}</Heading>
        <Empty title="No questions to mix yet">This part has no questions yet.</Empty>
        <Button onClick={onDone}>Back</Button>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="space-y-4">
        <Heading>{label}: done</Heading>
        <Panel>
          <p className="text-ink-100">
            {right} of {plan.picked.length} right ({Math.round((right / plan.picked.length) * 100)}%).
          </p>
          {earlier.length > 0 && (
            <p className="mt-1 text-sm text-ink-500">Earlier weeks: {earlier.map((h) => `${h.right}/${h.total}`).join(', ')}</p>
          )}
          <p className="mt-2 text-sm text-ink-300">
            Missed questions come back in Review tomorrow. Compare this score with the IRS sample questions now and then: if this one runs well ahead, these questions are too easy.
          </p>
        </Panel>
        {error && <p className="text-sm text-signal-red">The score could not be saved: {error}</p>}
        <Button onClick={onDone}>Back to today</Button>
      </div>
    );
  }

  const { q, lesson } = plan.picked[at];
  return (
    <div className="space-y-4">
      <Heading sub={`From “${lesson.title}”`}>
        {label}: {at + 1} of {plan.picked.length}
      </Heading>
      <QuestionView
        key={q.id}
        question={plan.prepared[at]}
        settings={settings}
        showFeedback
        onAnswered={async ({ correct }) => {
          if (correct) setRight((n) => n + 1);
          try {
            const item = reviewById.get(q.id);
            await records.saveReviewItems([{ ...afterAnswer(item, q.id, correct, today, settings.reviewIntervals), lessonId: lesson.id }]);
          } catch (e) {
            setError(String(e?.message || e));
          }
        }}
        onNext={() => setAt((n) => n + 1)}
      />
    </div>
  );
}
