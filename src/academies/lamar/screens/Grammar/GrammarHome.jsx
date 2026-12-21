import { useMemo, useRef, useState } from 'react';
import { useAppStore } from '../../../../store/useAppStore.js';
import { todayDateStr } from '../../../../lib/scheduler.js';
import { isCorrectAnswer, sittingOn, skillBoard, todaysSet } from '../../../../lib/grammarDrill.js';
import { GRAMMAR_DRILL } from '../../data/writing/grammarDrill.js';

/**
 * THE DAILY GRAMMAR DRILL (Dec 21, 2026).
 *
 * Ten minutes at the start of Language Arts. Read the rule, then retype six
 * sentences with the mistake fixed. The app checks each one as he goes and
 * shows the right version when he misses, so every miss teaches something.
 * Missed sentences come back first tomorrow. See data/writing/grammarDrill.js
 * for why this exists and lib/grammarDrill.js for the rules.
 */
export function GrammarHome({ onExit }) {
  const grammarLog = useAppStore((s) => s.grammarLog) || [];
  const saveGrammarSitting = useAppStore((s) => s.saveGrammarSitting);
  const today = todayDateStr();

  const doneToday = sittingOn(grammarLog, today);
  // The set is fixed when the screen opens, so saving mid-way cannot reshuffle it.
  const [set] = useState(() => todaysSet(GRAMMAR_DRILL, grammarLog, today));
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState('');
  const [results, setResults] = useState([]);
  const [checked, setChecked] = useState(null);
  const [saved, setSaved] = useState(null);
  const [pasteNote, setPasteNote] = useState('');
  const pastes = useRef(0);
  const board = useMemo(() => skillBoard(GRAMMAR_DRILL, grammarLog), [grammarLog]);

  const item = set.items[step];
  const finished = results.length === set.items.length && set.items.length > 0;

  const refusePaste = (e) => {
    e.preventDefault();
    pastes.current += 1;
    setPasteNote('Pasting is turned off here. Type the sentence yourself.');
  };

  const check = () => {
    if (!item || !typed.trim()) return;
    const correct = isCorrectAnswer(item, typed);
    setChecked({ correct, answer: item.a[0] });
    setResults((r) => [...r, { itemId: item.id, skillId: item.skillId, typed, correct }]);
  };

  const next = async () => {
    setChecked(null);
    setTyped('');
    if (step + 1 < set.items.length) {
      setStep(step + 1);
      return;
    }
    const row = await saveGrammarSitting({
      skillId: set.skill?.id || 'mixed',
      results,
      pastesBlocked: pastes.current
    });
    setSaved(row);
  };

  const skillFor = (id) => GRAMMAR_DRILL.skills.find((s) => s.id === id);
  const ruleSkill = set.skill || (item ? skillFor(item.skillId) : null);

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-display uppercase tracking-widest text-ink-500">Language Arts · first 10 minutes</p>
          <h2 className="mt-1 font-display text-2xl font-700 text-ink-100">{GRAMMAR_DRILL.title}</h2>
          <p className="mt-1 text-sm text-ink-300">
            Read the rule. Then type each sentence again with the mistake fixed. Capitals and punctuation count.
          </p>
        </div>
        {onExit && (
          <button
            type="button"
            onClick={onExit}
            className="flex-none rounded-lg border border-space-600 px-3 py-1.5 text-xs font-display font-600 text-ink-300 hover:text-ink-100"
          >
            Back
          </button>
        )}
      </div>

      {doneToday && !saved && (
        <p className="rounded-lg border border-signal-green/40 bg-signal-green/10 px-3 py-2 text-sm text-signal-green">
          Done today: {doneToday.correct} of {doneToday.total}. You can do another set for practice. Only the first one pays XP.
        </p>
      )}

      {ruleSkill && !saved && (
        <section className="rounded-xl bg-space-800 p-4 shadow-panel">
          <p className="text-xs font-display uppercase tracking-widest text-signal-cyan">
            {set.mode === 'mixed' ? 'Mixed review · ' : ''}{ruleSkill.title} · {ruleSkill.level}
          </p>
          <p className="mt-2 text-sm text-ink-200">{ruleSkill.rule}</p>
          <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <p className="rounded-lg border border-signal-red/30 px-3 py-2 text-ink-300">
              <span className="block text-xs text-signal-red">Wrong</span>{ruleSkill.example.wrong}
            </p>
            <p className="rounded-lg border border-signal-green/30 px-3 py-2 text-ink-100">
              <span className="block text-xs text-signal-green">Right</span>{ruleSkill.example.right}
            </p>
          </div>
        </section>
      )}

      {!saved && item && (
        <section className="rounded-xl bg-space-800 p-4 shadow-panel">
          <p className="text-xs text-ink-500">Sentence {step + 1} of {set.items.length}</p>
          <p className="mt-2 font-display text-lg text-ink-100">{item.w}</p>
          <textarea
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            onPaste={refusePaste}
            onDrop={refusePaste}
            disabled={Boolean(checked)}
            rows={2}
            spellCheck={false}
            autoComplete="off"
            className="mt-3 w-full rounded-lg border border-space-600 bg-space-900 px-3 py-2 text-ink-100"
            placeholder="Type the whole sentence, fixed."
          />
          {pasteNote && <p className="mt-1 text-xs text-signal-amber">{pasteNote}</p>}
          {!checked ? (
            <button
              type="button"
              onClick={check}
              disabled={!typed.trim()}
              className="mt-3 rounded-lg bg-signal-cyan px-4 py-2 font-display text-sm font-700 text-space-950 disabled:opacity-50"
            >
              Check
            </button>
          ) : (
            <div className="mt-3 space-y-2">
              {checked.correct ? (
                <p className="text-sm text-signal-green">Correct.</p>
              ) : (
                <p className="text-sm text-signal-amber">
                  Not quite. The fixed sentence is: <span className="text-ink-100">{checked.answer}</span>
                </p>
              )}
              <button
                type="button"
                onClick={next}
                className="rounded-lg bg-signal-cyan px-4 py-2 font-display text-sm font-700 text-space-950"
              >
                {step + 1 < set.items.length ? 'Next sentence' : 'Finish'}
              </button>
            </div>
          )}
        </section>
      )}

      {saved && (
        <section className="rounded-xl bg-space-800 p-4 shadow-panel">
          <p className="font-display text-lg text-ink-100">
            {saved.correct} of {saved.total} right{saved.xpEarned ? ` · +${saved.xpEarned} XP` : ''}
          </p>
          <p className="mt-1 text-sm text-ink-300">
            {saved.correct >= GRAMMAR_DRILL.passScore
              ? 'That counts as a passing day for this skill.'
              : 'The ones you missed come back first tomorrow.'}
          </p>
        </section>
      )}

      {finished && !saved && <p className="text-xs text-ink-500">Saving…</p>}

      <section>
        <h3 className="mb-2 font-display text-sm uppercase tracking-widest text-ink-500">Skills</h3>
        <ul className="space-y-1 text-sm">
          {board.map((b) => (
            <li key={b.id} className="flex justify-between gap-3 rounded-lg bg-space-800 px-3 py-2">
              <span className={b.current ? 'text-signal-cyan' : b.passed ? 'text-ink-300' : 'text-ink-500'}>
                {b.passed ? '✓ ' : b.current ? '→ ' : ''}{b.title}
              </span>
              <span className="text-ink-500">
                {b.passed ? 'passed' : `${b.passingDays}/${GRAMMAR_DRILL.passDays} passing days`}
                {b.lastScore ? ` · last ${b.lastScore}` : ''}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-ink-600">
          A skill is passed after {GRAMMAR_DRILL.passDays} days with {GRAMMAR_DRILL.passScore} or more of {GRAMMAR_DRILL.perDay} right.
        </p>
      </section>
    </div>
  );
}
