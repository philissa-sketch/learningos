import { useState } from 'react';
import { wordProgress } from '../../lib/writingCheck.js';
import { MAX_ASSIGNMENT_SOURCES, distinctSourceCount } from '../../lib/assignmentSources.js';
import { academyContent } from '../../content/academyContent.js';
import { SaveToDriveButton } from './SaveToDriveButton.jsx';
import { useOwnWords } from '../Writing/useOwnWords.js';

const { sizeFor = () => null } = academyContent().academicCenter;

/**
 * WHERE HE ACTUALLY WRITES THE REPORT.
 *
 * ---- WHY THIS EXISTS (Aug 14, 2026) ----
 *
 * The parent: "for his book reports I want him to do them in the app. Add the
 * notes and structure in that area where it list, the rough draft, and edit and
 * finish."
 *
 * Everything this needs was already here except the writing. The milestones
 * already name the four weeks — Read the book, Notes & structure, Rough draft,
 * Edit & finish. Every format already carries a `sections` array that is
 * literally the outline he is supposed to follow. What was missing was any
 * surface to type on. He could tick "Rough draft" and the app held no draft.
 *
 * Which means, in practice, the report got written somewhere else and ticked
 * here — so the app recorded that a book report happened and held no evidence
 * of it. For a homeschool portfolio that is exactly backwards: the artifact IS
 * the record, and a checkbox is not an artifact.
 *
 * ---- THREE DECISIONS ----
 *
 * **The outline is pre-loaded, not described.** Pressing "Start from the
 * outline" drops the format's own sections in as headings with blank lines
 * under them. A twelve-year-old staring at an empty box and a bulleted list of
 * requirements somewhere above it has to hold the structure in his head; this
 * puts it on the page where he is writing. The button never overwrites work —
 * it is only offered while the box is empty.
 *
 * **Notes and draft are separate boxes.** Collapsing them into one would
 * quietly delete the planning week the milestone exists to protect. They are
 * different kinds of thinking, seven days apart.
 *
 * **The checklist becomes tickable at the end.** It was a static bulleted list
 * of things to check — the same information, but nothing to do with it. On the
 * Edit & finish step it is what he works through.
 */
