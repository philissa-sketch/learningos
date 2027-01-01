/**
 * A DROPPED ASSIGNMENT THAT WAS MARKED "IN PROGRESS" BUT HOLDS NOTHING.
 * (Dec 28, 2026.)
 *
 * The start-up clean-up deletes a retired slot's row only when it was never
 * touched, and the auto-delete guard refuses any row marked in progress. That
 * is right for deleting. It also meant an assignment a parent had dropped
 * stayed on the learner's list for ever if anyone had once tapped a status.
 *
 * So such a row is left out of the lists and stays saved on disk. A row with
 * anything turned in (a grade, a finish date, writing, a photo, a source, a
 * reflection, a ticked step) is work, and is always shown.
 */
const WORK = [
  'grade', 'gradedAt', 'completedAt', 'notesText', 'draftText', 'finalText',
  'photoUrl', 'photoFile', 'reflection'
];

export function holdsWork(row) {
  return WORK.some((f) => Boolean(row?.[f]))
    || (Array.isArray(row?.sources) && row.sources.length > 0)
    || (row?.milestones || []).some((m) => m.completedAt);
}

export function withoutRetiredSlots(rows, retiredSlotIds = []) {
  const retired = new Set(retiredSlotIds);
  if (!retired.size) return rows;
  return rows.filter((r) => !retired.has(r.slotId) || holdsWork(r));
}

/**
 * The same, for rows arriving in the other computer's file. "Marked finished"
 * with nothing attached is not work here: the local copy may be hidden, so the
 * merge cannot see that it was reopened, and would add the row again.
 */
export function withoutEmptyRetired(rows, retiredSlotIds = []) {
  const retired = new Set(retiredSlotIds);
  return rows.filter((r) => !retired.has(r?.slotId) || holdsWork({ ...r, completedAt: null }));
}

/**
 * A SLOT THE PARENT DROPPED FROM THE COURSE, EVEN IF IT WAS STARTED. (Jan 1, 2027.)
 *
 * A retired slot stays on the list when anything was ticked on it. A dropped
 * slot goes further: the parent took the whole topic out of the school, so a
 * row is left out of the lists unless it was actually finished or graded.
 * Ticked steps and an "in progress" status do not keep it, because the topic
 * itself is gone. Nothing is deleted: the row stays saved on disk, and a
 * graded or finished row is always shown.
 */
export function wasFinished(row) {
  return Boolean(row?.grade || row?.gradedAt || row?.completedAt);
}

export function withoutDroppedSlots(rows, droppedSlotIds = []) {
  const dropped = new Set(droppedSlotIds);
  if (!dropped.size) return rows;
  return (rows || []).filter((r) => !dropped.has(r?.slotId) || wasFinished(r));
}
