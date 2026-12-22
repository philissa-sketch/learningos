import { NovaMessage } from '../Mentor/NovaMessage.jsx';
import { GlossaryText } from '../Mentor/GlossaryText.jsx';
import { STRUGGLE_ACCURACY } from '../../engine/lessonScoring.js';
import { activePacing, passMarkLabel } from '../../engine/learnerPacing.js';

/**
 * RETEACH BEFORE A RETRY. (Dec 20, 2026.)
 *
 * The parent chose: when he scores under 80%, a retry starts with the
 * teaching again and the questions he missed, right answer and why, before
 * "Try again". Retaking a test with no reteach repeats the same mistakes.
 *
 * Reads only what every lesson already has: the beats' teaching text and
 * worked examples (or the older single briefing), and each question's own
 * answer and explanation. No new content has to be written per lesson.
 */
export function correctAnswerText(q) {
  if (!q) return '';
  if (q.type === 'choice' && Array.isArray(q.choices)) return String(q.choices[q.answer] ?? '');
  return q.answer == null ? '' : String(q.answer);
}

export function ReteachPanel({ lesson, progress, onReady, onExit }) {
  const glossary = lesson.novaIntro?.glossary;
  const beats = lesson.novaIntro?.beats || [];
  const legacySteps = !beats.length && lesson.novaIntro
    ? lesson.novaIntro.steps || [{ label: null, explanation: lesson.novaIntro.concept, example: lesson.novaIntro.example }]
    : [];
  const missedIds = new Set(progress?.lastMissed || []);
  const missed = (lesson.questions || []).filter((q) => missedIds.has(q.id));
  const best = Math.round((progress?.bestAccuracy || 0) * 100);
  const last = typeof progress?.lastAccuracy === 'number' ? Math.round(progress.lastAccuracy * 100) : best;
  const bar = Math.round(STRUGGLE_ACCURACY * 100);

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-6 sm:px-6">
      <div className="flex items-center justify-between">
        <button type="button" onClick={onExit} className="text-sm text-ink-500 hover:text-ink-100">
          ← Exit mission
        </button>
        <span className="text-sm text-ink-500">{lesson.title}</span>
      </div>

      <NovaMessage label="Before you try again" tone="brief">
        <p className="font-display text-sm font-700 text-signal-amber">Let's go over it again first</p>
        <p className="mt-2">
          Last time you scored {last}% (best {best}%). Read this once before you try again.{' '}
          {Number.isFinite(activePacing().moveOnAttempts)
            ? `${bar}% or better on ${activePacing().moveOnAttempts === 2 ? 'two' : 'three'} tries moves you on, and `
            : ''}
          {passMarkLabel()} masters it.
        </p>
      </NovaMessage>

      {(beats.length > 0 || legacySteps.length > 0) && (
        <div className="rounded-lg border border-space-700 bg-space-900 p-4">
          <p className="text-xs font-display uppercase tracking-widest text-signal-cyan">The lesson, short version</p>
          <div className="mt-2 space-y-3 text-sm text-ink-200">
            {beats.map((b, i) => (
              <div key={`b${i}`}>
                {b.label && <p className="font-display font-700 text-ink-100">{b.label}</p>}
                {b.teachingText && <p className="mt-1"><GlossaryText text={b.teachingText} terms={glossary} keyPrefix={`rt-${i}-`} /></p>}
                {b.example && <p className="mt-1 font-mono text-ink-300">{b.example}</p>}
              </div>
            ))}
            {legacySteps.map((s, i) => (
              <div key={`s${i}`}>
                {s.label && <p className="font-display font-700 text-ink-100">{s.label}</p>}
                {s.explanation && <p className="mt-1">{s.explanation}</p>}
                {s.example && <p className="mt-1 font-mono text-ink-300">{s.example}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {missed.length > 0 && (
        <div className="rounded-lg border border-signal-amber/30 bg-signal-amber/5 p-4">
          <p className="text-xs font-display uppercase tracking-widest text-signal-amber">
            What you missed last time ({missed.length})
          </p>
          <ol className="mt-2 list-decimal space-y-3 pl-5 text-sm text-ink-200">
            {missed.map((q) => (
              <li key={q.id}>
                <p>{q.prompt}</p>
                <p className="mt-1 text-signal-green">Answer: {correctAnswerText(q)}</p>
                {q.explanation && <p className="mt-1 text-ink-400">Why: {q.explanation}</p>}
              </li>
            ))}
          </ol>
          <p className="mt-2 text-[11px] text-ink-500">The test asks these in a different order, with the choices moved.</p>
        </div>
      )}

      <button
        type="button"
        onClick={onReady}
        className="w-full rounded-lg bg-signal-cyan px-4 py-2 font-display font-700 text-space-950 transition hover:brightness-110"
      >
        Try again
      </button>
    </div>
  );
}
