import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore.js';
import { academyContent } from '../../content/academyContent.js';
import { gradeLabel } from '../../lib/diagnosticPlacement.js';

/**
 * =============================================================================
 * PLACEMENT DIAGNOSTIC — where he is, per strand.
 * =============================================================================
 *
 * Built Nov 30, 2026 after the parent handed over his outside Diagnostic Action
 * Plan (Aug 7, 2026): "we do something similar." That service is cancelled and nothing
 * had replaced the one thing it did that no lesson score can — tell her where
 * he actually sits in each strand, independent of what she taught him.
 *
 * ---- HE READS THIS TOO, AND THAT DECIDED THE WRITING ----
 *
 * Her words: "yes travel I want him to view it." So the result screen is
 * written for a twelve-year-old first. Three rules follow:
 *
 *   * strengths are shown BEFORE gaps, because the first thing he reads about
 *     himself sets how he reads the rest;
 *   * a band is never called a failure, a level or a grade — it is where the
 *     next lesson starts;
 *   * the mistake analysis, the misconception names and the comparison with
 *     August are HER reading, behind a toggle. Handing a child the sentence
 *     "part-to-part instead of part-to-whole" about his own work teaches him
 *     nothing and costs him something.
 *
 * Nothing here is mastery-gated and nothing pays XP — see
 * `recordDiagnosticSitting` for why a diagnostic that paid out would stop
 * measuring anything.
 */
