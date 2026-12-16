import { useState } from 'react';
import { Button, Empty, Heading, Panel } from './ui.jsx';

/**
 * The live case: dated notes about a real, ongoing situation, filed by path
 * stage, that lessons can be checked against.
 *
 * Stored only in the school's own database in this browser (see ../records.js) — never in the
 * project's files. Write it the way you would in a working file; leave out
 * anything you would not want on a backup file you carry around.
 */
export function CaseNotebook({ records, school, notes, onSaved }) {
  const blank = { title: '', body: '', stage: '' };
  const [draft, setDraft] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('');
  const [error, setError] = useState(null);
  const stages = school.stages || [];
  const stageLabel = (id) => stages.find((s) => s.id === id)?.label || '';

  async function save() {
    const now = new Date().toISOString();
    const note = editing
      ? { ...editing, ...draft, updatedAt: now }
      : { id: `note-${Date.now().toString(36)}`, at: now, updatedAt: now, ...draft };
    try {
      await records.saveCaseNote(note);
      setDraft(blank);
      setEditing(null);
      setError(null);
      await onSaved?.();
    } catch (e) {
      setError(String(e?.message || e));
    }
  }

  async function remove(note) {
    if (!window.confirm(`Delete the note "${note.title || 'untitled'}"? This cannot be undone.`)) return;
    try {
      await records.deleteCaseNote(note.id);
      await onSaved?.();
    } catch (e) {
      setError(String(e?.message || e));
    }
  }

  const shown = notes.filter((n) => !filter || n.stage === filter);

  return (
    <div className="space-y-4">
      <Heading sub="Kept only in this browser on this computer. Not in the project files, not uploaded.">Case notebook</Heading>

      <Panel className="space-y-2">
        <p className="text-sm font-semibold text-ink-100">{editing ? 'Edit note' : 'New note'}</p>
        <input
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          placeholder="What happened, in a few words"
          className="w-full rounded-lg border border-space-700 bg-space-900 px-3 py-2 text-sm text-ink-100"
        />
        <textarea
          value={draft.body}
          onChange={(e) => setDraft({ ...draft, body: e.target.value })}
          rows={5}
          placeholder="The details, and what it connects to in your lessons"
          className="w-full rounded-lg border border-space-700 bg-space-900 p-3 text-sm text-ink-100"
        />
        {stages.length > 0 && (
          <select
            value={draft.stage}
            onChange={(e) => setDraft({ ...draft, stage: e.target.value })}
            className="rounded-lg border border-space-700 bg-space-900 px-3 py-2 text-sm text-ink-100"
          >
            <option value="">No stage</option>
            {stages.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        )}
        <div className="flex gap-2">
          <Button onClick={save} disabled={!draft.title.trim() && !draft.body.trim()}>
            {editing ? 'Save changes' : 'Add note'}
          </Button>
          {editing && (
            <Button kind="secondary" onClick={() => { setEditing(null); setDraft(blank); }}>
              Cancel
            </Button>
          )}
        </div>
        {error && <p className="text-sm text-signal-red">Not saved: {error}</p>}
      </Panel>

      {stages.length > 0 && notes.length > 0 && (
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-space-700 bg-space-900 px-3 py-2 text-sm text-ink-100"
        >
          <option value="">Every stage</option>
          {stages.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      )}

      {shown.length === 0 ? (
        <Empty title={notes.length ? 'No notes at this stage' : 'No notes yet'}>
          Add what happens on the case as it happens. Lessons will ask you to check them against it.
        </Empty>
      ) : (
        shown.map((n) => (
          <Panel key={n.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-ink-100">{n.title || 'Untitled'}</p>
                <p className="text-xs text-ink-500">
                  {new Date(n.at).toLocaleDateString()}
                  {n.stage && ` · ${stageLabel(n.stage)}`}
                </p>
              </div>
              <div className="flex gap-3 text-xs">
                <button type="button" className="text-signal-cyan hover:underline" onClick={() => { setEditing(n); setDraft({ title: n.title, body: n.body, stage: n.stage || '' }); }}>
                  Edit
                </button>
                <button type="button" className="text-signal-red hover:underline" onClick={() => remove(n)}>
                  Delete
                </button>
              </div>
            </div>
            {n.body && <p className="mt-2 whitespace-pre-line text-sm text-ink-300">{n.body}</p>}
          </Panel>
        ))
      )}
    </div>
  );
}
