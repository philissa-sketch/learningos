// ---------------------------------------------------------------------------
// THE SUNDAY MATERIALS LIST — Dec 28 2026.
//
// Gigi: projects and hands-on work were not getting done. Part of the reason is
// that nobody had the beans soaked or the zip bags out on the day. In round 2
// the week's hands-on IS the project, and on Sunday Mom gets one list: what each
// course's coming week needs, and what to do ahead (soak, buy, save).
//
// PURE: progress in, a list out. The week is the one each course is up to
// (nextStepFor), so it always matches what her Today blocks will open.
// ---------------------------------------------------------------------------

import { WEEKS } from '../config/assessment.js';
import { lessonById } from '../data/lessons/appCourses.js';
import { nextStepFor } from './rotatingBlock.js';

export const MATERIALS_COURSES = [
  { id: 'herbalism', label: 'Herbalism & Botany', emoji: '🌿' },
  { id: 'sciencelab', label: 'The Science Lab', emoji: '🔬' },
  { id: 'social', label: 'Social Studies', emoji: '🌍' },
  { id: 'body', label: 'The Human Body', emoji: '🫀' }
];

/**
 * @param progress { lessonReads, attemptsByTest, today }
 * @returns [{ course, label, emoji, week, items: [{ lessonId, title, prep, needs }] }]
 */
export function materialsForWeek(progress = {}, weeks = WEEKS) {
  const out = [];
  for (const c of MATERIALS_COURSES) {
    const step = nextStepFor(c.id, progress, weeks);
    const week = step?.week;
    if (!week || step.kind === 'hold') continue;
    const items = (week.lessons || [])
      .map((id) => {
        const l = lessonById(id);
        const a = l?.activity;
        if (!a) return null;
        return { lessonId: id, title: a.title || l.title, prep: a.prep || '', needs: a.needs || [] };
      })
      .filter(Boolean);
    if (items.length) out.push({ course: c.id, label: c.label, emoji: c.emoji, week, items });
  }
  return out;
}
