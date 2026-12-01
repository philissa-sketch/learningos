// ---------------------------------------------------------------------------
// READING & LITERATURE — THE COURSE REGISTER.
//
// Gigi, Sept 23 2026: Reading becomes her own course, laid out like Lamar's.
// The app teaches it. Khan's six themed reading units (ela2 1–3, ela3 1–3)
// become optional watches inside Modules 1–3. Blueprint, with her four
// decisions: claude/reading-course-blueprint.md.
//
// ---- THE WHOLE YEAR IS DECLARED HERE, WRITTEN OR NOT ----
// v3.94 is the reason. A Khan course carried 2 of its 10 units for thirteen
// days and every check was green, because nothing said how many there should
// be. So all 16 modules are listed below from day one. A module is either
// 'written' (its file is imported into READING_MODULES) or 'planned'. The
// check prints "N of 16 written" on every run and fails if a module says
// 'written' and is not, or is imported and still says 'planned'.
//
// ---- ON HER SCREENS SINCE SEPT 24 2026 ----
// Sept 23: written as data only, so moving day was not disturbed. Sept 24,
// after Gigi found her Reading block stuck on Fairy Tales Retold: wired onto
// Today's Reading block, the reading screen and the Gradebook. Which piece is
// next: lib/readingProgress.js. Check: checks/check-reading-wiring.mjs.
//
// ---- THREE RULES THAT MUST SURVIVE THE WIRING ----
// 1. Thursday tests and quarter tests have NO read-aloud (Gigi, Sept 23).
//    They are her ON HER OWN score. Lessons keep read-aloud, recorded per
//    answer.
// 2. ON HER OWN is BLANK, not zero, until she has sat a test.
// 3. Nothing here is ever written as a Khan grade.
// ---------------------------------------------------------------------------

import { READING_M1 } from './readingM1.js';
import { READING_M2 } from './readingM2.js';
import { READING_M3 } from './readingM3.js';
import { READING_M4 } from './readingM4.js';
import { READING_M5 } from './readingM5.js';
import { READING_M6 } from './readingM6.js';
import { READING_M7 } from './readingM7.js';
import { READING_M8 } from './readingM8.js';
import { READING_M9 } from './readingM9.js';
import { READING_M10 } from './readingM10.js';
import { READING_M11 } from './readingM11.js';
import { READING_M12 } from './readingM12.js';
import { READING_M13 } from './readingM13.js';
import { READING_M14 } from './readingM14.js';
import { READING_M15 } from './readingM15.js';
import { READING_M16 } from './readingM16.js';

export const READING_PLAN = {
  modules: 16,
  lessonsPerModule: 6,
  testsPerModule: 2,
  quarters: 4,
  questionsPerLesson: 4,
  questionsPerTest: 6,
  questionsPerQuarterPart: 6,
  quarterParts: 2,
};

/** All sixteen, in order. `status` is what the check holds each one to. */
export const READING_REGISTER = [
  { n: 1, quarter: 1, title: 'Fairy Tales Retold', status: 'written' },
  { n: 2, quarter: 1, title: 'The Moon', status: 'written' },
  { n: 3, quarter: 1, title: 'Where People Live', status: 'written' },
  { n: 4, quarter: 1, title: 'From Seed to Sprout', status: 'written' },
  { n: 5, quarter: 2, title: 'Stories from the Garden', status: 'written' },
  { n: 6, quarter: 2, title: 'Herbs in the Kitchen', status: 'written' },
  { n: 7, quarter: 2, title: 'Bees, Butterflies and Helpers', status: 'written' },
  { n: 8, quarter: 2, title: 'Poems for Every Season', status: 'written' },
  { n: 9, quarter: 3, title: 'Black Americans Who Healed', status: 'written' },
  { n: 10, quarter: 3, title: 'Black Growers and Plant Scientists', status: 'written' },
  { n: 11, quarter: 3, title: 'Inside the Body', status: 'written' },
  { n: 12, quarter: 3, title: 'Garden Mysteries', status: 'written' },
  { n: 13, quarter: 4, title: 'Plant Tales from Around the World', status: 'written' },
  { n: 14, quarter: 4, title: 'How a Doctor Thinks', status: 'written' },
  { n: 15, quarter: 4, title: 'One Long Story, Six Parts', status: 'written' },
  { n: 16, quarter: 4, title: 'Two Texts, One Topic', status: 'written' },
];

/** Only the modules that exist on disk. The register says what is owed. */
export const READING_MODULES = [READING_M1, READING_M2, READING_M3, READING_M4, READING_M5, READING_M6, READING_M7, READING_M8, READING_M9, READING_M10, READING_M11, READING_M12, READING_M13, READING_M14, READING_M15, READING_M16];

export function readingModule(n) {
  return READING_MODULES.find((m) => m.module === n) || null;
}

export default READING_MODULES;
