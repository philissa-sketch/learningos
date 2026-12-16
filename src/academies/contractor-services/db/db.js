// ---------------------------------------------------------------------------
// THIS SCHOOL'S OWN DATABASE.
//
// Its records — lesson progress, review schedule, check attempts and the case
// notebook — live here, in this browser, apart from every other school's. The
// tables and the helpers that read them are the self-study kit's
// (src/kits/self-study/records.js); only the connection is this school's.
//
// Opened on first use, never at module load, and named by ownDbName() so the
// platform's checks can prove it is never anybody else's database.
// ---------------------------------------------------------------------------

import Dexie from 'dexie';
import { loadedAcademyId } from '../../../content/academyContent.js';
import { applyKitSchema, makeRecords } from '../../../kits/self-study/records.js';

export const OWN_DB_PREFIX = 'ContractorServicesSchool_';

/** This school's database name for a content-pack id. Refuses no id. */
export function ownDbName(academyId) {
  if (!academyId || typeof academyId !== 'string') {
    throw new Error('Contractor Services records: no school is loaded, so there is no database to open.');
  }
  return `${OWN_DB_PREFIX}${academyId}`;
}

let connection = null;
let connectionFor = null;

/** The connection, built on first use and rebuilt if the loaded school changes. */
function openOwn() {
  const academyId = loadedAcademyId();
  if (connection && connectionFor === academyId) return connection;
  if (connection) connection.close();
  connection = applyKitSchema(new Dexie(ownDbName(academyId)));
  connectionFor = academyId;
  return connection;
}

export const records = makeRecords(openOwn, 'contractor-services');
