// ---------------------------------------------------------------------------
// THIS SCHOOL'S OWN DATABASE (Dec 21, 2026).
//
// A school made with the course builder. Each Academy created on this folder
// gets its own database, so each one is one course. The course itself is
// kept in the kit's `meta` table under COURSE_KEY, beside the learner's
// progress, so the automatic own-school backup and "Back up my records"
// carry it without any new table.
// ---------------------------------------------------------------------------

import Dexie from 'dexie';
import { loadedAcademyId } from '../../../content/academyContent.js';
import { applyKitSchema, makeRecords } from '../../../kits/self-study/records.js';

export const OWN_DB_PREFIX = 'BuiltCourseSchool_';
export const COURSE_KEY = 'builtCourse';

/** This school's database name for a content-pack id. */
export function ownDbName(academyId) {
  if (!academyId || typeof academyId !== 'string') {
    throw new Error('Course records: no school is loaded, so there is no database to open.');
  }
  return `${OWN_DB_PREFIX}${academyId}`;
}

let connection = null;
let connectionFor = null;

function openOwn() {
  const academyId = loadedAcademyId();
  if (connection && connectionFor === academyId) return connection;
  if (connection) connection.close();
  connection = applyKitSchema(new Dexie(ownDbName(academyId)));
  connectionFor = academyId;
  return connection;
}

export const records = makeRecords(openOwn, 'build-a-course');

/** The saved course, or null before one is made. */
export async function loadCourse() {
  const row = await openOwn().meta.get(COURSE_KEY);
  return row?.value || null;
}

/** Saves the whole course. Progress is keyed by lesson id, so it is untouched. */
export async function saveCourse(course) {
  await openOwn().meta.put({ key: COURSE_KEY, value: { ...course, savedAt: new Date().toISOString() } });
}
