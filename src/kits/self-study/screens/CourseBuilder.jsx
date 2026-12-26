import { useMemo, useRef, useState } from 'react';
import {
  allProblems,
  courseFileText,
  emptyLesson,
  emptyQuestion,
  makeId,
  parseCourseFile
} from '../lib/courseFile.js';
import { Button, Heading, Panel } from './ui.jsx';

/**
 * THE COURSE BUILDER (Dec 21, 2026).
 *
 * One page: the course, its units, its lessons (teaching text, links and a
 * short quiz), and its glossary. "Save" always saves, finished or not. "Save
 * and study" opens the course on the study screens once nothing is missing.
 * A course can be downloaded as a file and imported again, which is also how
 * a course written somewhere else comes in. See lib/courseFile.js.
 */

const input = 'w-full rounded-lg border border-space-700 bg-space-900 px-3 py-2 text-sm text-ink-100 placeholder:text-ink-500';
const label = 'mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500';

function Field({ name, children }) {
  return (
    <label className="block">
      <span className={label}>{name}</span>
      {children}
    </label>
  );
}

function move(list, i, by) {
  const j = i + by;
  if (j < 0 || j >= list.length) return list;
  const next = [...list];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

export function CourseBuilder({ initial, onSave, onStudy, onCancel }) {
  const [course, setCourse] = useState(initial);
  const [openLesson, setOpenLesson] = useState(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);
  const problems = useMemo(() => allProblems(course), [course]);

  const set = (patch) => setCourse((c) => ({ ...c, ...patch }));
  const setLesson = (id, patch) =>
    setCourse((c) => ({ ...c, lessons: c.lessons.map((l) => (l.id === id ? { ...l, ...patch } : l)) }));

  const save = async (thenStudy) => {
    setBusy(true);
    try {
      await onSave(course);
      setNote('Saved.');
      if (thenStudy && problems.length === 0) onStudy?.(course);
    } catch (e) {
      setNote('Could not save: ' + String(e?.message || e));
    } finally {
      setBusy(false);
    }
  };

  const download = () => {
    const blob = new Blob([courseFileText(course)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `course-${makeId(course.name, [], 'untitled')}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importFile = async (file) => {
    if (!file) return;
    try {
      const next = parseCourseFile(await file.text());
      if ((course.lessons || []).length && !window.confirm('Replace this course with the one in the file? Progress on lessons with the same id is kept.')) return;
      setCourse(next);
      setOpenLesson(null);
      setNote(`Loaded "${next.name || 'untitled'}" from the file. Press Save to keep it.`);
    } catch (e) {
      setNote(String(e?.message || e));
    }
  };

  const addUnit = () => {
    const n = course.units.length + 1;
    set({ units: [...course.units, { id: makeId(`unit-${n}`, course.units.map((u) => u.id)), label: `Unit ${n}` }] });
  };

  const addLesson = (unitId) => {
    const l = emptyLesson(course, unitId);
    set({ lessons: [...course.lessons, l] });
    setOpenLesson(l.id);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <Heading sub="Write the course once. You study it on the Path, Review and Glossary screens, and anything you miss comes back in review.">
          Course builder
        </Heading>
        {onCancel && (
          <Button kind="secondary" onClick={onCancel}>
            Back to studying
          </Button>
        )}
      </div>

      {/* ---- the course ---- */}
      <Panel className="grid gap-3 sm:grid-cols-2">
        <Field name="Course name">
          <input className={input} value={course.name} onChange={(e) => set({ name: e.target.value })} placeholder="e.g. Intro to Bookkeeping" />
        </Field>
        <Field name="One line about it (optional)">
          <input className={input} value={course.tagline || ''} onChange={(e) => set({ tagline: e.target.value })} />
        </Field>
        <Field name="Minutes a day">
          <input className={input} type="number" min="5" max="240" value={course.minutesPerDay || 30} onChange={(e) => set({ minutesPerDay: Number(e.target.value) || 30 })} />
        </Field>
        <div className="grid grid-cols-2 gap-2">
          <Field name="Exam name (optional)">
            <input className={input} value={course.exam?.label || ''} onChange={(e) => set({ exam: { ...(course.exam || {}), label: e.target.value } })} />
          </Field>
          <Field name="Exam date">
            <input className={input} type="date" value={course.exam?.on || ''} onChange={(e) => set({ exam: { ...(course.exam || {}), on: e.target.value } })} />
          </Field>
        </div>
      </Panel>

      {/* ---- units and their lessons ---- */}
      {course.units.map((u, ui) => {
        const lessons = course.lessons.filter((l) => l.unit === u.id);
        return (
          <Panel key={u.id} className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                className={input + ' max-w-sm font-semibold'}
                value={u.label}
                onChange={(e) => set({ units: course.units.map((x) => (x.id === u.id ? { ...x, label: e.target.value } : x)) })}
              />
              <Button kind="secondary" onClick={() => set({ units: move(course.units, ui, -1) })} disabled={ui === 0}>↑</Button>
              <Button kind="secondary" onClick={() => set({ units: move(course.units, ui, 1) })} disabled={ui === course.units.length - 1}>↓</Button>
              {lessons.length === 0 && course.units.length > 1 && (
                <Button kind="secondary" onClick={() => set({ units: course.units.filter((x) => x.id !== u.id) })}>Remove unit</Button>
              )}
            </div>

            {lessons.map((l) => {
              const open = openLesson === l.id;
              const i = course.lessons.findIndex((x) => x.id === l.id);
              return (
                <div key={l.id} className="rounded-lg border border-space-700 bg-space-900 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button type="button" className="text-left text-sm font-semibold text-ink-100" onClick={() => setOpenLesson(open ? null : l.id)}>
                      {open ? '▾ ' : '▸ '}{l.title || 'Untitled lesson'}
                      <span className="ml-2 text-xs font-normal text-ink-500">{(l.questions || []).length} quiz question{(l.questions || []).length === 1 ? '' : 's'}</span>
                    </button>
                    <div className="flex gap-1">
                      <Button kind="secondary" onClick={() => set({ lessons: move(course.lessons, i, -1) })}>↑</Button>
                      <Button kind="secondary" onClick={() => set({ lessons: move(course.lessons, i, 1) })}>↓</Button>
                    </div>
                  </div>

                  {open && (
                    <div className="mt-3 space-y-3">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Field name="Lesson title">
                          <input className={input} value={l.title} onChange={(e) => setLesson(l.id, { title: e.target.value })} />
                        </Field>
                        <Field name="Unit">
                          <select className={input} value={l.unit} onChange={(e) => setLesson(l.id, { unit: e.target.value })}>
                            {course.units.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
                          </select>
                        </Field>
                      </div>
                      <Field name="Summary (one or two sentences)">
                        <input className={input} value={l.summary || ''} onChange={(e) => setLesson(l.id, { summary: e.target.value })} />
                      </Field>

                      <p className={label}>Teaching</p>
                      {(l.sections || []).map((s, si) => (
                        <div key={si} className="space-y-1">
                          <input className={input} value={s.heading || ''} placeholder="Heading (optional)"
                            onChange={(e) => setLesson(l.id, { sections: l.sections.map((x, k) => (k === si ? { ...x, heading: e.target.value } : x)) })} />
                          <textarea className={input} rows={5} value={s.text} placeholder="What to know, in plain words."
                            onChange={(e) => setLesson(l.id, { sections: l.sections.map((x, k) => (k === si ? { ...x, text: e.target.value } : x)) })} />
                          {l.sections.length > 1 && (
                            <button type="button" className="text-xs text-ink-500 hover:text-signal-red" onClick={() => setLesson(l.id, { sections: l.sections.filter((_, k) => k !== si) })}>Remove this part</button>
                          )}
                        </div>
                      ))}
                      <Button kind="secondary" onClick={() => setLesson(l.id, { sections: [...(l.sections || []), { heading: '', text: '' }] })}>Add a part</Button>

                      <p className={label}>Links to read or watch (optional)</p>
                      {(l.links || []).map((x, xi) => (
                        <div key={xi} className="grid gap-2 sm:grid-cols-[1fr_2fr_auto]">
                          <input className={input} value={x.label} placeholder="Name" onChange={(e) => setLesson(l.id, { links: l.links.map((y, k) => (k === xi ? { ...y, label: e.target.value } : y)) })} />
                          <input className={input} value={x.url} placeholder="https://…" onChange={(e) => setLesson(l.id, { links: l.links.map((y, k) => (k === xi ? { ...y, url: e.target.value } : y)) })} />
                          <Button kind="secondary" onClick={() => setLesson(l.id, { links: l.links.filter((_, k) => k !== xi) })}>✕</Button>
                        </div>
                      ))}
                      <Button kind="secondary" onClick={() => setLesson(l.id, { links: [...(l.links || []), { label: '', url: '' }] })}>Add a link</Button>

                      <p className={label}>Quiz (scored; 80% passes the lesson)</p>
                      {(l.questions || []).map((q, qi) => {
                        const setQ = (patch) => setLesson(l.id, { questions: l.questions.map((y, k) => (k === qi ? { ...y, ...patch } : y)) });
                        return (
                          <div key={q.id} className="space-y-2 rounded-lg border border-space-700 p-3">
                            <input className={input} value={q.prompt} placeholder={`Question ${qi + 1}`} onChange={(e) => setQ({ prompt: e.target.value })} />
                            <input className={input + ' border-signal-green/50'} value={q.answer} placeholder="Right answer" onChange={(e) => setQ({ answer: e.target.value })} />
                            {(q.wrong || []).map((w, wi) => (
                              <input key={wi} className={input} value={w} placeholder={`Wrong answer ${wi + 1}`}
                                onChange={(e) => setQ({ wrong: q.wrong.map((y, k) => (k === wi ? e.target.value : y)) })} />
                            ))}
                            {(q.wrong || []).length < 3 && (
                              <button type="button" className="text-xs text-ink-500 hover:text-ink-100" onClick={() => setQ({ wrong: [...(q.wrong || []), ''] })}>+ another wrong answer</button>
                            )}
                            <input className={input} value={q.explanation} placeholder="Why the right answer is right (shown after)" onChange={(e) => setQ({ explanation: e.target.value })} />
                            <button type="button" className="text-xs text-ink-500 hover:text-signal-red" onClick={() => setLesson(l.id, { questions: l.questions.filter((_, k) => k !== qi) })}>Remove question</button>
                          </div>
                        );
                      })}
                      <Button kind="secondary" onClick={() => setLesson(l.id, { questions: [...(l.questions || []), emptyQuestion(l)] })}>Add a question</Button>

                      <div className="pt-2">
                        <button type="button" className="text-xs text-ink-500 hover:text-signal-red"
                          onClick={() => {
                            if (window.confirm(`Delete "${l.title || 'this lesson'}" from the course? Its past scores stay saved but will not show.`)) {
                              set({ lessons: course.lessons.filter((x) => x.id !== l.id) });
                              setOpenLesson(null);
                            }
                          }}>
                          Delete this lesson
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <Button kind="secondary" onClick={() => addLesson(u.id)}>Add a lesson to {u.label || 'this unit'}</Button>
          </Panel>
        );
      })}
      <Button kind="secondary" onClick={addUnit}>Add a unit</Button>

      {/* ---- glossary ---- */}
      <Panel className="space-y-2">
        <p className={label}>Glossary (optional)</p>
        {(course.glossary || []).map((t, ti) => (
          <div key={ti} className="grid gap-2 sm:grid-cols-[1fr_2fr_auto]">
            <input className={input} value={t.term} placeholder="Word" onChange={(e) => set({ glossary: course.glossary.map((y, k) => (k === ti ? { ...y, term: e.target.value } : y)) })} />
            <input className={input} value={t.meaning} placeholder="What it means" onChange={(e) => set({ glossary: course.glossary.map((y, k) => (k === ti ? { ...y, meaning: e.target.value } : y)) })} />
            <Button kind="secondary" onClick={() => set({ glossary: course.glossary.filter((_, k) => k !== ti) })}>✕</Button>
          </div>
        ))}
        <Button kind="secondary"
          onClick={() => set({ glossary: [...(course.glossary || []), { id: makeId(`term-${(course.glossary || []).length + 1}`, (course.glossary || []).map((t) => t.id)), term: '', meaning: '' }] })}>
          Add a word
        </Button>
      </Panel>

      {/* ---- save ---- */}
      <Panel className="space-y-3">
        {problems.length > 0 ? (
          <div>
            <p className="text-sm font-semibold text-signal-amber">Still to do before you can study it:</p>
            <ul className="mt-1 list-disc pl-5 text-sm text-ink-300">
              {problems.slice(0, 8).map((p) => <li key={p}>{p}</li>)}
              {problems.length > 8 && <li>…and {problems.length - 8} more</li>}
            </ul>
          </div>
        ) : (
          <p className="text-sm text-signal-green">Ready to study.</p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => save(true)} disabled={busy || problems.length > 0}>Save and study</Button>
          <Button kind="secondary" onClick={() => save(false)} disabled={busy}>Save</Button>
          <Button kind="secondary" onClick={download}>Download course file</Button>
          <Button kind="secondary" onClick={() => fileRef.current?.click()}>Import a course file</Button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden"
            onChange={(e) => { importFile(e.target.files?.[0]); e.target.value = ''; }} />
        </div>
        {note && <p className="text-xs text-ink-300">{note}</p>}
      </Panel>
    </div>
  );
}
