import { canOpen, nextLesson, pathOf, pathProgress, pathSpec } from '../lib/spine.js';
import { Button, Empty, Heading, Panel } from './ui.jsx';
import { todayPlan } from '../lib/today.js';
import { dayKeyOf } from '../lib/review.js';

const niceDay = (dayKey) => {
  const [y, m, d] = dayKey.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
};

/** One card: today's fixed-length session, in the order to do it. */
function TodayCard({ plan, mixedHistory, onOpenLesson, onOpenReview, onOpenMixed }) {
  const steps = [];
  if (plan.review.count > 0) {
    steps.push({
      key: 'review',
      text: `Review ${plan.review.count} due question${plan.review.count === 1 ? '' : 's'}`,
      minutes: plan.review.minutes,
      action: <Button onClick={onOpenReview}>Start review</Button>
    });
  }
  if (plan.mixed?.due) {
    steps.push({
      key: 'mixed',
      text: `${plan.mixed.label}: ${plan.mixed.count} questions from across the exam`,
      minutes: plan.mixed.minutes,
      action: <Button kind={steps.length ? 'secondary' : 'primary'} onClick={onOpenMixed}>Start mixed review</Button>
    });
  }
  if (plan.lesson) {
    steps.push({
      key: 'lesson',
      text: plan.lesson.lesson.title,
      note: plan.lesson.fromFocus ? `Do first${plan.lesson.by ? ` · by ${niceDay(plan.lesson.by)}` : ''}` : 'Next on the path',
      minutes: plan.lesson.minutes,
      action: <Button kind={steps.length ? 'secondary' : 'primary'} onClick={() => onOpenLesson(plan.lesson.lesson.id)}>Open lesson</Button>
    });
  }
  const used = steps.reduce((n, s) => n + s.minutes, 0);
  const last = (mixedHistory || []).slice(-4);

  return (
    <Panel className="border-signal-cyan/40">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-xs uppercase tracking-wide text-ink-500">Today · {plan.minutes} minutes</p>
        {plan.exam?.on && plan.exam.daysLeft >= 0 && (
          <p className="text-xs text-ink-300">
            {plan.exam.label}: {niceDay(plan.exam.on)} ({plan.exam.daysLeft} days)
          </p>
        )}
      </div>
      {steps.length === 0 ? (
        <p className="mt-2 text-sm text-ink-300">Nothing due and every lesson passed. Take the day.</p>
      ) : (
        <ol className="mt-2 space-y-2">
          {steps.map((s, i) => (
            <li key={s.key} className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm text-ink-100">
                {i + 1}. {s.text}
                <span className="ml-2 text-xs text-ink-500">
                  about {s.minutes} min{s.note ? ` · ${s.note}` : ''}
                </span>
              </span>
              {s.action}
            </li>
          ))}
        </ol>
      )}
      {plan.lessonWaiting && (
        <p className="mt-2 text-xs text-ink-500">“{plan.lessonWaiting.title}” picks up next session.</p>
      )}
      {steps.length > 0 && used < plan.minutes - 10 && (
        <p className="mt-2 text-xs text-ink-500">That's about {used} minutes. Stop there; the rest waits.</p>
      )}
      {plan.focus && plan.focus.passed < plan.focus.total && (
        <p className="mt-3 border-t border-space-700 pt-2 text-xs text-ink-300">
          <span className="font-semibold">{plan.focus.label}:</span> {plan.focus.passed} of {plan.focus.total} passed
          {plan.focus.by && plan.focus.daysLeft >= 0 ? ` · aim for ${niceDay(plan.focus.by)} (${plan.focus.daysLeft} days)` : ''}
          {plan.focus.why ? `. ${plan.focus.why}` : ''}
        </p>
      )}
      {plan.mixed?.heldForFocus && (
        <p className="mt-2 text-xs text-ink-500">{plan.mixed.label} starts once the do-first list is passed.</p>
      )}
      {plan.mixed && !plan.mixed.due && !plan.mixed.heldForFocus && (
        <p className="mt-2 text-xs text-ink-500">
          Next {plan.mixed.label} in {plan.mixed.daysUntil} day{plan.mixed.daysUntil === 1 ? '' : 's'}.
          {last.length > 0 && ` Recent scores: ${last.map((h) => `${h.right}/${h.total}`).join(', ')}.`}
        </p>
      )}
    </Panel>
  );
}

/** The home screen: where you are on the path, and what is next. */
export function PathScreen({ school, settings, progress, dueCount, daysAway, reviewItems = [], mixedHistory = [], onOpenLesson, onOpenReview, onOpenMixed }) {
  const stages = school.stages || [];
  const lessons = school.lessons || [];
  const { groups: pathGroups, key } = pathSpec(school);
  const groups = pathOf(pathGroups, lessons, key);
  const next = nextLesson(pathGroups, lessons, progress, key);
  const totals = pathProgress(pathGroups, lessons, progress, key);
  const stageLabel = (id) => stages.find((s) => s.id === id)?.label;
  const subjectLabel = (id) => (school.subjects || []).find((s) => s.id === id)?.label || id;
  const focusIds = school.today?.focus?.lessonIds || [];
  const plan = school.today
    ? todayPlan({
        school,
        pathGroups,
        key,
        progress,
        reviewItems,
        dayKey: dayKeyOf(),
        settings,
        lastMixedOn: mixedHistory.length ? mixedHistory[mixedHistory.length - 1].on : null
      })
    : null;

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

      {plan ? (
        <TodayCard
          plan={plan}
          mixedHistory={mixedHistory}
          onOpenLesson={onOpenLesson}
          onOpenReview={onOpenReview}
          onOpenMixed={onOpenMixed}
        />
      ) : (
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
      )}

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
                          {focusIds.includes(l.id) && !p?.passed && (
                            <span className="ml-2 rounded bg-signal-amber/20 px-1.5 py-0.5 text-xs font-semibold text-signal-amber">
                              Do first #{focusIds.filter((id) => !progress[id]?.passed).indexOf(l.id) + 1}
                            </span>
                          )}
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
