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

  // Today's session on the home screen (see src/kits/self-study/lib/today.js).
  // 30 minutes on each work day: about 2 hours a week. Decided Dec 20, 2026
  // from the audit; see PLANNING.md.
  today: {
    minutes: 30,
    focus: {
      label: 'Do first, for the live case',
      // Owner pay and the first S-corp year come first since Dec 20, 2026:
      // the client's salary decision and any catch-up payroll must happen
      // before Dec 31. Then the 1099 lessons, for the Feb 1 deadline.
      lessonIds: ['l1-s-corp-owner-pay', 'l1-first-s-corp-year', 'l1-paying-subs', 'l1-year-catch-up', 'l1-job-costing-qbo-plus'],
      by: '2027-01-15',
      lessonBy: { 'l1-s-corp-owner-pay': '2026-12-31', 'l1-first-s-corp-year': '2026-12-31' },
      why: 'Salary and catch-up payroll by Dec 31; 1099-NECs by Feb 1, 2027.'
    },
    mixed: {
      label: 'EA Part 2 mixed review',
      part: 'ea2',
      count: 10,
      everyDays: 7,
      // Shares follow the exam's scored questions per domain (PSI bulletin,
      // rev. Oct 9, 2026): 30 / 37 / 18 of 85.
      domains: [
        { label: 'Business entities', share: 30, lessonIds: ['ea2-entities', 'ea2-partnerships', 'ea2-corporations', 'ea2-s-corps'] },
        { label: 'Business tax preparation', share: 37, lessonIds: ['ea2-income-expenses', 'ea2-assets-depreciation', 'ea2-qbi-credits-nol', 'ea2-records-advising'] },
        { label: 'Specialized returns', share: 18, lessonIds: ['ea2-trusts-exempt', 'ea2-retirement-farm-rental'] }
      ]
    },
    // After the do-first list: one EA Part 2 lesson, then one from the rest of
    // the path, in turn (the Jan–Apr "half and half" in PLANNING.md).
    balance: { part: 'ea2' },
    // Decided Dec 20, 2026: sit Part 2 in May or June 2027, on 2026 law. A
    // target, not a booking: change `on` to the real date once it is booked.
    exam: { label: 'EA Part 2 target', on: '2027-05-31' }
  },

  // The full practice exam (Dec 28, 2026). Laid out like the real Part 2 at
  // PSI: 100 questions, 3.5 hours, breaks after questions 34 and 67. Its own
  // tab, never a daily task: sit it on a free weekend morning, about once a
  // month from March, then weekly in May.
  mock: {
    label: 'EA Part 2 practice exam',
    part: 'ea2',
    sections: [34, 33, 33],
    minutes: 210,
    breakMinutes: 10,
    target: 0.75,
    domains: [
      { label: 'Business entities and considerations', share: 30, lessonIds: ['ea2-entities', 'ea2-partnerships', 'ea2-corporations', 'ea2-s-corps'] },
      { label: 'Business tax preparation', share: 37, lessonIds: ['ea2-income-expenses', 'ea2-assets-depreciation', 'ea2-qbi-credits-nol', 'ea2-records-advising'] },
      { label: 'Specialized returns and taxpayers', share: 18, lessonIds: ['ea2-trusts-exempt', 'ea2-retirement-farm-rental'] }
    ]
  },

  lessons,
  glossary,
  settings
};
