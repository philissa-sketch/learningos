/**
 * ---- A FULL BACKUP FILE, FROM A BUTTON ----  (Sept 16, 2026)
 *
 * The daily "Send my work" file is deliberately partial (EXPORT_TABLE_POLICY).
 * It cannot rebuild a computer that has lost everything. The only file that
 * could was the migration export, and that was a console snippet.
 *
 * This is the same file, same format (lib/migrationFile.js), made by a button.
 * It reads EVERY LearningOS database at this address — the household (who
 * signs in, the passcode) and every Academy — read-only, never upgrading.
 *
 * Restoring it uses the path that already exists and is already verified:
 * set up the computer, then Import → "from a file".
 */
import { buildMigrationFile } from './migrationFile.js';
import { encodeAnyBlobs, decodeAnyBlobs } from './blobTransfer.js';
import { DB_PREFIX } from '../academies/registry.js';

function openExisting(name) {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(name); // no version: adopt, never upgrade
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onupgradeneeded = () => {
      req.transaction.abort();
      reject(new Error(`"${name}" does not exist at this address.`));
    };
  });
}

function readStore(tx, store) {
  return new Promise((resolve, reject) => {
    const req = tx.objectStore(store).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

/**
 * ---- SCHOOLS THAT KEEP THEIR OWN DATABASE ----  (Dec 20, 2026)
 *
 * Some Academies keep their records in a database of their own, named by the
 * Academy itself and deliberately NOT with DB_PREFIX (so the platform's
 * migration import can never pour one school's tables into another). Until
 * today that meant the automatic backup never saw them: a whole school year of
 * answers, tests, writing and grades with no copy anywhere.
 *
 * They are backed up as their own files (see autoBackup.js), one per database,
 * in OWN_SCHOOL_KIND format, and restored with restoreOwnSchoolFile() below.
 * They are NOT added to the migration file, whose restore screen writes a
 * database's tables into the platform school and would put them in the wrong
 * place.
 *
 * Which databases: every one at this address that is not a platform database
 * and not one of the platform's own small helpers. No Academy is named here.
 */
export const OWN_SCHOOL_KIND = 'learningos-own-school-database';
export const PLATFORM_HELPER_DBS = Object.freeze(['LearningOS-backup-folder', 'LearningOS-recycle-bin', '__dbnames']);

export async function listOwnSchoolDatabases() {
  const listed = (await indexedDB.databases?.()) || [];
  return listed
    .map((d) => d.name)
    .filter((n) => n && !n.startsWith(DB_PREFIX) && !PLATFORM_HELPER_DBS.includes(n))
    .sort();
}

/** Every store of one existing database, read-only. */
export async function dumpDatabase(name) {
  const conn = await openExisting(name);
  const tables = {};
  try {
    const stores = [...conn.objectStoreNames];
    if (!stores.length) return tables;
    const tx = conn.transaction(stores, 'readonly');
    for (const store of stores) tables[store] = await readStore(tx, store);
  } finally {
    conn.close();
  }
  // Photos as base64, AFTER the read transaction (an await inside it would
  // let IndexedDB close it). Without this every picture became `{}`.
  for (const store of Object.keys(tables)) tables[store] = await encodeAnyBlobs(tables[store]);
  return tables;
}

/** One file per own-school database. */
export async function buildOwnSchoolBackups() {
  const out = [];
  for (const database of await listOwnSchoolDatabases()) {
    try {
      const tables = await dumpDatabase(database);
      const counts = Object.fromEntries(Object.entries(tables).map(([k, v]) => [k, v.length]));
      const totalRows = Object.values(counts).reduce((a, b) => a + b, 0);
      out.push({
        database,
        file: { kind: OWN_SCHOOL_KIND, format: 1, database, exportedAt: new Date().toISOString(), manifest: { counts, totalRows }, tables }
      });
    } catch {
      /* a database that vanished mid-read is skipped; the next run tries again */
    }
  }
  return out;
}

/**
 * Put an own-school backup file back. MERGES: every row in the file is written
 * over the row with the same key, and nothing already in the browser is
 * removed. So restoring an older file can bring back what went missing but can
 * never wipe out newer work.
 *
 * The school must have been opened once on this computer (so its database and
 * tables exist). If it has not, this says so instead of guessing at a schema.
 *
 * @returns {Promise<{database, rows, stores, skipped: string[]}>}
 */
export async function restoreOwnSchoolFile(parsed) {
  if (parsed?.kind !== OWN_SCHOOL_KIND || !parsed.database || typeof parsed.tables !== 'object') {
    throw new Error('This is not a school records file from the automatic backup.');
  }
  const names = (await indexedDB.databases?.()) || [];
  if (!names.some((d) => d.name === parsed.database)) {
    throw new Error('Open that school once on this computer (sign in to it), then come back and restore.');
  }
  const conn = await openExisting(parsed.database);
  try {
    const have = new Set(conn.objectStoreNames);
    const stores = Object.keys(parsed.tables).filter((s) => have.has(s));
    const skipped = Object.keys(parsed.tables).filter((s) => !have.has(s));
    let rows = 0;
    if (stores.length) {
      await new Promise((resolve, reject) => {
        const tx = conn.transaction(stores, 'readwrite');
        for (const s of stores) {
          const store = tx.objectStore(s);
          for (const row of decodeAnyBlobs(parsed.tables[s] || [])) {
            // A store with in-line keys takes the row as is; one without needs no key here
            // because these rows were read from the same store with getAll().
            store.put(row);
            rows += 1;
          }
        }
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error || new Error('The restore was stopped.'));
      });
    }
    return { database: parsed.database, rows, stores: stores.length, skipped };
  } finally {
    conn.close();
  }
}

/** Names of this platform's databases at this address. */
export async function listPlatformDatabases() {
  const listed = (await indexedDB.databases?.()) || [];
  return listed.map((d) => d.name).filter((n) => n && n.startsWith(DB_PREFIX)).sort();
}

/** Build the full backup object (does not download). */
export async function buildFullBackup() {
  const names = await listPlatformDatabases();
  if (!names.length) throw new Error('There are no school records at this address to back up.');
  const tables = {};
  for (const name of names) {
    const conn = await openExisting(name);
    try {
      const stores = [...conn.objectStoreNames];
      if (!stores.length) continue;
      const tx = conn.transaction(stores, 'readonly');
      for (const store of stores) tables[`${name}::${store}`] = await readStore(tx, store);
    } finally {
      conn.close();
    }
  }
  for (const key of Object.keys(tables)) tables[key] = await encodeAnyBlobs(tables[key]);
  return buildMigrationFile(tables, { sourceOrigin: location.origin, sourceDatabase: names.join(', ') });
}

/** Build and download. Returns {bytes, rows, fileName} for the status card. */
export async function downloadFullBackup() {
  const file = await buildFullBackup();
  const text = JSON.stringify(file);
  const day = new Date();
  const stamp = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
  const fileName = `learningos-migration-${stamp}.json`;
  const blob = new Blob([text], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  const record = { at: day.toISOString(), bytes: blob.size, rows: file.manifest.totalRows, fileName };
  try { localStorage.setItem('learningos.lastFullBackup', JSON.stringify(record)); } catch { /* advisory */ }
  return record;
}

/** When this computer last made a full backup, or null. */
export function lastFullBackup() {
  try { return JSON.parse(localStorage.getItem('learningos.lastFullBackup') || 'null'); } catch { return null; }
}
