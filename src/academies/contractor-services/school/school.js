// ---------------------------------------------------------------------------
// THIS SCHOOL — who it is for, its subjects, and its path.
//
// Built on the self-study kit (src/kits/self-study/). Everything a learner sees
// comes from the files in this folder; the kit supplies only the screens.
//
// The subjects and the stages below are the ones stated when this school was
// asked for (Dec 16, 2026). The course itself — which lessons, in what depth —
// has not been designed yet, so `lessons.js` and `glossary.js` start empty.
// Rename or reorder anything here; ids are what records are stored under, so
// change an id only before any work has been done on it.
// ---------------------------------------------------------------------------

import { lessons } from './lessons.js';
import { glossary } from './glossary.js';
import { settings } from './settings.js';

export const school = {
  name: 'Contractor Services',
  tagline: 'For subcontractors doing government construction work',

  subjects: [
    { id: 'bookkeeping', label: 'Bookkeeping' },
    { id: 'tax', label: 'Tax preparation' },
    { id: 'notary', label: 'Notary public' },
    { id: 'irs-letters', label: 'IRS letter assistance' },
    { id: 'bonds', label: 'Bonds, insurance & warranties' }
  ],

  // The path follows a contractor's year, not a school year.
  stages: [
    { id: 'bid', label: 'Bid' },
    { id: 'award', label: 'Award' },
    { id: 'mobilize', label: 'Mobilize' },
    { id: 'invoice', label: 'Invoice' },
    { id: 'get-paid', label: 'Get paid' },
    { id: 'close-out', label: 'Close out' },
    { id: 'file', label: 'File' }
  ],

  // The path is built from these parts, in this order (see PLANNING.md). Each
  // lesson still names a stage above, shown as a label beside it.
  parts: [
    { id: 'l1', label: 'Level 1 — Books that are right', blurb: 'Where the live case is now.' },
    { id: 'cp', label: 'Certified payroll', blurb: 'Davis-Bacon, prevailing wage and weekly certified payroll reports.' },
    { id: 'l2', label: 'Level 2 — Bondable and bankable', blurb: 'What sureties and lenders read, and how the books get there.' },
    { id: 'l3', label: 'Level 3 — Running bigger public jobs', blurb: 'For clients further along.' },
    { id: 'ea2', label: 'Enrolled Agent — Part 2 (Businesses)', blurb: 'Review notes and exam-style questions. Learn from lectures and IRS publications; practice here.' }
  ],

  lessons,
  glossary,
  settings
};
