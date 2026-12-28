import { useMemo, useState } from 'react';
import { prepareQuestion } from '../lib/questions.js';
import { afterAnswer, dayKeyOf, reviewSession } from '../lib/review.js';
import { QuestionView } from './QuestionView.jsx';
import { Button, Empty, Heading, Panel } from './ui.jsx';

/** Every question in the school, by id, with the lesson it belongs to. */
export function questionIndex(lessons = []) {
  const map = new Map();
  for (const l of lessons) {
    for (const q of [...(l.practice || []), ...(l.check || []), ...(l.bank || [])]) if (q?.id) map.set(q.id, { q, lesson: l });
  }
  return map;
}

/**
 * Today's review: most overdue first, capped. Each answer is saved the moment
 * it is given, so closing the tab halfway loses nothing.
 */
export function ReviewScreen({ records, school, settings, reviewItems, onSaved, onDone }) {
  const index = useMemo(() => questionIndex(school.lessons), [school.lessons]);
  const today = dayKeyOf();

  // Fixed when the screen opens, so answering does not reshuffle the session.
  const [plan] = useState(() => {
    const live = reviewItems.filter((it) => index.has(it.questionId));
    const { session, waiting, dueTotal } = reviewSession(live, today, settings.reviewPerSession);
    return {
      items: session,
      prepared: session.map((it) => prepareQuestion(index.get(it.questionId).q)),
      waiting,
      dueTotal
    };
  });
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const [error, setError] = useState(null);

  if (plan.items.length === 0) {
    return (
      <div className="space-y-4">
        <Heading>Review</Heading>
        <Empty title="Nothing due today">Questions you have met come back here on their own schedule.</Empty>
        <Button onClick={onDone}>Back to the path</Button>
      </div>
    );
  }

  if (at >= plan.items.length) {
    return (
      <div className="space-y-4">
        <Heading>Review done</Heading>
        <Panel>
          <p className="text-ink-100">
            {right} of {plan.items.length} right.
          </p>
          {plan.waiting > 0 && (
            <p className="mt-1 text-sm text-ink-500">
              {plan.waiting} more {plan.waiting === 1 ? 'is' : 'are'} due and waiting. Nothing is lost by leaving them for
              next time.
            </p>
          )}
        </Panel>
        {error && <p className="text-sm text-signal-red">Some answers could not be saved: {error}</p>}
        <Button onClick={onDone}>Back to the path</Button>
      </div>
    );
  }

  const item = plan.items[at];
  const { lesson } = index.get(item.questionId);
  return (
    <div className="space-y-4">
      <Heading sub={`From “${lesson.title}”`}>
        Review {at + 1} of {plan.items.length}
      </Heading>
      <QuestionView
        key={item.questionId}
        question={plan.prepared[at]}
        settings={settings}
        showFeedback
        onAnswered={async ({ correct }) => {
          if (correct) setRight((n) => n + 1);
          try {
            await records.saveReviewItems([{ ...afterAnswer(item, item.questionId, correct, today, settings.reviewIntervals), lessonId: lesson.id }]);
            await onSaved?.();
          } catch (e) {
            setError(String(e?.message || e));
          }
        }}
        onNext={() => setAt((n) => n + 1)}
      />
    </div>
  );
}
