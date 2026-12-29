import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore.js';
import { PROJECTS } from '../../config/projects.js';

// ---------------------------------------------------------------------------
// MOM'S OK — Dec 28 2026.
//
// Gigi: "She also isn't completing her book reports and projects" and "Her
// mother will be doing the grownup check." On Dec 11 six projects were tapped
// done in under a minute with no work behind them. From round 2 (Jan 4 2027) a
// finished project or book report waits here, behind the Grown-Up passcode,
// until Mom looks at it. OK makes it count (a project's petals and seeds are
// paid then). Send back reopens it with a note she sees.
// ---------------------------------------------------------------------------

const projectById = (id) => PROJECTS.find((p) => p.id === id) || null;

export function MomOkPanel() {
  const projectStatus = useAppStore((s) => s.projectStatus);
  const writingDrafts = useAppStore((s) => s.writingDrafts);
  const approveWork = useAppStore((s) => s.approveWork);
  const [notes, setNotes] = useState({});

  const projects = Object.values(projectStatus || {}).filter((r) => r && r.awaitingOk);
  const reports = Object.values(writingDrafts || {}).filter((r) => r && r.awaitingOk);
  const noteFor = (key) => notes[key] || '';

  if (!projects.length && !reports.length) {
    return (
      <section className="panel px-5 py-5" data-mom-ok>
        <h2 className="font-display text-lg text-ink-900">Mom’s OK</h2>
        <p className="mt-2 text-sm text-ink-700">
          Nothing is waiting. When she finishes a project or a book report, it shows up here for you to look at
          before it counts.
        </p>
      </section>
    );
  }

  const Buttons = ({ kind, id }) => {
    const key = `${kind}:${id}`;
    return (
      <div className="mt-3 space-y-2">
        <input
          type="text"
          value={noteFor(key)}
          onChange={(e) => setNotes({ ...notes, [key]: e.target.value })}
          placeholder="A note for her (optional)"
          className="w-full rounded-lg border border-cream-300 px-3 py-1.5 text-sm"
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => approveWork(kind, id, true, noteFor(key))}
            className="rounded-full bg-sage-700 px-4 py-1.5 text-xs font-700 text-white hover:bg-sage-500"
          >
            OK, it counts ✓
          </button>
          <button
            type="button"
            onClick={() => approveWork(kind, id, false, noteFor(key))}
            className="rounded-full border border-clay-500 bg-white px-4 py-1.5 text-xs font-700 text-clay-500"
          >
            Send it back
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4" data-mom-ok>
      <section className="panel px-5 py-5">
        <h2 className="font-display text-lg text-ink-900">Mom’s OK</h2>
        <p className="mt-1 text-xs text-ink-700">
          Look at each one with her. OK makes it count. Send it back if it is not really finished; she will see your
          note.
        </p>
      </section>

      {projects.map((r) => {
        const p = projectById(r.projectId);
        return (
          <section key={r.projectId} className="panel px-5 py-5">
            <p className="label-caps text-ink-500">Project</p>
            <h3 className="font-display text-base text-ink-900">{p?.title || r.projectId}</h3>
            {p?.done && <p className="mt-1 text-xs text-ink-700">Finished looks like: {p.done}</p>}
            <p className="mt-1 text-[0.7rem] text-ink-500">
              Steps ticked: {(r.stepsDone || []).length}
              {p?.steps ? ` of ${p.steps.length}` : ''}
              {r.doneAt ? ` · finished ${new Date(r.doneAt).toLocaleDateString()}` : ''}
            </p>
            {r.writeup && <p className="mt-2 whitespace-pre-wrap rounded-lg bg-cream-100 px-3 py-2 text-sm text-ink-900">{r.writeup}</p>}
            <Buttons kind="project" id={r.projectId} />
          </section>
        );
      })}

      {reports.map((r) => (
        <section key={r.slotId} className="panel px-5 py-5">
          <p className="label-caps text-ink-500">Book report</p>
          <h3 className="font-display text-base text-ink-900">{r.bookTitle || 'Her book report'}</h3>
          {r.final && <p className="mt-2 whitespace-pre-wrap rounded-lg bg-cream-100 px-3 py-2 text-sm text-ink-900">{r.final}</p>}
          <Buttons kind="report" id={r.slotId} />
        </section>
      ))}
    </div>
  );
}

export default MomOkPanel;
