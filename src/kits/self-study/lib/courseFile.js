// ---------------------------------------------------------------------------
// A COURSE BUILT IN THE APP — its shape, its checks, and how it becomes a school.
//
// ---- WHY (Dec 21, 2026) ----
//
// Every school on this kit was a folder of code, so a new adult course meant a
// developer. The parent asked for a new-course builder: make a course in the
// app, and study it on the same screens.
//
// A built course is ONE plain object, kept in its school's own database and
// downloadable as a file (kind COURSE_KIND). The file is also how a course
// written elsewhere is brought in: import it, check it, study it.
//
//   {
//     kind: 'learningos-course', format: 1,
//     name, tagline?, minutesPerDay?, exam?: { label, on: 'YYYY-MM-DD' },
//     units:   [{ id, label }],
//     lessons: [{ id, title, unit, summary?, sections: [{ heading?, text }],
//                 links: [{ label, url }],
//                 questions: [{ id, prompt, answer, wrong: [text, ...],
//                               explanation }] }],
//     glossary: [{ id, term, meaning }]
//   }
//
// courseToSchool() turns it into the object the kit already runs (see
// lib/school.js), so nothing on the study screens had to change.
// Pure functions, so the check script can call them.
// ---------------------------------------------------------------------------

import { schoolProblems } from './school.js';

export const COURSE_KIND = 'learningos-course';
export const COURSE_FORMAT = 1;

/** A short id from a label, unique against `taken`. */
export function makeId(label, taken = [], fallback = 'item') {
  const base =
    String(label || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32) || fallback;
  const used = new Set(taken);
  if (!used.has(base)) return base;
  let n = 2;
  while (used.has(`${base}-${n}`)) n += 1;
  return `${base}-${n}`;
}

export function emptyCourse() {
  return {
    kind: COURSE_KIND,
    format: COURSE_FORMAT,
    name: '',
    tagline: '',
    minutesPerDay: 30,
    exam: null,
    units: [{ id: 'unit-1', label: 'Unit 1' }],
    lessons: [],
    glossary: []
  };
}

export function emptyLesson(course, unitId) {
  const id = makeId('lesson', (course?.lessons || []).map((l) => l.id), 'lesson');
  return { id, title: '', unit: unitId || course?.units?.[0]?.id || '', summary: '', sections: [{ heading: '', text: '' }], links: [], questions: [] };
}

export function emptyQuestion(lesson) {
  const id = makeId(`${lesson?.id || 'q'}-q`, (lesson?.questions || []).map((q) => q.id), 'q');
  return { id, prompt: '', answer: '', wrong: ['', ''], explanation: '' };
}

const clean = (s) => String(s ?? '').trim();