export function DiagnosticView() {
  const diagnostics = useAppStore((s) => s.diagnostics);
  const recordDiagnosticSitting = useAppStore((s) => s.recordDiagnosticSitting);
  const available = academyContent().placement?.available || [];

  const [taking, setTaking] = useState(null);   // the diagnostic being sat
  const [flat, setFlat] = useState([]);         // flattened items
  const [at, setAt] = useState(0);
  const [responses, setResponses] = useState({});
  const [result, setResult] = useState(null);
  const [showParent, setShowParent] = useState(false);

  const begin = (d) => {
    const items = [];
    d.strands.forEach((s) => s.items.forEach((item, i) => items.push({ ...item, strandId: s.id, strandLabel: s.label, key: `${s.id}:${i}` })));
    setTaking(d); setFlat(items); setAt(0); setResponses({}); setResult(null); setShowParent(false);
  };

  const answer = (key, idx) => setResponses((r) => ({ ...r, [key]: idx }));

  const finish = async () => {
    const res = await recordDiagnosticSitting(taking, responses);
    if (res?.ok) { setResult(res.placement); setTaking(null); }
  };

  /* ---------------- taking it ---------------- */
  if (taking && flat.length) {
    const item = flat[at];
    const chosen = responses[item.key];
    const last = at === flat.length - 1;
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-space-700 bg-space-800 p-5 shadow-panel">
          <div className="flex items-center justify-between text-xs text-ink-500">
            <span>Question {at + 1} of {flat.length}</span>
            <span>{item.strandLabel}</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-space-700">
            <div className="h-full bg-signal-cyan transition-all" style={{ width: `${(at / flat.length) * 100}%` }} />
          </div>

          <fieldset className="mt-5">
            <legend className="font-display text-base font-700 text-ink-100">{item.prompt}</legend>
            <p className="mt-1 text-xs text-ink-500">
              Work it out on paper first. If you don&rsquo;t know one, skip it &mdash; a skip tells us more than a guess.
            </p>
            <div className="mt-4 space-y-2">
              {item.o.map((opt, n) => {
                const id = `${item.key}-${n}`;
                return (
                  <label
                    key={id}
                    htmlFor={id}
                    className={
                      'flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 transition-colors ' +
                      (chosen === n ? 'border-signal-cyan bg-signal-cyan/10' : 'border-space-600 bg-space-900 hover:border-space-500')
                    }
                  >
                    <input
                      type="radio" id={id} name={item.key} className="mt-1 accent-signal-cyan"
                      checked={chosen === n} onChange={() => answer(item.key, n)}
                    />
                    <span className="text-sm text-ink-200">{opt.t}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button" disabled={at === 0} onClick={() => setAt((i) => i - 1)}
              className="rounded-lg border border-space-600 px-4 py-2 text-sm font-display font-600 text-ink-300 disabled:opacity-40"
            >Back</button>
            <button
              type="button"
              onClick={() => (last ? finish() : setAt((i) => i + 1))}
              className="rounded-lg bg-signal-cyan px-4 py-2 font-display font-700 text-space-950 transition hover:brightness-110"
            >{last ? 'Finish' : 'Next'}</button>
            <button
              type="button"
              onClick={() => { setResponses((r) => { const n = { ...r }; delete n[item.key]; return n; }); last ? finish() : setAt((i) => i + 1); }}
              className="rounded-lg border border-space-600 px-4 py-2 text-sm text-ink-400"
            >Skip</button>
          </div>
          <p className="mt-3 text-xs text-ink-600">Nothing is marked until the end.</p>
        </div>
      </div>
    );
  }

  /* ---------------- the result ---------------- */
  if (result) {
    const strong = [...result.strands].sort((a, b) => (b.placedAt ?? -1) - (a.placedAt ?? -1));
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-space-700 bg-space-800 p-5 shadow-panel">
          <p className="text-xs font-display uppercase tracking-widest text-signal-cyan">Your map</p>
          <h3 className="mt-1 font-display text-lg font-700 text-ink-100">
            This isn&rsquo;t a grade. It&rsquo;s where your next lesson starts.
          </h3>
          <p className="mt-2 text-sm text-ink-300">
            You answered {result.correct} of {result.total}. Every strand below says the level you can
            already be counted on for, and the one skill that comes next.
          </p>
        </div>

        <div className="rounded-xl border border-space-700 bg-space-800 p-5 shadow-panel">
          <h4 className="font-display text-sm font-700 text-signal-green">Strongest first</h4>
          <ul className="mt-3 space-y-3">
            {strong.map((s) => (
              <li key={s.strandId} className="border-b border-space-700/60 pb-3 last:border-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display font-600 text-ink-100">{s.label}</span>
                  <span className="font-display text-sm text-signal-cyan">{s.band}</span>
                </div>
                {s.nextSkill ? (
                  <p className="mt-1 text-sm text-ink-300">
                    Next: <span className="text-ink-100">{s.nextSkill.skill}</span>{' '}
                    <span className="text-ink-500">({gradeLabel(s.nextSkill.grade)} grade)</span>
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-signal-green">You cleared every question in this one.</p>
                )}
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button" onClick={() => setShowParent((v) => !v)}
          className="rounded-lg border border-space-600 px-4 py-2 text-sm font-display font-600 text-ink-300"
        >{showParent ? 'Hide' : 'Show'} the detail for a parent</button>

        {showParent && (
          <div className="rounded-xl border border-space-700 bg-space-900 p-5">
            <h4 className="font-display text-sm font-700 text-ink-100">Every miss, and what it signals</h4>
            {result.strands.map((s) => (
              <div key={s.strandId} className="mt-4">
                <p className="font-display text-sm font-600 text-ink-200">
                  {s.label} &mdash; {s.band}
                  {s.ixlBand && <span className="text-ink-500"> &middot; Prior screening Aug 7, 2026: {s.ixlBand}</span>}
                  {s.inconsistent && <span className="text-signal-amber"> &middot; uneven answer pattern &mdash; worth re-checking</span>}
                </p>
                {s.misses.length === 0
                  ? <p className="mt-1 text-xs text-ink-500">No misses.</p>
                  : s.misses.map((m, i) => (
                    <div key={i} className="mt-2 border-l-2 border-space-700 pl-3 text-xs">
                      <p className="text-ink-300">{gradeLabel(m.grade)} &middot; {m.skill}</p>
                      <p className="mt-1 text-ink-400">{m.prompt}</p>
                      <p className="mt-1 text-signal-red">
                        Chose: {m.chose ?? 'skipped'} &middot; correct: {m.correctAnswer}
                      </p>
                      <p className="text-ink-400"><strong>Signals:</strong> {m.mistake}</p>
                      <p className="text-ink-400"><strong>Reteach:</strong> {m.reteach}</p>
                    </div>
                  ))}
              </div>
            ))}
            <p className="mt-4 text-xs text-ink-600">
              Criterion-referenced: measured against the grade each standard belongs to. No percentile and
              no grade-equivalent &mdash; those need a normed sample, and this does not have one. It does not
              replace the nationally standardized test your state asks for every three years.
            </p>
          </div>
        )}
      </div>
    );
  }

  /* ---------------- the front page ---------------- */
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-space-700 bg-space-800 p-5 shadow-panel">
        <p className="text-xs font-display uppercase tracking-widest text-signal-cyan">Placement</p>
        <h3 className="mt-1 font-display text-lg font-700 text-ink-100">Find out where you are</h3>
        <p className="mt-2 text-sm text-ink-300">
          Each subject ladders from easier to harder, so it can find the level you are actually working at
          rather than checking whether you know one grade&rsquo;s worth. Paper and pencil, no calculator, and
          nothing is marked until the end.
        </p>
      </div>

      {available.length === 0 && (
        <p className="text-sm text-ink-500">No diagnostics are set up for this school yet.</p>
      )}

      {available.map((d) => (
        <div key={d.id} className="rounded-xl border border-space-700 bg-space-800 p-5 shadow-panel">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-display font-700 text-ink-100">{d.title}</p>
              <p className="text-xs text-ink-500">
                {d.strands.length} strands &middot; {d.strands.reduce((n, s) => n + s.items.length, 0)} questions
              </p>
            </div>
            <button
              type="button" onClick={() => begin(d)}
              className="rounded-lg bg-signal-cyan px-4 py-2 font-display font-700 text-space-950 transition hover:brightness-110"
            >Start</button>
          </div>
        </div>
      ))}

      {diagnostics.length > 0 && (
        <div className="rounded-xl border border-space-700 bg-space-800 p-5 shadow-panel">
          <h4 className="font-display text-sm font-700 text-ink-100">Past sittings</h4>
          <ul className="mt-2 space-y-1 text-sm text-ink-300">
            {diagnostics.map((row) => (
              <li key={row.id || row.syncId}>
                {(row.takenAt || '').slice(0, 10)} &mdash; {row.title || row.diagnosticId}
                <span className="text-ink-500"> &middot; {row.placement?.correct}/{row.placement?.total}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-ink-600">
            The second sitting is the one worth reading &mdash; against the first.
          </p>
        </div>
      )}
    </div>
  );
}
