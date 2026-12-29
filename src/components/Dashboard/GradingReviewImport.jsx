import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore.js';
import { isReviewFile } from '../../lib/gradingReview.js';
import { isProgressReportFile } from '../../lib/progressReport.js';
import { runAutoBackup } from '../../lib/autoBackup.js';
import { downloadFullBackup } from '../../lib/fullBackup.js';

async function backUpFirst() {
  const auto = await runAutoBackup({ force: true });
  if (auto?.ok) return true;
  try { await downloadFullBackup(); return true; } catch { return false; }
}

/**
 * IMPORT THE WEEKLY GRADING REVIEW (Dec 20, 2026).
 * Pick the grading-review file Claude made from his export. Each review shows
 * beside his work on the grading screen; nothing is graded until she saves.
 */
export function GradingReviewImport() {
  const importGradingReview = useAppStore((s) => s.importGradingReview);
  const sendProgressReport = useAppStore((s) => s.sendProgressReport);
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  async function onPick(e) {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    setBusy(true);
    setMessage(null);
    try {
      const data = JSON.parse(await f.text());
      // Dec 21, 2026: the same button takes a progress report for him.
      if (isProgressReportFile(data)) {
        const r = await sendProgressReport(data);
        setMessage({
          warn: r !== 'sent',
          text: r === 'sent'
            ? 'Report sent. It is on his Progress page and in his messages once his computer has your file.'
            : r === 'already' ? 'That report was already sent.' : 'That report file could not be read.'
        });
        return;
      }
      if (!isReviewFile(data)) {
        setMessage({ warn: true, text: 'That is not a grading review file. Look for one named grading-review-….json.' });
        return;
      }
      if (!(await backUpFirst())) {
        setMessage({ warn: true, text: 'Could not make a backup first, so nothing was imported. Try again after Storage Safety > Download a full backup.' });
        return;
      }
      const r = await importGradingReview(data);
      const extra = [
        r.missingGraded ? `${r.missingGraded} missing Journal piece${r.missingGraded === 1 ? '' : 's'} graded F` : null,
        r.turnedIn ? `${r.turnedIn} marked missing but turned in on this computer (left alone)` : null,
        r.alreadyGraded ? `${r.alreadyGraded} already graded (left alone)` : null,
        r.notFound ? `${r.notFound} not on this computer yet (import his progress file first)` : null
      ].filter(Boolean).join(' · ');
      setMessage({ warn: r.attached === 0 && !r.missingGraded, text: `${r.attached} grades entered${r.reopened ? `, ${r.reopened} late assignments reopened for him` : ''} (a backup was made first). Each one keeps the reason; you can change any grade the usual way.${extra ? ' ' + extra + '.' : ''}` });
    } catch {
      setMessage({ warn: true, text: 'That file could not be read.' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-3 rounded-lg border border-signal-cyan/30 bg-signal-cyan/5 px-3 py-2">
      <p className="text-xs font-display text-signal-cyan">Weekly grading review</p>
      <p className="mt-0.5 text-[11px] text-ink-400">
        Claude's grades for his ungraded work, including whether it is right about the subject. Importing
        enters the grades and his notes. Work you already graded is never changed. A progress report file
        goes here too, and shows on his Progress page.
      </p>
      <label className="mt-1.5 inline-block cursor-pointer rounded-md border border-signal-cyan/50 px-2.5 py-1 text-xs font-display text-signal-cyan hover:bg-signal-cyan/10">
        {busy ? 'Entering grades…' : 'Import grading review'}
        <input type="file" accept=".json,application/json" className="hidden" onChange={onPick} disabled={busy} />
      </label>
      {message && <p className={'mt-1 text-[11px] ' + (message.warn ? 'text-signal-amber' : 'text-signal-green')}>{message.text}</p>}
    </div>
  );
}

const ACCURACY = { 1: 'Mostly wrong or off topic', 2: 'Some errors', 3: 'Mostly right', 4: 'Accurate' };

/** The review beside one piece of work. */
export function ReviewBox({ review, onUse = null, useLabel = 'Use these' }) {
  if (!review) return null;
  return (
    <div className="rounded-md border border-signal-green/40 bg-signal-green/5 px-2 py-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-display text-signal-green">
          {review.reopen ? 'Weekly review: reopened as late work' : `Weekly review: ${review.letter}`}{Number.isFinite(review.percent) ? ` (${review.percent}%)` : ''}
          {review.accuracy ? ` · Subject: ${ACCURACY[review.accuracy]}` : ''}
        </p>
        {onUse && (
          <button type="button" onClick={onUse}
            className="rounded border border-signal-green/50 px-2 py-0.5 text-[11px] font-display text-signal-green hover:bg-signal-green/10">
            {useLabel}
          </button>
        )}
      </div>
      {review.accuracyNote && <p className="mt-0.5 text-[11px] text-ink-300"><span className="text-ink-500">Subject: </span>{review.accuracyNote}</p>}
      {review.comment && <p className="mt-0.5 text-[11px] text-ink-300"><span className="text-ink-500">For you: </span>{review.comment}</p>}
      {review.noteForHim && <p className="mt-0.5 text-[11px] text-ink-300"><span className="text-ink-500">Suggested note for him: </span>{review.noteForHim}</p>}
    </div>
  );
}
