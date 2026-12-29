import { useAppStore } from '../../store/useAppStore.js';
import { materialsForWeek } from '../../lib/materialsList.js';

// Dec 28 2026 (owner): the Sunday materials list for Mom — what each course's
// coming week of hands-on work needs. See lib/materialsList.js.
export function MaterialsPanel() {
  const lessonReads = useAppStore((s) => s.lessonReads);
  useAppStore((s) => s.attempts);
  const attemptsByTest = useAppStore.getState().attemptsByTest();
  const list = materialsForWeek({ lessonReads, attemptsByTest });

  return (
    <section className="panel px-5 py-5" data-materials>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-lg text-ink-900">This week’s materials</h2>
        <button
          type="button"
          onClick={() => window.print()}
          className="print-hide rounded-full border border-cream-300 bg-white px-3 py-1 text-xs font-700 text-ink-700"
        >
          Print
        </button>
      </div>
      <p className="mt-1 text-xs text-ink-700">
        Look at this on Sunday. It is what her hands-on work needs for the week she is up to in each course, and
        anything to do ahead of time.
      </p>
      {list.length === 0 && <p className="mt-3 text-sm text-ink-700">Nothing to get ready right now.</p>}
      {list.map((c) => (
        <div key={c.course} className="mt-4">
          <p className="label-caps">
            {c.emoji} {c.label} · Week {c.week.n}: {c.week.title}
          </p>
          <ul className="mt-2 space-y-2">
            {c.items.map((it) => (
              <li key={it.lessonId} className="rounded-petal border border-cream-300 bg-white px-3.5 py-2.5 text-sm">
                <p className="font-700 text-ink-900">{it.title}</p>
                {it.prep && <p className="mt-0.5 text-xs text-ink-700">Ahead of time: {it.prep}</p>}
                {it.needs.length > 0 && <p className="mt-0.5 text-xs text-ink-700">Needs: {it.needs.join(', ')}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default MaterialsPanel;
