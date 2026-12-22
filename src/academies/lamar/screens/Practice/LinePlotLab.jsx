import { useMemo, useState } from 'react';
import { useAppStore } from '../../../../store/useAppStore.js';
import { todayDateStr } from '../../../../lib/scheduler.js';
import { checkAnswer, linePlotQuestions, tally, weeklyCounts } from '../../../../lib/linePlot.js';

/**
 * LINE PLOT LAB (Dec 22, 2026) — Mission Control audit fix 6.
 *
 * A line plot of his OWN weeks: workouts or garden visits per week over the
 * last 12 weeks, drawn as X marks over a number line. Five questions about
 * it, each answered with a number and checked against the same counts that
 * are drawn. The set is saved (see saveLinePlotSet) so it shows in his file.
 */
function Plot({ values, label }) {
  const rows = tally(values);
  const maxTimes = Math.max(1, ...rows.map((r) => r.times));
  const step = 44;
  const w = Math.max(rows.length * step + 40, 260);
  const h = maxTimes * 22 + 70;
  const base = h - 40;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-xl" role="img" aria-label={`Line plot: ${label}`}>
      <line x1="20" x2={w - 20} y1={base} y2={base} stroke="currentColor" strokeWidth="2" />
      {rows.map((r, i) => {
        const x = 40 + i * step;
        return (
          <g key={r.value}>
            <line x1={x} x2={x} y1={base - 5} y2={base + 5} stroke="currentColor" strokeWidth="2" />
            <text x={x} y={base + 22} textAnchor="middle" fontSize="14" fill="currentColor">{r.value}</text>
            {Array.from({ length: r.times }).map((_, k) => (
              <text key={k} x={x} y={base - 12 - k * 22} textAnchor="middle" fontSize="18" fontWeight="700" fill="currentColor">×</text>
            ))}
          </g>
        );
      })}
      <text x={w / 2} y={h - 4} textAnchor="middle" fontSize="12" fill="currentColor">{label}</text>
    </svg>
  );
}

export function LinePlotLab({ onExit }) {
  const peWorkoutLog = useAppStore((s) => s.peWorkoutLog) || [];
  const gardenLog = useAppStore((s) => s.gardenLog) || [];
  const saveLinePlotSet = useAppStore((s) => s.saveLinePlotSet);
  const today = todayDateStr();

  const data = useMemo(() => {
    const sets = [
      { id: 'pe-workouts', unit: 'workouts', label: 'Workouts per week (last 12 weeks)', values: weeklyCounts(peWorkoutLog.map((r) => r.date), today).map((x) => x.count) },
      { id: 'garden-visits', unit: 'garden entries', label: 'Garden log entries per week (last 12 weeks)', values: weeklyCounts(gardenLog.map((r) => r.date), today).map((x) => x.count) }
    ].filter((s) => s.values.some((v) => v > 0));
    if (!sets.length) return null;
    const pick = sets[Number(today.slice(-2)) % sets.length];
    return { ...pick, questions: linePlotQuestions(pick.values, pick.unit) };
  }, [peWorkoutLog, gardenLog, today]);

  const [typed, setTyped] = useState({});
  const [checked, setChecked] = useState(false);
  const [saved, setSaved] = useState(null);

  if (!data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-6 text-sm text-ink-300">
        No workouts or garden entries in the last 12 weeks yet, so there is nothing to plot.
      </div>
    );
  }

  const results = data.questions.map((q) => ({ itemId: q.id, typed: typed[q.id] ?? '', correct: checkAnswer(q, typed[q.id]) }));
  const allTyped = data.questions.every((q) => String(typed[q.id] ?? '').trim() !== '');

  const finish = async () => {
    setChecked(true);
    setSaved(await saveLinePlotSet({ dataset: data.id, values: data.values, results }));
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-6 sm:px-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-display uppercase tracking-widest text-ink-500">Math practice</p>
          <h2 className="mt-1 font-display text-2xl font-700 text-ink-100">Line plot lab</h2>
          <p className="mt-1 text-sm text-ink-300">
            This plot is made from your own record. Each × is one week. It sits over the number of {data.unit} you had that week.
          </p>
        </div>
        {onExit && (
          <button type="button" onClick={onExit} className="flex-none rounded-lg border border-space-600 px-3 py-1.5 text-xs font-display font-600 text-ink-300 hover:text-ink-100">
            Back
          </button>
        )}
      </div>

      <section className="rounded-xl bg-space-800 p-4 text-ink-100 shadow-panel">
        <Plot values={data.values} label={data.label} />
      </section>

      <section className="space-y-3 rounded-xl bg-space-800 p-4 shadow-panel">
        {data.questions.map((q, i) => {
          const r = results[i];
          return (
            <div key={q.id}>
              <p className="text-sm text-ink-100">{i + 1}. {q.prompt}</p>
              <div className="mt-1 flex items-center gap-3">
                <input
                  type="number"
                  inputMode="numeric"
                  value={typed[q.id] ?? ''}
                  disabled={checked}
                  onChange={(e) => setTyped((t) => ({ ...t, [q.id]: e.target.value }))}
                  className="w-28 rounded-lg border border-space-600 bg-space-900 px-3 py-1.5 text-ink-100"
                />
                {checked && (r.correct
                  ? <span className="text-sm text-signal-green">Right</span>
                  : <span className="text-sm text-signal-amber">The answer is {q.answer}. Check the plot again and count.</span>)}
              </div>
            </div>
          );
        })}
        {!checked ? (
          <button type="button" onClick={finish} disabled={!allTyped}
            className="rounded-lg bg-signal-cyan px-4 py-2 font-display text-sm font-700 text-space-950 disabled:opacity-50">
            Check my answers
          </button>
        ) : (
          <p className="text-sm text-ink-200">
            {results.filter((r) => r.correct).length} of {results.length} right{saved?.xpEarned ? ` · +${saved.xpEarned} XP` : ''}.
          </p>
        )}
      </section>
    </div>
  );
}
