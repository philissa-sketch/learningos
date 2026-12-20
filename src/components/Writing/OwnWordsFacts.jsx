import { ownWordsFacts } from '../../lib/ownWords.js';

/**
 * What her grading screen says about whether the words are his. (Dec 20, 2026.)
 * Facts only: typing time, pastes refused, and any AI-page leftovers in the
 * text. Silent when there is nothing to say. See lib/ownWords.js.
 */
export function OwnWordsFacts({ text, typingMs = null, pasteBlocked = null, className = '' }) {
  const f = ownWordsFacts({ text, typingMs, pasteBlocked });
  const lines = [];
  if (f.minutes !== null) {
    lines.push({
      warn: f.tooFast,
      text: f.tooFast
        ? `Typed for ${f.minutes} min for ${f.words} words. That is faster than anyone composes, so check that these are his words.`
        : `Typed for about ${f.minutes} min (${f.wpm} words a minute)`
    });
  }
  if (f.pasteBlocked > 0) {
    lines.push({ warn: true, text: `Tried to paste ${f.pasteBlocked} ${f.pasteBlocked === 1 ? 'time' : 'times'} (blocked)` });
  }
  if (f.tells.length > 0) {
    lines.push({ warn: true, text: `Looks copied from an AI page: ${f.tells.join(', ')}` });
  }
  if (!lines.length) return null;
  return (
    <div className={className}>
      {lines.map((l) => (
        <p key={l.text} className={'text-xs ' + (l.warn ? 'text-signal-amber' : 'text-ink-600')}>
          {l.warn ? '⚠ ' : ''}{l.text}
        </p>
      ))}
    </div>
  );
}
