import { useEffect, useMemo, useState } from 'react';
import { useAppStore } from '../../store/useAppStore.js';
import { parseCsv, detectColumns, studentsIn, planKhanImport, lowScoresBySubject } from '../../lib/khanImport.js';
import { runAutoBackup } from '../../lib/autoBackup.js';
import { downloadFullBackup } from '../../lib/fullBackup.js';
import { isActivityFile, parseActivityFile, stuckSkills } from '../../lib/khanActivity.js';

/** Back up before any write: the backup folder if set up, otherwise a download. */
async function backUpFirst() {
  const auto = await runAutoBackup({ force: true });
  if (auto?.ok) return true;
  try { await downloadFullBackup(); return true; } catch { return false; }
}

const NO_BACKUP = 'Could not make a backup first, so nothing was imported. Try Storage Safety > Download a full backup, then import again.';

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
  const loadKhanActivityRows = useAppStore((s) => s.loadKhanActivityRows);
  const importKhanActivity = useAppStore((s) => s.importKhanActivity);
  const [file, setFile] = useState(null); // { name, headers, records }
  const [student, setStudent] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  const [activity, setActivity] = useState(null); // { name, rows } from a weekly activity file
  const [stored, setStored] = useState([]);       // khanActivity rows already imported

  useEffect(() => { loadKhanActivityRows().then(setStored).catch(() => setStored([])); }, [loadKhanActivityRows]);
  const stuck = useMemo(() => stuckSkills(stored), [stored]);
  const newActivityCount = useMemo(() => {
    if (!activity) return 0;
    const have = new Set(stored.map((r) => r.key));
    return activity.rows.filter((r) => !have.has(r.key)).length;
  }, [activity, stored]);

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
    if (isActivityFile(headers)) {
      setFile(null);
      setActivity({ name: f.name, rows: parseActivityFile(text).rows });
      return;
    }
    setActivity(null);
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
      const backedUp = await backUpFirst();
      if (!backedUp) {
        setMessage({ tone: 'bad', text: NO_BACKUP });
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

  async function onImportActivity() {
    if (!activity || activity.rows.length === 0) return;
    setBusy(true);
    setMessage(null);
    try {
      if (!(await backUpFirst())) {
        setMessage({ tone: 'bad', text: NO_BACKUP });
        return;
      }
      // Adds new lines and refreshes repeats (same key). Never deletes.
      setStored(await importKhanActivity(activity.rows));
      setMessage({ tone: 'good', text: `Imported ${newActivityCount} new activity line${newActivityCount === 1 ? '' : 's'}. A backup was made first.` });
      setActivity(null);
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
        Choose the weekly <b>khan-activity</b> file from your LearningOS folder (Claude leaves it there), or the assignment CSV from
        your Khan teacher account (Reports → Assignments → Download CSV).
        Nothing you entered is ever changed or deleted, and a backup is made first.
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

      {activity && (
        <div className="mt-4 text-sm">
          <b>Weekly activity file:</b> {activity.rows.length} lines, {newActivityCount} new.
          <div>
            <button
              type="button"
              disabled={busy || activity.rows.length === 0}
              onClick={onImportActivity}
              className="mt-2 rounded bg-indigo-600 px-4 py-2 font-semibold text-white disabled:opacity-50"
            >
              {busy ? 'Backing up and importing…' : 'Back up, then import activity'}
            </button>
          </div>
        </div>
      )}

      {stored.length > 0 && (
        <div className="mt-4 text-sm">
          <b className={stuck.length ? 'text-red-700' : 'text-emerald-700'}>
            {stuck.length ? `Stuck skills, last 4 weeks (${stuck.length})` : 'No stuck skills in the last 4 weeks'}
          </b>
          {stuck.length > 0 && list(stuck, (s) => `${s.activity} (${s.course}): best ${s.best}%, ${s.attempts} tr${s.attempts === 1 ? 'y' : 'ies'}, not yet Proficient`)}
        </div>
      )}

      {message && (
        <p className={`mt-3 text-sm ${message.tone === 'good' ? 'text-emerald-700' : 'text-red-700'}`}>{message.text}</p>
      )}
    </div>
  );
}
