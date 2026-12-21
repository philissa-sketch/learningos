import { useEffect, useRef } from 'react';
import { retakeGarden, gardenView, PLOT_LOOK } from '../../lib/retakeGarden.js';
import { weekById } from '../../config/assessment.js';

/**
 * Her re-take garden bed (Dec 4 2026) — sits on
 * Friday's Catch-Up. Every test she has to come back to is a plot: bare soil
 * for one not sat yet, a wilted flower for one waiting on a re-take, and a
 * flower in bloom for each one she re-took and passed. lib/retakeGarden.js
 * decides which; this only draws it.
 *
 * A plot that has just bloomed since she last looked at the bed gets a little
 * grow animation (remembered in localStorage, nothing saved in her record).
 */
const SEEN_KEY = 'pp-retake-garden-blooms';

function titleOf(testId, latest) {
  const w = weekById(testId);
  if (w) return `Week ${w.n}: ${w.title}`;
  return latest?.title || testId;
}

export function RetakeGarden({ attemptsByTest, owedTestIds, onOpen }) {
  const { plots, counts } = retakeGarden({ attemptsByTest, owedTestIds, titleOf });
  // Every flower, and at most a handful of waiting plots (lib/retakeGarden.js).
  const { visible, hiddenWaiting } = gardenView(plots);
  const bed = useRef(null);

  useEffect(() => {
    let seen = [];
    try {
      seen = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]');
    } catch {
      seen = [];
    }
    const blooms = plots.filter((p) => p.state === 'bloom').map((p) => p.testId);
    const fresh = blooms.filter((id) => !seen.includes(id));
    for (const id of fresh) {
      const el = bed.current?.querySelector(`[data-plot="${CSS.escape(id)}"] [data-flower]`);
      el?.animate?.(
        [
          { transform: 'scale(0.1) translateY(20px)', opacity: 0 },
          { transform: 'scale(1.3) translateY(-4px)', opacity: 1, offset: 0.7 },
          { transform: 'scale(1) translateY(0)', opacity: 1 }
        ],
        { duration: 1200, delay: 300, easing: 'ease-out', fill: 'backwards' }
      );
    }
    try {
      localStorage.setItem(SEEN_KEY, JSON.stringify(blooms));
    } catch {
      /* private mode: no animation memory, no harm */
    }
  }, [plots.map((p) => p.testId + p.state).join('|')]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!plots.length) return null;

  const waiting = counts.wilted + counts.empty;
  return (
    <section className="mt-6 rounded-petal border-2 border-sage-500/50 bg-sage-300/10 px-5 py-5" data-retake-garden>
      <h2 className="font-display text-xl text-ink-900">🪴 My re-take garden</h2>
      <p className="mt-1 text-xs text-ink-700">
        {counts.bloom > 0
          ? `${counts.bloom} ${counts.bloom === 1 ? 'flower has' : 'flowers have'} bloomed — every one is a test you came back to and passed.`
          : 'Every test you come back to and pass grows a flower here.'}
        {waiting > 0 ? ` ${waiting} ${waiting === 1 ? 'plot is' : 'plots are'} still waiting.` : ''}
      </p>
      <div
        ref={bed}
        className="mt-4 grid grid-cols-3 gap-2 rounded-petal border-4 border-[#8b6a4a] bg-[#6f4e37] p-2 sm:grid-cols-4"
      >
        {visible.map((p) => {
          const look = PLOT_LOOK[p.state];
          return (
            <button
              key={p.testId}
              type="button"
              data-plot={p.testId}
              data-state={p.state}
              onClick={() => onOpen?.(p)}
              title={`${p.title} — ${look.word}`}
              className={`flex flex-col items-center rounded-lg px-1.5 py-2 text-center ${
                p.state === 'bloom' ? 'bg-[#7d5a40]' : 'bg-[#5e412d]'
              } hover:ring-2 hover:ring-gold-300`}
            >
              <span data-flower className={`text-3xl leading-none ${p.state === 'wilted' ? 'opacity-80' : ''}`}>
                {look.icon}
              </span>
              <span className="mt-1 line-clamp-2 text-[0.62rem] font-700 leading-tight text-cream-100">{p.title}</span>
              <span className="text-[0.58rem] text-cream-200">
                {p.state === 'empty' ? 'not sat yet' : `try ${p.tries}${p.best != null ? ` · best ${p.best}%` : ''}`}
              </span>
              {p.scores?.length > 0 && (
                <span data-scores className="tnum text-[0.6rem] font-700 text-cream-100">
                  {p.scores.map((n) => `${n}%`).join(' → ')}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {hiddenWaiting > 0 && (
        <p className="mt-2 text-xs text-ink-700" data-garden-more>
          + {hiddenWaiting} more {hiddenWaiting === 1 ? 'plot is' : 'plots are'} still waiting.
        </p>
      )}
      <p className="mt-2 text-[0.68rem] text-ink-500">
        🟫 ready to plant · 🥀 waiting for a re-take · 🌷 re-taken and passed · 🌱 resting
      </p>
    </section>
  );
}

export default RetakeGarden;
