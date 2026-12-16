import { useState } from 'react';
import { gradeAnswer } from '../lib/questions.js';
import { Button, Panel } from './ui.jsx';

/**
 * One prepared question, answered once.
 *
 * `showFeedback` true: the learner sees right/wrong and why straight away
 * (practice and review). False: the answer is taken and the screen moves on
 * (a scored check, whose feedback comes all together at the end).
 *
 * Calls onAnswered({ correct, answer }) exactly once.
 */
export function QuestionView({ question, settings, showFeedback = true, onAnswered, onNext }) {
  const [picked, setPicked] = useState(null);
  const [text, setText] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [covered, setCovered] = useState([]);
  const [result, setResult] = useState(null);

  const submitChoice = () => {
    const correct = gradeAnswer(question, picked, settings);
    const outcome = { correct, answer: picked };
    setResult(outcome);
    onAnswered?.(outcome);
    if (!showFeedback) onNext?.();
  };

  const submitWritten = () => {
    const answer = { text, covered };
    const correct = gradeAnswer(question, answer, settings);
    const outcome = { correct, answer };
    setResult(outcome);
    onAnswered?.(outcome);
    if (!showFeedback) onNext?.();
  };

  const toggle = (i) => setCovered((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));

  return (
    <Panel>
      {question.scenario && (
        <p className="mb-3 whitespace-pre-line rounded border border-space-700 bg-space-900 p-3 text-sm text-ink-300">
          {question.scenario}
        </p>
      )}
      {question.image && (
        <figure className="mb-3">
          <img src={question.image} alt={question.caption || 'Document to identify'} className="max-h-[28rem] w-full rounded border border-space-700 object-contain" />
          {question.caption && <figcaption className="mt-1 text-xs text-ink-500">{question.caption}</figcaption>}
        </figure>
      )}
      <p className="font-semibold text-ink-100">{question.prompt}</p>

      {question.kind === 'choice' && (
        <div className="mt-3 space-y-2">
          {question.choices.map((choice, i) => {
            const isPicked = picked === i;
            const showRight = result && showFeedback && i === question.answer;
            const showWrong = result && showFeedback && isPicked && !result.correct;
            return (
              <button
                key={i}
                type="button"
                disabled={Boolean(result)}
                onClick={() => setPicked(i)}
                className={`block w-full rounded-lg border px-3 py-2 text-left text-sm transition ${
                  showRight
                    ? 'border-signal-green bg-signal-green/10 text-ink-100'
                    : showWrong
                      ? 'border-signal-red bg-signal-red/10 text-ink-100'
                      : isPicked
                        ? 'border-signal-cyan bg-signal-cyan/10 text-ink-100'
                        : 'border-space-700 bg-space-900 text-ink-300 hover:border-signal-cyan/50'
                }`}
              >
                {choice}
              </button>
            );
          })}
          {!result && (
            <Button onClick={submitChoice} disabled={picked === null}>
              Check answer
            </Button>
          )}
          {result && showFeedback && (
            <div className="space-y-2 text-sm">
              <p className={result.correct ? 'text-signal-green' : 'text-signal-red'}>
                {result.correct ? 'Right.' : 'Not quite.'}
              </p>
              {!result.correct && question.choiceFeedback?.[picked] && (
                <p className="text-ink-300">{question.choiceFeedback[picked]}</p>
              )}
              <p className="text-ink-300">{question.explanation}</p>
              <Button onClick={onNext}>Next</Button>
            </div>
          )}
        </div>
      )}

      {question.kind === 'written' && (
        <div className="mt-3 space-y-3">
          <textarea
            value={text}
            disabled={revealed}
            onChange={(e) => setText(e.target.value)}
            rows={5}
            placeholder="Write your answer the way you would say it to the client."
            className="w-full rounded-lg border border-space-700 bg-space-900 p-3 text-sm text-ink-100"
          />
          {!revealed && (
            <Button onClick={() => setRevealed(true)} disabled={text.trim().length === 0}>
              Compare with the model answer
            </Button>
          )}
          {revealed && (
            <div className="space-y-3">
              <div className="rounded border border-space-700 bg-space-900 p-3">
                <p className="text-xs uppercase tracking-wide text-ink-500">Model answer</p>
                <p className="mt-1 whitespace-pre-line text-sm text-ink-100">{question.modelAnswer}</p>
              </div>
              <div>
                <p className="text-sm text-ink-300">Tick each point your answer covered — honestly:</p>
                <div className="mt-2 space-y-1">
                  {question.keyPoints.map((point, i) => (
                    <label key={i} className="flex items-start gap-2 text-sm text-ink-100">
                      <input type="checkbox" disabled={Boolean(result)} checked={covered.includes(i)} onChange={() => toggle(i)} className="mt-1" />
                      <span>{point}</span>
                    </label>
                  ))}
                </div>
              </div>
              {!result && <Button onClick={submitWritten}>Done checking</Button>}
              {result && showFeedback && (
                <div className="space-y-2 text-sm">
                  <p className={result.correct ? 'text-signal-green' : 'text-signal-red'}>
                    {result.correct
                      ? 'Enough of the key points — counted as right.'
                      : 'Some key points missing — this one comes back for review.'}
                  </p>
                  <Button onClick={onNext}>Next</Button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </Panel>
  );
}
