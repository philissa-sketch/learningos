import { useCallback, useEffect, useMemo, useState } from 'react';
import { settingsFor } from '../settings.js';
import { schoolProblems } from '../lib/school.js';
import { dayKeyOf, daysBetween, dueItems } from '../lib/review.js';
import { PathScreen } from './PathScreen.jsx';
import { LessonScreen } from './LessonScreen.jsx';
import { GlossaryScreen } from './GlossaryScreen.jsx';
import { ReviewScreen } from './ReviewScreen.jsx';
import { CaseNotebook } from './CaseNotebook.jsx';
import { MixedScreen } from './MixedScreen.jsx';
import { MockScreen } from './MockScreen.jsx';
import { Panel } from './ui.jsx';

const TABS = [
  { id: 'path', label: 'Path' },
  { id: 'review', label: 'Review' },
  { id: 'mock', label: 'Practice exam', needs: 'mock' },
  { id: 'glossary', label: 'Glossary' },
  { id: 'case', label: 'Case notebook' }
];

/**
 * A whole school built on the kit. A school folder renders this with its own
 * data and nothing else:
 *
 *   <SelfStudyApp school={school} onSignOut={onSignOut} />
 */
// `onEditCourse` (Dec 21, 2026): a school whose course is built in the app
// passes it, and the header gets an "Edit course" link back to the builder.
export function SelfStudyApp({ school, records: store, onSignOut, onEditCourse = null }) {
  const { settings } = useMemo(() => settingsFor(school?.settings), [school]);
  const problems = useMemo(() => schoolProblems(school), [school]);
  const [tab, setTab] = useState('path');
  const [lessonId, setLessonId] = useState(null);
  const [termId, setTermId] = useState(null);
  const [records, setRecords] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [daysAway, setDaysAway] = useState(null);

  const reload = useCallback(async () => {
    try {
      setRecords(await store.loadAll());
      setLoadError(null);
    } catch (e) {
      setLoadError(String(e?.message || e));
    }
  }, []);

  // First load: remember how long it has been, then mark today as visited.
  useEffect(() => {
    (async () => {
      try {
        const loaded = await store.loadAll();
        const today = dayKeyOf();
        setDaysAway(loaded.lastVisit ? daysBetween(loaded.lastVisit, today) : null);
        await store.setLastVisit(today);
        setRecords(loaded);
      } catch (e) {
        setLoadError(String(e?.message || e));
      }
    })();
  }, []);

  const reviewById = useMemo(
    () => Object.fromEntries((records?.review || []).map((r) => [r.questionId, r])),
    [records]
  );
  const dueCount = useMemo(() => dueItems(records?.review || [], dayKeyOf()).length, [records]);

  async function backup() {
    try {
      const data = await store.exportAll();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${data.school}-records-${dayKeyOf()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      window.alert(`The backup could not be made: ${e?.message || e}`);
    }
  }

  const openLesson = (id) => {
    setLessonId(id);
    setTab('path');
  };
  const openTerm = (id) => {
    setTermId(id);
    setTab('glossary');
  };

  const lesson = lessonId ? (school.lessons || []).find((l) => l.id === lessonId) : null;

  let body;
  if (loadError) {
    body = (
      <Panel className="border-signal-red/50">
        <p className="text-signal-red">Your saved records could not be opened: {loadError}</p>
        <p className="mt-1 text-sm text-ink-500">They are still on this computer. Close other tabs of this school and reload.</p>
      </Panel>
    );
  } else if (!records) {
    body = <p className="text-ink-500">Opening your records…</p>;
  } else if (tab === 'path' && lesson) {
    body = (
      <LessonScreen
        key={lesson.id}
        lesson={lesson}
        school={school}
        settings={settings}
        reviewById={reviewById}
        records={store}
        onOpenTerm={openTerm}
        onSaved={reload}
        onDone={() => setLessonId(null)}
      />
    );
  } else if (tab === 'path') {
    body = (
      <PathScreen
        school={school}
        settings={settings}
        progress={records.progress}
        dueCount={dueCount}
        daysAway={daysAway}
        reviewItems={records.review}
        mixedHistory={records.mixedHistory}
        onOpenLesson={openLesson}
        onOpenReview={() => setTab('review')}
        onOpenMixed={() => setTab('mixed')}
      />
    );
  } else if (tab === 'review') {
    body = <ReviewScreen records={store} school={school} settings={settings} reviewItems={records.review} onSaved={reload} onDone={() => setTab('path')} />;
  } else if (tab === 'mixed') {
    body = (
      <MixedScreen
        records={store}
        school={school}
        settings={settings}
        reviewItems={records.review}
        history={records.mixedHistory}
        onSaved={reload}
        onDone={() => setTab('path')}
      />
    );
  } else if (tab === 'mock' && school.mock) {
    body = (
      <MockScreen
        records={store}
        school={school}
        settings={settings}
        reviewItems={records.review}
        history={records.mockHistory}
        onSaved={reload}
        onDone={() => setTab('path')}
      />
    );
  } else if (tab === 'glossary') {
    body = <GlossaryScreen school={school} focusTermId={termId} onOpenTerm={setTermId} onOpenLesson={openLesson} />;
  } else {
    body = <CaseNotebook records={store} school={school} notes={records.caseNotes} onSaved={reload} />;
  }

  return (
    <div className="min-h-screen bg-space-900 text-ink-100">
      <header className="border-b border-space-700 bg-space-800">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div>
            <p className="text-lg font-semibold">{school.name}</p>
            {school.tagline && <p className="text-xs text-ink-500">{school.tagline}</p>}
          </div>
          <nav className="flex flex-wrap gap-1">
            {TABS.filter((t) => !t.needs || school[t.needs]).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  if (t.id === 'path') setLessonId(null);
                  if (t.id === 'glossary') setTermId(null);
                }}
                className={`rounded-lg px-3 py-1.5 text-sm transition ${
                  tab === t.id ? 'bg-signal-cyan text-space-950' : 'text-ink-300 hover:bg-space-900'
                }`}
              >
                {t.label}
                {t.id === 'review' && dueCount > 0 && <span className="ml-1 text-xs">({dueCount})</span>}
              </button>
            ))}
          </nav>
          <div className="flex gap-3 text-xs">
            {onEditCourse && (
              <button type="button" onClick={onEditCourse} className="text-ink-500 hover:text-ink-100">
                Edit course
              </button>
            )}
            <button type="button" onClick={backup} className="text-ink-500 hover:text-ink-100">
              Back up my records
            </button>
            {onSignOut && (
              <button type="button" onClick={onSignOut} className="text-ink-500 hover:text-ink-100">
                Sign out
              </button>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-6">
        {problems.length > 0 && (
          <Panel className="mb-4 border-signal-amber/50">
            <p className="text-sm font-semibold text-signal-amber">This school's files have problems to fix:</p>
            <ul className="mt-1 list-disc pl-5 text-xs text-ink-300">
              {problems.slice(0, 12).map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Panel>
        )}
        {body}
      </main>
    </div>
  );
}
