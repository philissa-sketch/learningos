import { useAppStore } from '../../store/useAppStore.js';
import { academyContent } from '../../content/academyContent.js';
import { strugglingLessons } from '../../engine/lessonScoring.js';
import { formatShortDate, parseDateStr } from '../../lib/scheduler.js';
import { learnerWord } from '../../lib/schoolWords.js';

/**
 * STRUGGLING NOW. (Dec 20, 2026.)
 *
 * The parent asked for the app to adapt when a learner struggles, and to be
 * told. This lists every lesson tried and still under 80%: subject, lesson,
 * tries, best and last score, and when. "Review first" means two or more
 * tries, so his Today row is already putting a short drill ahead of the
 * retry. Nothing here is a button: it is what to ask about at dinner.
 */
export function StrugglingNowCard() {
  const lessonProgress = useAppStore((s) => s.lessonProgress);
  const content = academyContent();
  const allLessons = content.lessons?.allLessons || [];
  const labels = content.subjects?.SUBJECT_LABELS || {};
  const rows = strugglingLessons(allLessons, lessonProgress);
  const pct = (v) => (v == null ? '—' : `${Math.round(v * 100)}%`);

  return (
    <div className="rounded-xl border border-signal-amber/30 bg-space-800 p-5 shadow-panel">
      <p className="text-xs font-display uppercase tracking-widest text-signal-amber">
        Struggling now{rows.length ? ` · ${rows.length}` : ''}
      </p>
      {rows.length === 0 ? (
        <p className="mt-2 text-sm text-ink-300">Nothing under 80% right now.</p>
      ) : (
        <>
          <p className="mt-1 text-xs text-ink-500">
            Lessons {learnerWord()} has tried and is still under 80% on. Each one reteaches before the next try.
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-ink-500">
                <tr>
                  <th className="py-1 pr-2 font-normal">Subject</th>
                  <th className="py-1 pr-2 font-normal">Lesson</th>
                  <th className="py-1 pr-2 font-normal">Tries</th>
                  <th className="py-1 pr-2 font-normal">Best</th>
                  <th className="py-1 pr-2 font-normal">Last</th>
                  <th className="py-1 pr-2 font-normal">Since</th>
                  <th className="py-1 font-normal"></th>
                </tr>
              </thead>
              <tbody className="text-ink-200">
                {rows.map((r) => (
                  <tr key={r.lesson.id} className="border-t border-space-700">
                    <td className="py-1.5 pr-2">{labels[r.lesson.subject] || r.lesson.subject}</td>
                    <td className="py-1.5 pr-2">{r.lesson.title}</td>
                    <td className="py-1.5 pr-2">{r.attempts}</td>
                    <td className="py-1.5 pr-2">{pct(r.best)}</td>
                    <td className="py-1.5 pr-2">{pct(r.last)}</td>
                    <td className="py-1.5 pr-2">{r.lastDate ? formatShortDate(parseDateStr(r.lastDate)) : '—'}</td>
                    <td className="py-1.5 text-signal-amber">{r.struggling ? 'Review first' : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
