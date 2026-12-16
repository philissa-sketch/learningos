// ---------------------------------------------------------------------------
// THIS ACADEMY'S ANSWER TO THE CONTENT CONTRACT.
//
// A school built on the self-study kit (src/kits/self-study/). It shows only
// its own screen — the kit's — and none of the platform's school screens, so
// the platform slots below are filled with the least the loader requires.
//
// What the learner actually studies lives in ./school/, in the kit's shape.
// The platform's own `lessons` slot stays empty on purpose: the platform's
// lesson screens are never shown here, and the kit's lessons are a different
// shape that those screens could not read.
//
// Values are worked out ABOVE the exports and the exports only list names:
// the platform's checks read each slot's names straight from this file's text.
// ---------------------------------------------------------------------------

import { school } from './school/school.js';

/* SUBJECTS — the same subjects the kit shows, labelled for anything of the
 * platform's that lists subjects (the records area, for one). */
const SUBJECT_LABELS = Object.fromEntries(school.subjects.map((s) => [s.id, s.label]));
const SUBJECT_CARD_LABELS = {};
const SUBJECT_ALIASES = {};
const STRANDS = [];
const KHAN_TAUGHT_SUBJECTS = [];
const ACTIVE_SUBJECTS = school.subjects.map((s) => s.id);

export const subjects = {
  SUBJECT_LABELS,
  SUBJECT_CARD_LABELS,
  SUBJECT_ALIASES,
  STRANDS,
  KHAN_TAUGHT_SUBJECTS,
  ACTIVE_SUBJECTS
};

/* LESSONS — required by the loader, empty here. See the note at the top. */
const allLessons = [];
export const lessons = { allLessons };

/* TIMETABLE — required by the loader. This school keeps no school days: an
 * adult studying around paid work has no timetable, and the kit never reads
 * one. Left empty on purpose. */
export const timetable = {};

/* NAV — one screen, the kit's, for both ways of signing in. No platform tabs,
 * and the platform's bar is off because the kit carries its own. */
const NAV_GROUPS = [];
const NAV_PARENT_TAB = { id: 'study', label: school.name };
const navSchoolName = school.name;
const navSchoolTagline = school.tagline;

export const nav = {
  navGroups: NAV_GROUPS,
  navParentTab: NAV_PARENT_TAB,
  navStartTab: 'study',
  navShellBar: false,
  navSchoolName,
  navSchoolTagline
};

export { views } from './views.js';
