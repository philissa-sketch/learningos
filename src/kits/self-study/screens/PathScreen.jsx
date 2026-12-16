import { canOpen, nextLesson, pathOf, pathProgress, pathSpec } from '../lib/spine.js';
import { Button, Empty, Heading, Panel } from './ui.jsx';

/** The home screen: where you are on the path, and what is next. */
export function PathScreen({ school, settings, progress, dueCount, daysAway, onOpenLesson, onOpenReview }) {
  const stages = school.stages || [];
  const lessons = school.lessons || [];
  const { groups: pathGroups, key } = pathSpec(school);
  const groups = pathOf(pathGroups, lessons, key);
  const next = nextLesson(pathGroups, lessons, progress, key);
  const totals = pathProgress(pathGroups, lessons, progress, key);
  const stageLabel = (id) => stages.find((s) => s.id === id)?.label;
  const subjectLabel = (id) => (school.subjects || []).find((s) => s.id === id)?.label || id;

  return (
    <div className="space-y-4">
      {daysAway !== null && daysAway >= settings.welcomeBackAfterDays && (
        <Panel className="border-signal-cyan/40">
          <p className="font-semibold text-ink-100">Welcome back — it has been {daysAway} days.</p>
          <p className="mt-1 text-sm text-ink-300">
            Nothing was lost and nothing reset. Start with a short review to warm up, then pick up where you left off.
          </p>
        </Panel>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <Panel>
          <p className="text-xs uppercase tracking-wide text-ink-500">Next on the path</p>
          {next ? (
            <>
              <p className="mt-1 font-semibold text-ink-100">{next.title}</p>
              <div className="mt-2">
                <Button onClick={() => onOpenLesson(next.id)}>Open lesson</Button>
              </div>
            </>
          ) : (
            <p className="mt-1 text-sm text-ink-300">{lessons.length ? 'Every lesson is passed.' : 'No lessons yet.'}</p>
          )}
        </Panel>
        <Panel>
          <p className="text-xs uppercase tracking-wide text-ink-500">Review</p>
          <p className="mt-1 font-semibold text-ink-100">
            {dueCount === 0 ? 'Nothing due' : `${dueCount} due`}
          </p>
          {dueCount > 0 && (
            <div className="mt-2">
              <Button onClick={onOpenReview}>
                Review {Math.min(dueCount, settings.reviewPerSession)} now
              </Button>
            </div>
          )}
        </Panel>
      </div>

      <Heading sub={totals.total ? `${totals.passed} of ${totals.total} lessons passed` : undefined}>The path</Heading>

      {lessons.length === 0 ? (
        <Empty title="This school has no lessons yet">
          Lessons are written into this school's lessons file. Each one names its stage on the path.
          {stages.length > 0 && <span> The stages are already set: {stages.map((s) => s.label).join(' → ')}.</span>}
        </Empty>
      ) : (
        groups.map((g) => (
          <Panel key={g.stage.id}>
            <p className="font-semibold text-ink-100">{g.stage.label}</p>
            {g.stage.blurb && <p className="text-sm text-ink-500">{g.stage.blurb}</p>}
            {g.lessons.length === 0 ? (
              <p className="mt-2 text-sm text-ink-500">{key === 'part' ? 'No lessons in this part yet.' : 'No lessons at this stage yet.'}</p>
            ) : (
              <ul className="mt-2 space-y-1">
                {g.lessons.map((l) => {
                  const p = progress[l.id];
                  const open = canOpen(l.id, pathGroups, lessons, progress, settings, key);
                  return (
                    <li key={l.id}>
                      <button
                        type="button"
                        disabled={!open}
                        onClick={() => onOpenLesson(l.id)}
                        className="flex w-full items-center justify-between gap-3 rounded px-2 py-1 text-left text-sm hover:bg-space-900 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <span className="text-ink-100">
                          {l.title}
                          <span className="ml-2 text-xs text-ink-500">
                            {key === 'part' && stageLabel(l.stage) ? `${stageLabel(l.stage)} · ` : ''}
                            {subjectLabel(l.subject)}
                          </span>
                        </span>
                        <span className={`text-xs ${p?.passed ? 'text-signal-green' : 'text-ink-500'}`}>
                          {p?.passed ? `passed · best ${Math.round((p.bestScore || 0) * 100)}%` : p ? `best ${Math.round((p.bestScore || 0) * 100)}%` : ''}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </Panel>
        ))
      )}
    </div>
  );
}
