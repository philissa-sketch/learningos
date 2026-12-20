import { useMemo, useState } from 'react';
import { useAppStore } from '../../store/useAppStore.js';
import { parseCsv, detectColumns, studentsIn, planKhanImport, lowScoresBySubject } from '../../lib/khanImport.js';
import { runAutoBackup } from '../../lib/autoBackup.js';
import { downloadFullBackup } from '../../lib/fullBackup.js';

/**
 * IMPORT KHAN SCORES (Dec 20, 2026).
 *
 * Three steps on one card: pick the CSV from the Khan teacher dashboard,
 * read the preview, press Import. Before anything is written the app makes a
 * backup — to the backup folder if one is set up, otherwise as a download —
 * and refuses to import if neither works. The rules for what may change live
 * in src/lib/khanImport.js; the short version is that an import only fills
 * EMPTY grades and never replaces or deletes one.
 */
export function KhanImportPanel() {
  const units = useAppStore((s) => s.khanAcademyAssignments || []);
  const importKhanScores = useAppStore((s) => s.importKhanScores);
  const [file, setFile] = useState(null); // { name, headers, records }
  const [student, setStudent] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);

  const cols = useMemo(() => (file ? detectColumns(file.headers) : null), [file]);
  const students = useMemo(() => (file && cols ? studentsIn(file.records, cols) : []), [file, cols]);
  const plan = useMemo(() => {
    if (!file || !cols || !cols.title) return null;
    return planKhanImport({ records: file.records, cols, units, student: student || null });
  }, [file, cols, units, student]);
  const low = useMemo(() => (plan ? lowScoresBySubject(plan) : {}), [plan]);

  async function onPick(e) {
    setMessage(null);
    const f = e.target.files?.[0];
    if (!f) return;
    const text = await f.text();
    const { headers, records } = parseCsv(text);
    const detected = detectColumns(headers);
    const names = studentsIn(records, detected);
    setFile({ name: f.name, headers, records });
    setStudent(names[0] || '');
  }

  async function onImport() {
    if (!plan || plan.fill.length === 0) return;
    setBusy(true);
    setMessage(null);
    try {
      // BACK UP FIRST. Folder backup if it is set up; otherwise a download.
      let backedUp = false;
      const auto = await runAutoBackup({ force: true });
      if (auto?.ok) backedUp = true;
      else {
        try { await downloadFullBackup(); backedUp = true; } catch { backedUp = false; }
      }
      if (!backedUp) {
        setMessage({ tone: 'bad', text: 'Could not make a backup first, so nothing was imported. Try Storage Safety > Download a full backup, then import again.' });
        return;
      }
      const { filled, skipped } = await importKhanScores(plan.fill);
      setMessage({
        tone: 'good',
        text: `Imported ${filled} score${filled === 1 ? '' : 's'}.${skipped ? ` ${skipped} skipped because a grade was added since the preview.` : ''} A backup was made first.`
      });
    } finally {
      setBusy(false);
    }
  }

  const box = 'rounded-lg border border-slate-200 bg-white p-4 mb-4';
  const list = (items, render) => (
    <ul className="mt-1 ml-4 list-disc text-sm text-slate-700">
      {items.slice(0, 50).map((it, i) => <li key={i}>{render(it)}</li>)}
      {items.length > 50 && <li>…and {items.length - 50} more</li>}
    </ul>
  );

  return (
    <div className={box}>
      <h3 className="text-lg font-semibold text-slate-800">Import Khan scores</h3>
      <p className="text-sm text-slate-600 mt-1">
        In your Khan teacher account: <b>Reports → Assignments → Download CSV</b> (or Class Settings → Download student data). Then choose that file here. Only work assigned through the class is in that file.
        The import only fills grades that are still empty. It never changes or deletes a grade you entered, and it backs up first.
      </p>

      <input type="file" accept=".csv,text/csv" onChange={onPick} className="mt-3 text-sm" aria-label="Choose the Khan CSV file" />

      {file && cols && !cols.title && (
        <p className="mt-3 text-sm text-red-700">
          This file has no column LearningOS recognises as the assignment title. Columns found: {file.headers.join(', ') || 'none'}.
        </p>
      )}

      {file && students.length > 1 && (
        <label className="mt-3 block text-sm text-slate-700">
          Whose scores?{' '}
          <select value={student} onChange={(e) => setStudent(e.target.value)} className="border rounded px-2 py-1">
            {students.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
      )}

      {plan && (
        <div className="mt-4 space-y-3 text-sm">
          <div>
            <b className="text-emerald-700">Will fill {plan.fill.length} empty grade{plan.fill.length === 1 ? '' : 's'}</b>
            {plan.fill.length > 0 && list(plan.fill, (it) => `${it.unit.skillTitle} — ${it.percent}%${it.raw ? ` (${it.raw})` : ''}`)}
          </div>
          {plan.different.length > 0 && (
            <div>
              <b className="text-amber-700">Different from your grade — left alone ({plan.different.length})</b>
              {list(plan.different, (it) => `${it.unit.skillTitle}: yours ${it.current}, Khan ${it.percent}%`)}
            </div>
          )}
          {plan.same.length > 0 && <div className="text-slate-600">Already matching: {plan.same.length}</div>}
          {Object.keys(low).length > 0 && (
            <div>
              <b className="text-red-700">Under 70% (quizzes and tests)</b>
              {list(Object.entries(low), ([subject, items]) => `${subject}: ${items.map((x) => `${x.title} ${x.percent}%`).join(' · ')}`)}
            </div>
          )}
          {plan.practice.length > 0 && <div className="text-slate-600">Quiz and practice scores seen (not used as grades): {plan.practice.length}</div>}
          {plan.unmatched.length > 0 && (
            <details>
              <summary className="cursor-pointer text-slate-600">Khan titles with no matching unit here ({plan.unmatched.length})</summary>
              {list(plan.unmatched, (it) => `${it.khanTitle} — ${it.percent}%`)}
            </details>
          )}
          {plan.unscored.length > 0 && <div className="text-slate-500">Not scored yet: {plan.unscored.length}</div>}

          <button
            type="button"
            disabled={busy || plan.fill.length === 0}
            onClick={onImport}
            className="mt-2 rounded bg-indigo-600 px-4 py-2 font-semibold text-white disabled:opacity-50"
          >
            {busy ? 'Backing up and importing…' : `Back up, then import ${plan.fill.length}`}
          </button>
        </div>
      )}

      {message && (
        <p className={`mt-3 text-sm ${message.tone === 'good' ? 'text-emerald-700' : 'text-red-700'}`}>{message.text}</p>
      )}
    </div>
  );
}