export function AssignmentWriter({ assignment, format, steps, onSave, onSaveSources, defaultOpen = false }) {
  const [notes, setNotes] = useState(assignment.notesText || '');
  const [draft, setDraft] = useState(assignment.draftText || '');
  const [final, setFinal] = useState(assignment.finalText || '');
  // Open when he arrived here from a row that named THIS assignment -- a box he
  // has to find and expand after being sent to the work is the same hunt the
  // link was meant to end. (Oct 3, 2026.)
  const [open, setOpen] = useState(Boolean(defaultOpen));
  const [msg, setMsg] = useState(null);
  const [checked, setChecked] = useState({});
  /**
   * One blank row is always on the page. A list that starts empty behind an
   * "Add a source" button reads as optional; a row with two empty boxes in it
   * reads as part of the work.
   */
  const [sources, setSources] = useState(() =>
    (assignment.sources || []).map((s) => ({ claim: s.claim || '', url: s.url || '', addedAt: s.addedAt }))
  );
  const [sourceErrors, setSourceErrors] = useState({});
  const [sourceMsg, setSourceMsg] = useState(null);

  const sourceRows = sources.length ? sources : [{ claim: '', url: '' }];
  const setSourceRow = (i, patch) => {
    const next = sourceRows.map((row, j) => (j === i ? { ...row, ...patch } : row));
    setSources(next);
  };
  const addSourceRow = () => setSources([...sourceRows, { claim: '', url: '' }]);
  const removeSourceRow = (i) => {
    const next = sourceRows.filter((_, j) => j !== i);
    setSources(next.length ? next : [{ claim: '', url: '' }]);
  };
  const saveSources = async () => {
    if (!onSaveSources) return;
    const res = await onSaveSources(assignment.id, sourceRows);
    const byIndex = {};
    for (const e of res?.errors || []) byIndex[e.index] = e.error;
    setSourceErrors(byIndex);
    setSourceMsg(
      res?.ok
        ? (res.errors || []).length
          ? `Saved ${res.saved} — ${(res.errors || []).length} still to finish`
          : `Saved ${res.saved} source${res.saved === 1 ? '' : 's'}`
        : res?.error || 'That did not save.'
    );
    setTimeout(() => setSourceMsg(null), 3000);
  };
  const savedSources = assignment.sources || [];
  const distinctSources = distinctSourceCount(savedSources);

  const words = (t) => (t.trim() ? t.trim().split(/\s+/).filter(Boolean).length : 0);
  const notesDirty = notes !== (assignment.notesText || '');
  const draftDirty = draft !== (assignment.draftText || '');
  const finalDirty = final !== (assignment.finalText || '');

  /** How long it is supposed to be — see FORMAT_SIZE in reportFormats.js. */
  const size = sizeFor(format);
  const draftProgress = wordProgress(size, words(draft));
  const finalProgress = wordProgress(size, words(final));

  // Which week he is on, so the right box is emphasised rather than both
  // shouting at once.
  /**
   * `steps` is optional. Portfolio Entries have no milestone template, and
   * requiring them is what kept this whole box off those cards until Sept 24
   * 2026. With no steps nothing is highlighted as "this week", which is the
   * correct answer for an assignment written in one sitting.
   */
  const stepDone = (id) => (steps || []).some((s) => s.id === id && s.completedAt);
  const onNotesWeek = stepDone('read') && !stepDone('notes');
  const onDraftWeek = stepDone('notes') && !stepDone('draft');
  const onPolishWeek = stepDone('draft') && !stepDone('polish');

  const outlineTemplate = (format?.sections || []).map((s) => `${s.toUpperCase()}\n\n`).join('\n');

  // Paste is off in the draft and the final copy, on in research notes
  // (parent's choice, Dec 20, 2026). Typing time is kept per box.
  const ownDraft = useOwnWords('draft:' + assignment.id, { startMs: assignment.draftTextTypingMs });
  const ownFinal = useOwnWords('final:' + assignment.id, { startMs: assignment.finalTextTypingMs });

  const save = async (field, text) => {
    const own = field === 'draft' ? ownDraft : field === 'final' ? ownFinal : null;
    const res = await onSave(assignment.id, field, text, own ? { typingMs: own.typingMs() } : undefined);
    setMsg(res?.ok ? `Saved — ${res.wordCount} words` : res?.error || 'That did not save.');
    setTimeout(() => setMsg(null), 2000);
  };

  const written = words(notes) + words(draft) + words(final);

  return (
    <div className="mt-3 border-t border-space-700 pt-2">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-2 text-left"
      >
        <span className="text-[10px] font-display uppercase tracking-widest text-signal-cyan">
          Write it here
        </span>
        <span className="text-[11px] text-ink-500">
          {written > 0 ? `${written} words written · ` : ''}
          {open ? 'Hide' : 'Open'}
        </span>
      </button>

      {open && (
        <div className="mt-2 space-y-3">
          {/* ---- NOTES & STRUCTURE ---- */}
          <div
            className={
              'rounded-lg border p-3 ' +
              (onNotesWeek ? 'border-signal-cyan/40 bg-signal-cyan/5' : 'border-space-700 bg-space-950')
            }
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-xs font-700 text-ink-100">
                Notes &amp; structure
                {onNotesWeek && <span className="ml-2 text-[10px] text-signal-cyan">this week</span>}
              </p>
              <span className="text-[11px] text-ink-600">{words(notes)} words</span>
            </div>
            <p className="mt-0.5 text-[11px] text-ink-500">
              {(steps || []).length > 0
                ? 'The moments you marked while reading, and the three or four points the report will make.'
                : 'Your plan — the measurements, the labels, and what you want to say about each part.'}
            </p>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={5}
              placeholder="Page 41 — Salva loses his uncle. Use this for the section on what he survives…"
              className="mt-2 w-full resize-y rounded-md border border-space-600 bg-space-900 px-2.5 py-2 text-sm text-ink-100 placeholder:text-ink-600 focus:border-signal-cyan focus:outline-none"
            />
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => save('notes', notes)}
                disabled={!notesDirty}
                className={
                  'rounded-md px-3 py-1 text-xs font-display font-700 transition ' +
                  (notesDirty ? 'bg-signal-cyan text-space-950 hover:brightness-110' : 'border border-space-700 text-ink-600')
                }
              >
                Save notes
              </button>
              {assignment.notesText && !notesDirty && <span className="text-[11px] text-ink-600">Saved</span>}
            </div>
          </div>

          {/*
            ---- WHERE EACH FACT CAME FROM. (Nov 26, 2026.) ----

            A research report arrived naming three institutions in its prose
            and linking to none of them, and one of the three described a kind
            of document that organisation does not publish. Every fact in it
            was correct and not one could be checked.

            This record was part of the reason: it held notes, a draft, a
            finished draft, feedback and a grade, and nowhere to name a source.
            The assignment asked where the facts came from and the app gave him
            no box to answer in.

            A claim sits next to the link it came from, rather than a list of
            links at the end. Three links at the bottom prove three pages were
            opened; they do not say which sentence came from which page, and
            that is the only question that matters when a claim turns out to be
            wrong. It is also the shape that is easiest to produce without
            reading anything.
          */}
          <div className={'rounded-lg border p-3 ' + (onNotesWeek ? 'border-signal-cyan/40 bg-signal-cyan/5' : 'border-space-700 bg-space-950')}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-xs font-700 text-ink-100">Where each fact came from</p>
              <span className="text-[11px] text-ink-600">
                {savedSources.length > 0
                  ? `${savedSources.length} saved · ${distinctSources} ${distinctSources === 1 ? 'page' : 'pages'}`
                  : 'none yet'}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-ink-500">
              For each fact you use, paste the link you found it on. If you cannot find the
              link again, leave the fact out — a fact you cannot point to is not evidence yet.
            </p>

            <div className="mt-2 space-y-2">
              {sourceRows.map((row, i) => (
                <div key={i} className="rounded-md border border-space-700 bg-space-900 p-2">
                  <div className="flex items-start gap-2">
                    <span className="mt-1.5 w-4 shrink-0 text-right text-[11px] text-ink-600">{i + 1}</span>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <input
                        type="text"
                        value={row.claim}
                        onChange={(e) => setSourceRow(i, { claim: e.target.value })}
                        placeholder="The fact — e.g. Mars air is less than 1% as thick as Earth's"
                        className="w-full rounded border border-space-600 bg-space-950 px-2 py-1 text-sm text-ink-100 placeholder:text-ink-600 focus:border-signal-cyan focus:outline-none"
                      />
                      <input
                        type="url"
                        inputMode="url"
                        value={row.url}
                        onChange={(e) => setSourceRow(i, { url: e.target.value })}
                        placeholder="The link you read it on"
                        className="w-full rounded border border-space-600 bg-space-950 px-2 py-1 text-xs text-ink-300 placeholder:text-ink-600 focus:border-signal-cyan focus:outline-none"
                      />
                      {sourceErrors[i] && (
                        <p className="text-[11px] text-signal-amber">{sourceErrors[i]}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeSourceRow(i)}
                      aria-label={`Remove source ${i + 1}`}
                      className="mt-1 shrink-0 rounded px-1.5 text-xs text-ink-600 hover:text-signal-red"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={saveSources}
                className="rounded-md bg-signal-cyan px-3 py-1 text-xs font-display font-700 text-space-950 transition hover:brightness-110"
              >
                Save sources
              </button>
              {sourceRows.length < MAX_ASSIGNMENT_SOURCES && (
                <button
                  type="button"
                  onClick={addSourceRow}
                  className="rounded-md border border-space-700 px-3 py-1 text-xs font-display text-ink-300 transition hover:border-signal-cyan hover:text-ink-100"
                >
                  Add another
                </button>
              )}
              {sourceMsg && <span className="text-[11px] text-ink-400">{sourceMsg}</span>}
            </div>
          </div>

          {/* ---- ROUGH DRAFT ---- */}
          <div
            className={
              'rounded-lg border p-3 ' +
              (onDraftWeek ? 'border-signal-cyan/40 bg-signal-cyan/5' : 'border-space-700 bg-space-950')
            }
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-xs font-700 text-ink-100">
                Rough draft
                {onDraftWeek && <span className="ml-2 text-[10px] text-signal-cyan">this week</span>}
              </p>
              {/*
                THE COUNTER SAYS WHAT IT IS COUNTING TOWARD. (Aug 26, 2026.)

                It read "0 words" — a number with no target beside it, which is
                the same fault as "one paragraph a day" with no total. Once the
                format's size is known the counter says where he is against it,
                and goes green when he arrives.
              */}
              <span
                className={
                  'text-[11px] ' +
                  (draftProgress?.state === 'in-range'
                    ? 'text-signal-green'
                    : draftProgress?.state === 'over'
                      ? 'text-ink-400'
                      : 'text-ink-600')
                }
              >
                {draftProgress ? draftProgress.label : `${words(draft)} words`}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-ink-500">
              {size?.pace || 'One paragraph a day against the points from last week.'}{' '}
              Evidence from the book for each.
            </p>
            {size && (
              <p className="mt-0.5 text-[11px] font-display font-700 text-ink-300">
                Target: {size.headline}
              </p>
            )}

            {/* The outline is put ON THE PAGE, not described above it. Offered
                only while the box is empty, so it can never eat his work. */}
            {format?.sections?.length > 0 && draft.trim() === '' && (
              <button
                type="button"
                onClick={() => setDraft(outlineTemplate)}
                className="mt-2 rounded-md border border-space-600 px-2.5 py-1 text-[11px] font-display text-ink-300 transition hover:border-signal-cyan hover:text-signal-cyan"
              >
                Start from the outline ({format.sections.length} sections)
              </button>
            )}

            <textarea
              {...ownDraft.boxProps}
              value={draft}
              onChange={(e) => { ownDraft.typed(); setDraft(e.target.value); }}
              rows={12}
              placeholder="Write the report here. It does not have to be good yet — that is what Edit &amp; finish is for."
              className="mt-2 w-full resize-y rounded-md border border-space-600 bg-space-900 px-2.5 py-2 text-sm leading-relaxed text-ink-100 placeholder:text-ink-600 focus:border-signal-cyan focus:outline-none"
            />
            {ownDraft.notice && <p className="mt-1 text-xs text-signal-amber">{ownDraft.notice}</p>}
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => save('draft', draft)}
                disabled={!draftDirty}
                className={
                  'rounded-md px-3 py-1 text-xs font-display font-700 transition ' +
                  (draftDirty ? 'bg-signal-cyan text-space-950 hover:brightness-110' : 'border border-space-700 text-ink-600')
                }
              >
                Save draft
              </button>
              {assignment.draftText && !draftDirty && <span className="text-[11px] text-ink-600">Saved</span>}
              {draftDirty && <span className="text-[11px] text-signal-amber">Not saved yet</span>}
            </div>
          </div>

          {/*
            ====================================================================
            ---- EDIT & FINISH — AND SOMEWHERE TO ACTUALLY FINISH IT. ----
            ====================================================================

            (Aug 26, 2026.) The parent: **"there isn't a location for the edit
            and finish. Is he to write this in Google Docs?"**

            No — and the fact that the screen left that open was the bug. This
            step had a proofreading checklist and nothing to proofread INTO. The
            rough draft box was the only writing surface in the app, so
            "finish it" could only mean finish it somewhere else, and the
            portfolio would then hold a rough draft and a tick.

            THE FINAL COPY IS ITS OWN FIELD. Editing the draft in place would
            have been less code and would have destroyed the evidence: revision
            is what this week teaches, and the difference between the two texts
            is the only proof it happened. He copies the draft over with one
            button and fixes it there, and the record keeps both.

            The checklist stays exactly where it was, beneath the box it is
            about, and still does not persist — see the note at the bottom.
          */}
          {(format?.checklist?.length > 0 || assignment.draftText || draft.trim()) && (
            <div
              className={
                'rounded-lg border p-3 ' +
                (onPolishWeek ? 'border-signal-green/40 bg-signal-green/5' : 'border-space-700 bg-space-950')
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-xs font-700 text-ink-100">
                  Edit &amp; finish
                  {onPolishWeek && <span className="ml-2 text-[10px] text-signal-green">this week</span>}
                </p>
                <span
                  className={
                    'text-[11px] ' +
                    (finalProgress?.state === 'in-range'
                      ? 'text-signal-green'
                      : finalProgress?.state === 'over'
                        ? 'text-ink-400'
                        : 'text-ink-600')
                  }
                >
                  {finalProgress ? finalProgress.label : `${words(final)} words`}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-ink-500">
                The finished copy goes here — not in another program. Bring the draft over, fix it,
                and this is the version that is turned in and graded.
              </p>

              {/* Offered only while the box is empty, so it can never eat his work. */}
              {final.trim() === '' && draft.trim() !== '' && (
                <button
                  type="button"
                  onClick={() => setFinal(draft)}
                  className="mt-2 rounded-md border border-space-600 px-2.5 py-1 text-[11px] font-display text-ink-300 transition hover:border-signal-green hover:text-signal-green"
                >
                  Bring the rough draft over ({words(draft)} words)
                </button>
              )}

              <textarea
                {...ownFinal.boxProps}
                value={final}
                onChange={(e) => { ownFinal.typed(); setFinal(e.target.value); }}
                rows={12}
                placeholder="The finished version. Fix the spelling, the grammar, and the sentences that did not come out right."
                className="mt-2 w-full resize-y rounded-md border border-space-600 bg-space-900 px-2.5 py-2 text-sm leading-relaxed text-ink-100 placeholder:text-ink-600 focus:border-signal-green focus:outline-none"
              />
              {ownFinal.notice && <p className="mt-1 text-xs text-signal-amber">{ownFinal.notice}</p>}
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => save('final', final)}
                  disabled={!finalDirty}
                  className={
                    'rounded-md px-3 py-1 text-xs font-display font-700 transition ' +
                    (finalDirty ? 'bg-signal-green text-space-950 hover:brightness-110' : 'border border-space-700 text-ink-600')
                  }
                >
                  Save final copy
                </button>
                {assignment.finalText && !finalDirty && <span className="text-[11px] text-ink-600">Saved</span>}
                {finalDirty && <span className="text-[11px] text-signal-amber">Not saved yet</span>}
              </div>

              {/* The checklist only exists once a format has been chosen. The box
                  above does not depend on one — a finished report needs
                  somewhere to live whether or not his mother has picked the
                  format yet. */}
              {format?.checklist?.length > 0 && (
                <>
              <p className="mt-3 text-[11px] text-ink-500">
                Read it out loud once — it catches more than proofreading does. Then work through these.
              </p>
              <div className="mt-2 space-y-1">
                {format.checklist.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setChecked((c) => ({ ...c, [item]: !c[item] }))}
                    className="flex w-full items-start gap-2 text-left"
                  >
                    <span
                      className={
                        'mt-0.5 h-3.5 w-3.5 flex-none rounded border ' +
                        (checked[item] ? 'border-signal-green bg-signal-green' : 'border-space-600')
                      }
                    />
                    <span className={'text-xs ' + (checked[item] ? 'text-ink-500 line-through' : 'text-ink-300')}>
                      {item}
                    </span>
                  </button>
                ))}
              </div>
              {/* Deliberately not persisted. This is a pre-flight check he runs
                  while editing, not a record — the record is the draft above and
                  the grade his mother gives it. Storing it would create a second
                  half-done checklist to reconcile with the milestones. */}
              <p className="mt-2 text-[10px] text-ink-600">
                This list resets — it is for working through now, not a record.
              </p>
                </>
              )}
            </div>
          )}

          {msg && <p className="text-[11px] font-display text-signal-green">{msg}</p>}
        </div>
      )}

      {/* A second copy outside the browser. Reads the boxes as they are NOW.
          Outside the collapsible box ON PURPOSE: the parent, Oct 3 -- "The only
          thing I see is to save the drive link." It lived inside "Write it
          here", closed by default, so the card showed only the photo-link field. */}
      <SaveToDriveButton
        build={() => ({
          date: assignment.dueDate,
          subject: (academyContent().subjects?.SUBJECT_LABELS || {})[assignment.subject] || assignment.subject,
          title: assignment.title,
          byline: [assignment.type, assignment.dueDate ? `due ${assignment.dueDate}` : null].filter(Boolean).join(' · '),
          sections: [
            { heading: 'Notes & structure', text: notes },
            { heading: 'Rough draft', text: draft },
            { heading: 'Finished copy', text: final }
          ]
        })}
      />
    </div>
  );
}
