import { useMemo, useState } from 'react';
import { guardianWord } from '../../lib/schoolWords.js';
import { useAppStore } from '../../store/useAppStore.js';

/**
 * WHAT CAME BACK ON HIS WRITING. (Dec 28, 2026.)
 *
 * The parent writes a note on a journal entry under the heading "tell him the
 * one thing to fix", and no screen of his ever showed it. This is that screen:
 * every graded entry, newest first, with the letter, the note and his own
 * words to read the note against.
 *
 * Only `gradeNote` is shown. `review` carries comments meant for the grown-up
 * and must never be rendered here. scripts/verify-writing-notes.mjs holds that.
 */

const SHOWN_AT_FIRST = 5;

const RUBRIC_LABELS = [
  ['structure', 'Structure'],
  ['clarity', 'Clarity'],
  ['detail', 'Detail'],
  ['mechanics', 'Mechanics']
];

const GRADE_STYLE = {
  A: 'border-signal-green/40 bg-signal-green/10 text-signal-green',
  B: 'border-signal-cyan/40 bg-signal-cyan/10 text-signal-cyan',
  C: 'border-signal-amber/40 bg-signal-amber/10 text-signal-amber',
  D: 'border-signal-amber/40 bg-signal-amber/10 text-signal-amber',
  F: 'border-signal-red/40 bg-signal-red/10 text-signal-red'
};

function formatWhen(iso) {
  const d = new Date(iso || '');
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function WritingFeedbackCard({ titleFor }) {
  const writingEntries = useAppStore((s) => s.writingEntries);
  const [openId, setOpenId] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const graded = useMemo(
    () =>
      (writingEntries || [])
        .filter((e) => e.grade)
        .sort(
          (a, b) =>
            String(b.gradedAt || '').localeCompare(String(a.gradedAt || '')) ||
            String(b.completedAt || '').localeCompare(String(a.completedAt || ''))
        ),
    [writingEntries]
  );

  if (graded.length === 0) return null;

  const shown = showAll ? graded : graded.slice(0, SHOWN_AT_FIRST);

  return (
    <div className="rounded-xl border border-space-700 bg-space-900 p-4">
      <p className="text-[10px] font-display uppercase tracking-widest text-signal-cyan">
        Your graded writing and what {guardianWord()} said
      </p>
      <div className="mt-2 space-y-2">
        {shown.map((e) => {
          const open = openId === e.id;
          const letter = String(e.grade).charAt(0).toUpperCase();
          return (
            <div key={e.id} className="rounded-lg border border-space-700 bg-space-800 px-3 py-2">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenId(open ? null : e.id)}
                className="flex w-full items-start justify-between gap-3 text-left"
              >
                <span className="min-w-0">
                  <span className="block font-display text-sm font-700 text-ink-100">
                    {titleFor(e.promptId)}
                  </span>
                  <span className="block text-xs text-ink-500">
                    Turned in {formatWhen(e.completedAt)} · {open ? 'hide what you wrote' : 'read what you wrote'}
                  </span>
                </span>
                <span
                  className={
                    'flex-none rounded-full border px-2 py-0.5 font-display text-xs font-700 ' +
                    (GRADE_STYLE[letter] || 'border-space-600 text-ink-300')
                  }
                >
                  {e.grade}
                </span>
              </button>

              {/* Shown without a tap: a reply behind a tap goes unread. */}
              {e.gradeNote && (
                <p className="mt-2 rounded-md border border-signal-green/30 bg-signal-green/5 px-2 py-1.5 text-sm text-signal-green">
                  {e.gradeNote}
                </p>
              )}

              {open && (
                <div className="mt-2 border-t border-space-700 pt-2">
                  {e.rubric && (
                    <p className="mb-2 text-xs text-ink-400">
                      {RUBRIC_LABELS.filter(([id]) => e.rubric[id])
                        .map(([id, label]) => `${label} ${e.rubric[id]} of 4`)
                        .join(' · ')}
                    </p>
                  )}
                  <p className="max-h-72 overflow-y-auto whitespace-pre-wrap text-sm text-ink-300">{e.missing && !e.text ? "Not turned in by the deadline." : e.text}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {graded.length > SHOWN_AT_FIRST && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="mt-3 text-xs font-display text-signal-cyan underline underline-offset-2 hover:brightness-125"
        >
          {showAll ? 'Show the newest 5' : `Show all ${graded.length}`}
        </button>
      )}
    </div>
  );
}
