import { useEffect, useState } from 'react';
import { normalizeEvidenceUrl } from '../../lib/driveLinks.js';
import { useAppStore } from '../../store/useAppStore.js';
import { shrinkImage } from '../../lib/imageShrink.js';

/**
 * ---- THE PHOTO OF THE BUILD. (Sept 24, 2026.) ----
 *
 * The parent, looking at the cell-model card: *"There isn't a link for the
 * writing or to upload the picture of the project."*
 *
 * The format's own first line is **"The finished thing, photographed or
 * handed over"**, and its checklist ends with *"Photographed it for the
 * record"* — the card asked for a photo and gave him nowhere to put one. A
 * portfolio entry whose evidence is a model is the one kind of work where
 * the photo IS the submission.
 *
 * ---- WHY A LINK AND NOT AN UPLOAD ----
 *
 * This app stores no files, on purpose, and that rule is load-bearing rather
 * than lazy: the two computers trade a hand-carried JSON file every day, and
 * photographs inside it would make that file too big to move. Photos already
 * have a home — the Portfolio Projects folder in her Drive, which the
 * compliance packet already points at.
 *
 * So the flow is: open the folder, upload from the phone, paste the link
 * back. The link travels in the daily export, which means she can open the
 * photo from her own machine while she grades — which an upload trapped in
 * his browser could never have done.
 *
 * ---- WHERE THE FOLDER LINK COMES FROM. (Sept 28, 2026.) ----
 *
 * It is read live from the parent's own saved link, not from a constant. This
 * card used to point at a folder id baked into the code, and the parent found
 * it the honest way: **"this link leads to 404 error message."** The folder
 * had been deleted and nothing in the app could tell — an external id is a
 * string the app cannot check.
 *
 * With no folder linked the card says so and says where to set one. Step 2
 * below is the only step that needs a folder, so the other two still stand:
 * he can take the photo and paste its link whatever the parent has set up.
 */
export function BuildPhotoLink({ assignment, onSave }) {
  const [value, setValue] = useState(assignment.photoUrl || '');
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const saved = assignment.photoUrl || null;
  const dirty = value.trim() !== (saved || '');
  const folder = useAppStore((s) => s.evidenceLinks?.portfolio) || null;

  async function save() {
    if (busy) return;
    const checked = normalizeEvidenceUrl(value);
    if (!checked.ok) {
      setMsg(checked.error);
      return;
    }
    setBusy(true);
    const res = await onSave(assignment.id, checked.url);
    setMsg(res?.ok ? (checked.url ? 'Photo linked.' : 'Photo link removed.') : res?.error || 'That did not save.');
    setBusy(false);
    setTimeout(() => setMsg(null), 2500);
  }

  return (
    <div className="mt-3 border-t border-space-700 pt-2">
      <p className="text-[10px] font-display uppercase tracking-widest text-signal-cyan">
        Photo of the build
      </p>

      {saved ? (
        <p className="mt-1 text-xs text-ink-300">
          Linked ·{' '}
          <a href={saved} target="_blank" rel="noreferrer" className="text-signal-cyan underline">
            Open the photo ↗
          </a>
        </p>
      ) : (
        <ol className="mt-1 space-y-0.5 text-xs text-ink-400">
          <li>1. Take the photo of the finished build.</li>
          <li>
            2.{' '}
            {folder ? (
              <>
                <a href={folder} target="_blank" rel="noreferrer" className="text-signal-cyan underline">
                  Open the Portfolio Projects folder ↗
                </a>{' '}
                and upload it there.
              </>
            ) : (
              <span className="text-ink-500">
                Upload it wherever your photos are kept. No Portfolio Projects folder is linked
                yet — a grown-up can set one in the Parent Dashboard, under Records.
              </span>
            )}
          </li>
          <li>3. Copy its link and paste it below, so it travels with your work.</li>
        </ol>
      )}

      <div className="mt-2 flex flex-wrap gap-2">
        <input
          type="url"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="https://drive.google.com/..."
          className="min-w-0 flex-1 rounded-md border border-space-600 bg-space-900 px-2.5 py-1.5 text-sm text-ink-100 placeholder:text-ink-600 focus:border-signal-cyan focus:outline-none"
        />
        <button
          type="button"
          onClick={save}
          disabled={!dirty || busy}
          className={
            'rounded-md px-3 py-1.5 text-xs font-display font-700 transition ' +
            (dirty && !busy ? 'bg-signal-cyan text-space-950 hover:brightness-110' : 'border border-space-700 text-ink-600')
          }
        >
          {saved && !value.trim() ? 'Remove' : 'Save photo link'}
        </button>
      </div>
      {msg && <p className="mt-1 text-[11px] text-ink-400">{msg}</p>}
    </div>
  );
}

/** True only for a real picture Blob (an import can leave an empty husk). */
export function isPhotoBlob(v) {
  return typeof Blob !== 'undefined' && v instanceof Blob && v.size > 0;
}

/**
 * The attached photo of a build, as a picture (Dec 20, 2026). Shared by his
 * assignment card and her grading screen, so both show the same thing.
 */
export function AssignmentPhotoThumb({ assignment, className = '' }) {
  const [url, setUrl] = useState(null);
  const file = assignment?.photoFile;
  useEffect(() => {
    if (!isPhotoBlob(file)) { setUrl(null); return undefined; }
    const u = URL.createObjectURL(file);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);
  if (!url) return null;
  return (
    <a href={url} target="_blank" rel="noreferrer" className={'block ' + className}>
      <img src={url} alt={assignment.photoName || 'Photo of the build'} className="max-h-56 rounded-md border border-space-700 object-contain" />
    </a>
  );
}

/**
 * "Add photo" — the picture itself, from the computer. No Drive needed, and
 * it travels to the other computer in his export file.
 */
export function BuildPhotoFile({ assignment }) {
  const attach = useAppStore((s) => s.attachAssignmentPhoto);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const has = isPhotoBlob(assignment.photoFile);
  async function pick(e) {
    const chosen = e.target.files?.[0];
    e.target.value = '';
    if (!chosen || busy) return;
    setBusy(true);
    const small = await shrinkImage(chosen);
    const res = await attach(assignment.id, small);
    setMsg(res?.ok ? 'Photo added. It goes to the other computer with your next export.' : res?.error || 'That did not save.');
    setBusy(false);
    setTimeout(() => setMsg(null), 3500);
  }
  return (
    <div className="mt-3 border-t border-space-700 pt-2">
      <p className="text-[10px] font-display uppercase tracking-widest text-signal-cyan">Photo of the build</p>
      <AssignmentPhotoThumb assignment={assignment} className="mt-2" />
      <label className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-md bg-signal-cyan px-3 py-1.5 text-xs font-display font-700 text-space-950 hover:brightness-110">
        {busy ? 'Saving…' : has ? 'Change photo' : 'Add photo'}
        <input type="file" accept="image/*" className="hidden" onChange={pick} disabled={busy} />
      </label>
      {has && (
        <button type="button" onClick={() => attach(assignment.id, null)} className="ml-2 text-[11px] text-ink-500 underline">
          Remove
        </button>
      )}
      {msg && <p className="mt-1 text-[11px] text-ink-400">{msg}</p>}
    </div>
  );
}
