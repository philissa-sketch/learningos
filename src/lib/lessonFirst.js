/**
 * A PROJECT WAITS FOR THE LESSON THAT TEACHES IT. (Dec 29, 2026.)
 *
 * The parent: "Make sure all projects are lesson based." Until now a project
 * came due on its date whether or not the learner had reached the lesson it
 * draws on. A school turns this on with schoolYear.LESSONS_FIRST.
 *
 * What a project needs is written on the project itself:
 *   an assignment slot     needsLesson (a lesson id) or needsUnit (the title of
 *                          a unit on the school's online course). needsBook names
 *                          an assigned book, and never holds anything
 *   a hands-on project     relatedLessonId or relatedUnit
 * Lessons are taken in order, so naming the last one needed covers the rest.
 *
 * Three things are never held: finished work, work with anything turned in,
 * and a project naming a lesson or unit this learner's year does not have (it
 * could never open; verify-projects-lesson-based catches that before a deploy).
 *
 * When the lesson is done after the old due date, or in its last week, the
 * project is due on the first open Friday at least a week later, so nothing
 * arrives already late. That date is worked out, never saved.
 */
import { academyContent } from '../content/academyContent.js';
import { findProjectById } from '../content/slots/projects.js';
import { lessonsComeFirst } from '../content/slots/schoolYear.js';
import { isLessonCleared } from '../engine/lessonScoring.js';
import { deadlineBlockedOn } from './plannerFeeds.js';
import { holdsWork } from './retiredSlots.js';
import { addDays, parseDateStr, toDateStr } from './scheduler.js';

/** { lesson } or { unit } or null, for a slot id or a hands-on project id. */
export function needOf(content, id) {
  if (!id) return null;
  const project = findProjectById(content, id);
  if (project) {
    if (project.relatedLessonId) return { lesson: project.relatedLessonId };
    return project.relatedUnit ? { unit: project.relatedUnit } : null;
  }
  for (const quarters of Object.values(content?.academicCenter?.quarterlyAcademicPlaceholders || {})) {
    for (const rows of Object.values(quarters || {})) {
      const slot = (rows || []).find((r) => r.slotId === id);
      if (!slot) continue;
      if (slot.needsLesson) return { lesson: slot.needsLesson };
      return slot.needsUnit ? { unit: slot.needsUnit } : null;
    }
  }
  return null;
}

/** The first Friday at least a week after `day` that work may be due on. */
export function fridayAfter(day) {
  const from = addDays(parseDateStr(day), 7);
  const friday = addDays(from, (5 - from.getDay() + 7) % 7);
  for (let week = 0; week < 5; week += 1) {
    const d = toDateStr(addDays(friday, week * 7));
    if (!deadlineBlockedOn(d)) return d;
  }
  return toDateStr(friday);
}

const localDay = (value) => {
  if (!value) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : toDateStr(d);
};

export function makeLessonGate({ lessonProgress = {}, units = [], academicAssignments = [], writingEntries = [] } = {}) {
  const content = academyContent();
  const on = lessonsComeFirst(content);
  const lessons = new Map((content.lessons?.allLessons || []).map((l) => [l.id, l]));
  const rows = new Map(academicAssignments.map((a) => [a.id, a]));
  const written = new Set(writingEntries.map((e) => e.promptId));
  const memo = new Map();

  /** { waitingOn: title | null, openedOn: 'YYYY-MM-DD' | null } */
  const stateOf = (id) => {
    if (!on || !id) return { waitingOn: null, openedOn: null };
    if (!memo.has(id)) memo.set(id, read(needOf(content, id)));
    return memo.get(id);
  };
  const read = (need) => {
    if (need?.lesson && lessons.has(need.lesson)) {
      const lesson = lessons.get(need.lesson);
      const p = lessonProgress[need.lesson];
      return isLessonCleared(p, lesson)
        ? { waitingOn: null, openedOn: localDay(p.lastCompletedDate) }
        : { waitingOn: lesson.title, openedOn: null };
    }
    if (need?.unit) {
      const mine = units.filter((u) => u.skillTitle === need.unit);
      const done = mine.find((u) => u.completed);
      if (done) return { waitingOn: null, openedOn: localDay(done.completedAt) };
      if (mine.length) return { waitingOn: need.unit, openedOn: null };
    }
    return { waitingOn: null, openedOn: null };
  };

  /** The saved assignment behind a list row, or the row itself when it is one. */
  const recordOf = (item) => {
    if (item.slotId) return item;
    const academic = item.source === 'academic' || (item.source === 'milestone' && item.recordSource === 'academic');
    return academic ? rows.get(item.recordId) || null : null;
  };
  const stateOfItem = (item) => {
    if (!on || !item || item.done || item.completedAt || item.status === 'completed') return {};
    const record = recordOf(item);
    // A ticked step with nothing turned in is not work here: the ticks are kept
    // and come back with the project.
    if (record && holdsWork({ ...record, milestones: [] })) return {};
    return stateOf(record?.slotId || item.promptId);
  };

  return {
    /** May this project or prompt id be offered? Anything already written up may. */
    ready: (id) => written.has(id) || !stateOf(id).waitingOn,
    /** The title of the lesson this row is waiting for, or null. */
    waitingOn: (item) => stateOfItem(item).waitingOn || null,
    /** The rows that may be listed, with a fair date on any that opened late. */
    list: (items) => (!on ? items || [] : (items || []).flatMap((item) => {
      const { waitingOn, openedOn } = stateOfItem(item);
      if (waitingOn) return [];
      if (!openedOn || !item.dueDate) return [item];
      const fair = fridayAfter(openedOn);
      return [fair > item.dueDate && addDays(parseDateStr(openedOn), 7) > parseDateStr(item.dueDate)
        ? { ...item, dueDate: fair, movedFrom: item.dueDate } : item];
    }))
  };
}