/** Problems a person can fix in the builder, as sentences. Empty when ready. */
export function courseProblems(course) {
  const p = [];
  if (!course || typeof course !== 'object') return ['this is not a course'];
  if (!clean(course.name)) p.push('The course needs a name.');
  const unitIds = new Set((course.units || []).map((u) => u.id));
  if (!unitIds.size) p.push('Add at least one unit.');
  for (const u of course.units || []) if (!clean(u.label)) p.push('A unit has no name.');
  if (!(course.lessons || []).length) p.push('Add at least one lesson.');
  for (const [i, l] of (course.lessons || []).entries()) {
    const name = clean(l.title) || `Lesson ${i + 1}`;
    if (!clean(l.title)) p.push(`Lesson ${i + 1} has no title.`);
    if (!unitIds.has(l.unit)) p.push(`"${name}" is not in a unit.`);
    if (!(l.sections || []).some((s) => clean(s.text))) p.push(`"${name}" has no teaching text yet.`);
    if (!(l.questions || []).length) p.push(`"${name}" needs at least one quiz question.`);
    for (const [j, q] of (l.questions || []).entries()) {
      const tag = `"${name}", question ${j + 1}`;
      if (!clean(q.prompt)) p.push(`${tag} has no question.`);
      if (!clean(q.answer)) p.push(`${tag} has no right answer.`);
      if (!(q.wrong || []).some((w) => clean(w))) p.push(`${tag} needs at least one wrong answer.`);
      if (!clean(q.explanation)) p.push(`${tag} needs a short explanation.`);
    }
    for (const link of l.links || []) {
      if (clean(link.url) && !/^https?:\/\//i.test(clean(link.url))) p.push(`"${name}" has a link that does not start with http.`);
    }
  }
  for (const t of course.glossary || []) {
    if (!clean(t.term) || !clean(t.meaning)) p.push('A glossary word needs both the word and its meaning.');
  }
  if (course.exam?.on && !/^\d{4}-\d{2}-\d{2}$/.test(course.exam.on)) p.push('The exam date is not a date.');
  return [...new Set(p)];
}

/** The object the kit runs. Only call on a course with no problems. */
export function courseToSchool(course) {
  const subject = { id: 'course', label: clean(course.name) || 'Course' };
  const units = (course.units || []).map((u) => ({ id: u.id, label: clean(u.label) }));
  const order = new Map();
  const lessons = (course.lessons || []).map((l) => {
    const n = (order.get(l.unit) || 0) + 1;
    order.set(l.unit, n);
    return {
      id: l.id,
      title: clean(l.title),
      subject: subject.id,
      stage: l.unit,
      order: n,
      summary: clean(l.summary) || clean(l.title),
      sections: (l.sections || []).filter((s) => clean(s.text)).map((s) => ({ ...(clean(s.heading) ? { heading: clean(s.heading) } : {}), text: clean(s.text) })),
      resources: (l.links || []).filter((x) => clean(x.url)).map((x) => ({ label: clean(x.label) || clean(x.url), url: clean(x.url) })),
      terms: [],
      practice: [],
      check: (l.questions || []).map((q) => ({
        type: 'choice',
        id: q.id,
        prompt: clean(q.prompt),
        correct: clean(q.answer),
        explanation: clean(q.explanation),
        distractors: (q.wrong || []).filter((w) => clean(w)).map((w) => ({
          text: clean(w),
          feedback: `Not this one. The answer is "${clean(q.answer)}". ${clean(q.explanation)}`
        }))
      }))
    };
  });
  const glossary = (course.glossary || []).map((t, i) => ({
    id: t.id || makeId(t.term, [], `term-${i + 1}`),
    term: clean(t.term),
    meaning: clean(t.meaning)
  }));
  const school = {
    name: subject.label,
    tagline: clean(course.tagline),
    subjects: [subject],
    stages: units,
    lessons,
    glossary,
    today: {
      minutes: Number(course.minutesPerDay) > 0 ? Number(course.minutesPerDay) : 30,
      ...(course.exam?.on ? { exam: { label: clean(course.exam.label) || subject.label, on: course.exam.on } } : {})
    }
  };
  return school;
}

/** Everything wrong, in builder words first, then anything the kit itself refuses. */
export function allProblems(course) {
  const mine = courseProblems(course);
  if (mine.length) return mine;
  return schoolProblems(courseToSchool(course));
}

/** A file's text -> a course, or an Error that says what is wrong. */
export function parseCourseFile(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('That file is not a course file (it could not be read).');
  }
  if (data?.kind !== COURSE_KIND) throw new Error('That file is not a course file.');
  if (Number(data.format) > COURSE_FORMAT) throw new Error('That course file is from a newer version of the app. Reload the page and try again.');
  return {
    ...emptyCourse(),
    ...data,
    units: Array.isArray(data.units) ? data.units : [],
    lessons: Array.isArray(data.lessons) ? data.lessons : [],
    glossary: Array.isArray(data.glossary) ? data.glossary : []
  };
}

export function courseFileText(course) {
  return JSON.stringify({ ...course, kind: COURSE_KIND, format: COURSE_FORMAT, savedAt: new Date().toISOString() }, null, 2);
}

/** Lesson ids that a new version of the course no longer has (their progress stays, unused). */
export function droppedLessons(before, after) {
  const keep = new Set((after?.lessons || []).map((l) => l.id));
  return (before?.lessons || []).filter((l) => !keep.has(l.id)).map((l) => l.id);
}
