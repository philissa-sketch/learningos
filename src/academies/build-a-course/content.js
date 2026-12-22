// ---------------------------------------------------------------------------
// A SCHOOL BUILT IN THE APP (Dec 21, 2026).
//
// Choose this folder as the curriculum when adding a school, and the school
// opens on the course builder. The course is written in the app and kept in
// this school's own database (db/db.js), so this folder carries no lessons of
// its own. Like every self-study school it shows only the kit's screen, and
// the platform slots below are filled with the least the loader requires.
// ---------------------------------------------------------------------------

const NAME = 'Build a course';

export const subjects = {
  SUBJECT_LABELS: { course: 'Course' },
  SUBJECT_CARD_LABELS: {},
  SUBJECT_ALIASES: {},
  STRANDS: [],
  KHAN_TAUGHT_SUBJECTS: [],
  ACTIVE_SUBJECTS: ['course']
};

/* LESSONS — required by the loader, empty: the course lives in the database. */
export const lessons = { allLessons: [] };

/* TIMETABLE — an adult studying around paid work keeps no school days. */
export const timetable = {};

export const nav = {
  navGroups: [],
  navParentTab: { id: 'study', label: NAME },
  navStartTab: 'study',
  navShellBar: false,
  navSchoolName: NAME,
  navSchoolTagline: 'A course you write in the app'
};

export { views } from './views.js';
