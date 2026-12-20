// The just-right meter, on the One-page report (Dec 20 2026). See lib/justRight.js.
import { useAppStore } from '../../store/useAppStore.js';
import { justRightRows, JUST_RIGHT } from '../../lib/justRight.js';

const TONE = {
  red: 'bg-clay-500 text-white',
  amber: 'bg-gold-500 text-ink-900',
  green: 'bg-sage-700 text-white',
  blue: 'bg-lavender-500 text-white',
  muted: 'bg-cream-200 text-ink-500'
};

export function JustRightPanel() {
  const attempts = useAppStore((s) => s.attempts);
  const lessonReads = useAppStore((s) => s.lessonReads);
  const rows = justRightRows(attempts || [], lessonReads || {});
  return (
    <section className="panel mt-5 px-5 py-5">
      <h2 className="font-display text-lg text-ink-900">Just right?</h2>
      <p className="mt-1 text-xs text-ink-700">
        The goal is {JUST_RIGHT.low}–{JUST_RIGHT.high}% right. Under {JUST_RIGHT.tooHard}% is too hard to learn from.
        Tests = her last {JUST_RIGHT.tests} tests. Practice = the check in her last {JUST_RIGHT.lessons} lessons.
      </p>
      <table className="mt-3 w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-ink-500">
            <th className="py-1">Course</th>
            <th className="py-1">Tests</th>
            <th className="py-1">Practice</th>
            <th className="py-1">Level</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-t border-cream-300">
              <td className="py-1.5 font-700 text-ink-900">{r.label}</td>
              <td className="tnum py-1.5">{r.testPct == null ? '—' : `${r.testPct}%`}</td>
              <td className="tnum py-1.5">{r.practicePct == null ? '—' : `${r.practicePct}%`}</td>
              <td className="py-1.5">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-700 ${TONE[r.band.tone]}`}>{r.band.label}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-ink-500">
        Practice much higher than tests means she knows more than the test shows. Re-teach the missed questions before a re-take.
      </p>
    </section>
  );
}
