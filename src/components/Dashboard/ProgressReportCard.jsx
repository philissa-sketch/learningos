import { useAppStore } from '../../store/useAppStore.js';
import { latestReport } from '../../lib/progressReport.js';
import { formatShortDate, parseDateStr } from '../../lib/scheduler.js';

/**
 * MY PROGRESS REPORT. (Dec 21, 2026.)
 *
 * The newest report a grown-up sent (lib/progressReport.js), on the learner's
 * Progress page. Shows nothing until one has been sent.
 */
export function ProgressReportCard() {
  const messages = useAppStore((s) => s.messages);
  const report = latestReport(messages);
  if (!report) return null;
  const day = (d) => formatShortDate(parseDateStr(d));

  return (
    <div className="rounded-xl border border-signal-cyan/40 bg-space-800 p-5 shadow-panel">
      <p className="text-xs font-display uppercase tracking-widest text-signal-cyan">My progress report · {day(report.date)}</p>
      <h3 className="mt-1 font-display text-lg font-700 text-ink-100">{report.title}</h3>
      {report.headline && <p className="mt-2 text-sm text-ink-200">{report.headline}</p>}

      {report.subjects.length > 0 && (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-ink-500">
              <tr>
                <th className="py-1 pr-2 font-normal">Subject</th>
                <th className="py-1 pr-2 font-normal">Score</th>
                <th className="py-1 pr-2 font-normal">You're strong at</th>
                <th className="py-1 font-normal">Next to work on</th>
              </tr>
            </thead>
            <tbody className="text-ink-200">
              {report.subjects.map((r) => (
                <tr key={r.subject} className="border-t border-space-700 align-top">
                  <td className="py-1.5 pr-2 font-display font-700">{r.subject}</td>
                  <td className="py-1.5 pr-2 whitespace-nowrap">{r.score}</td>
                  <td className="py-1.5 pr-2 text-signal-green">{r.strong}</td>
                  <td className="py-1.5 text-signal-amber">{r.next}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {report.sections.map((s) => (
        <div key={s.heading} className="mt-3">
          <p className="font-display text-sm font-700 text-ink-100">{s.heading}</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-ink-300">
            {s.items.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      ))}

      {report.retest && (
        <p className="mt-3 text-xs text-ink-500">Next check: around {day(report.retest)}.</p>
      )}
    </div>
  );
}
