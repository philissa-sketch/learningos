/**
 * ---- AUTOMATIC BACKUP TO A REAL FOLDER ----  (Sept 16, 2026)
 *
 * Clearing a browser's cookies and site data erases every record this app
 * keeps. Files in a folder on the computer are not touched by that. So while
 * the school is open, this writes a FULL backup (lib/fullBackup.js — the
 * migration format, restorable with Import → From a file) into a folder the
 * family chose once:
 *
 *   learningos-migration-auto-latest.json      — always the newest
 *   learningos-migration-auto-YYYY-MM-DD.json  — one per day, newest 14 kept
 *
 * THREE MORE SAFETY NETS (Dec 20, 2026 — "work went missing during audits"):
 *
 *   learningos-migration-monthly-YYYY-MM.json — the first backup of each
 *       month, NEVER pruned. Fourteen days was the whole memory before: a
 *       loss noticed three weeks late could not be undone.
 *   learningos-migration-kept-<date-time>.json — written when any table has
 *       FEWER rows than at the last backup. It is the previous "latest", saved
 *       before it is overwritten, so the copy from before the drop survives.
 *       Newest KEEP_DROP_COPIES are kept.
 *   learningos-recycle-bin.json — every row an automatic repair deleted, with
 *       what deleted it and when (lib/recycleBin.js, lib/protectedWork.js).
 *
 * SCHOOLS WITH THEIR OWN DATABASE (Dec 20, 2026). A school that keeps its
 * records in its own database (lib/fullBackup.js, buildOwnSchoolBackups) gets
 * its own set of files, with the same rules — latest, 14 daily, one monthly
 * kept forever, and a kept copy when rows drop:
 *
 *   learningos-school-<database>-latest.json
 *   learningos-school-<database>-YYYY-MM-DD.json
 *   learningos-school-<database>-monthly-YYYY-MM.json
 *   learningos-school-<database>-kept-<date-time>.json
 *
 * Restore one from the Parent Dashboard: Restart protection → Restore a
 * school's own records. It merges; it never deletes.
 *
 * WHEN: shortly after the school opens, every 5 minutes while it is open, and
 * whenever the window is hidden or closed. Nothing is written if nothing
 * changed since the last write.
 *
 * WHERE THE FOLDER CHOICE LIVES: in its own small database, deliberately NOT
 * named with DB_PREFIX, so it is never swept into a backup (a folder handle is
 * not something a JSON file can carry anyway).
 *
 * AFTER A BROWSER CLEAR the folder choice is gone with everything else, but
 * the files are not. Restore from the latest file, then choose the same
 * folder again and backups carry on.
 *
 * Chrome and Edge only (File System Access API). Other browsers report
 * `supported: false` and the Parent Dashboard says so.
 */
import { buildFullBackup, buildOwnSchoolBackups } from './fullBackup.js';
import { readRecycleBin } from './recycleBin.js';

export const AUTO_PREFIX = 'learningos-migration-auto-';
export const LATEST_NAME = `${AUTO_PREFIX}latest.json`;
export const KEEP_DAILY = 14;
export const MONTHLY_PREFIX = 'learningos-migration-monthly-';
export const KEPT_PREFIX = 'learningos-migration-kept-';
export const RECYCLE_FILE = 'learningos-recycle-bin.json';
export const KEEP_DROP_COPIES = 30;
export const INTERVAL_MS = 5 * 60 * 1000;
export const FOLDER_NAME = 'LearningOS Backups';
const SETTINGS_DB = 'LearningOS-backup-folder';

export function isSupported() {
  return typeof window !== 'undefined' && typeof window.showDirectoryPicker === 'function';
}

function settingsDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(SETTINGS_DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore('kv');
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function kv(mode, fn) {
  const db = await settingsDb();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('kv', mode);
      const req = fn(tx.objectStore('kv'));
      tx.oncomplete = () => resolve(req?.result);
      tx.onerror = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
// Test hook: a folder handle made in Node cannot be structured-cloned, so the
// guard swaps in a plain Map. Never called by the app.
let memorySettings = null;
export function __useMemorySettingsForTest() {
  memorySettings = new Map();
}
const getSetting = (k) =>
  memorySettings ? Promise.resolve(memorySettings.get(k)) : kv('readonly', (s) => s.get(k));
const setSetting = (k, v) =>
  memorySettings ? Promise.resolve(void memorySettings.set(k, v)) : kv('readwrite', (s) => s.put(v, k));

/** Day stamp in local time, e.g. 2026-09-16. */
export function dayStamp(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Daily file names that should be removed, keeping the newest `keep`. */
export function dailyFilesToPrune(names, keep = KEEP_DAILY) {
  const daily = names
    .filter((n) => new RegExp(`^${AUTO_PREFIX}\\d{4}-\\d{2}-\\d{2}\\.json$`).test(n))
    .sort()
    .reverse();
  return daily.slice(keep);
}

export const SCHOOL_PREFIX = 'learningos-school-';

/** File names for one own-school database. */
export function schoolFileNames(database, d = new Date()) {
  const base = `${SCHOOL_PREFIX}${database}-`;
  const t = `${String(d.getHours()).padStart(2, '0')}-${String(d.getMinutes()).padStart(2, '0')}`;
  return {
    base,
    latest: `${base}latest.json`,
    daily: `${base}${dayStamp(d)}.json`,
    monthly: `${base}monthly-${dayStamp(d).slice(0, 7)}.json`,
    kept: `${base}kept-${dayStamp(d)}T${t}.json`
  };
}

/** One school's daily and kept files to remove (newest KEEP_DAILY / KEEP_DROP_COPIES stay). */
export function schoolFilesToPrune(names, database) {
  const base = `${SCHOOL_PREFIX}${database}-`;
  const esc = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const daily = names.filter((n) => new RegExp(`^${esc}\\d{4}-\\d{2}-\\d{2}\\.json$`).test(n)).sort().reverse().slice(KEEP_DAILY);
  const kept = names.filter((n) => n.startsWith(`${base}kept-`) && n.endsWith('.json')).sort().reverse().slice(KEEP_DROP_COPIES);
  return [...daily, ...kept];
}

/** Name of this month's never-pruned snapshot, e.g. learningos-migration-monthly-2026-12.json */
export function monthlyName(d = new Date()) {
  return `${MONTHLY_PREFIX}${dayStamp(d).slice(0, 7)}.json`;
}

/** Name for a copy saved because rows dropped, e.g. learningos-migration-kept-2026-12-20T03-41.json */
export function keptName(d = new Date()) {
  const t = `${String(d.getHours()).padStart(2, '0')}-${String(d.getMinutes()).padStart(2, '0')}`;
  return `${KEPT_PREFIX}${dayStamp(d)}T${t}.json`;
}

/** "Kept before a drop" files to remove, keeping the newest `keep`. */
export function keptFilesToPrune(names, keep = KEEP_DROP_COPIES) {
  return names.filter((n) => n.startsWith(KEPT_PREFIX) && n.endsWith('.json')).sort().reverse().slice(keep);
}

/**
 * Tables that have fewer rows now than at the last backup.
 * @returns {Array<{table, before, after}>}
 */
export function countDrops(before, after) {
  if (!before || !after) return [];
  const drops = [];
  for (const [table, n] of Object.entries(before)) {
    const now = after[table] ?? 0;
    if (typeof n === 'number' && now < n) drops.push({ table, before: n, after: now });
  }
  return drops;
}

async function readText(dir, name) {
  const fh = await dir.getFileHandle(name);
  const f = await fh.getFile();
  return f.text();
}

/** Cheap content fingerprint, so an unchanged school is not rewritten. */
export function fingerprint(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `${text.length}:${(h >>> 0).toString(16)}`;
}

/**
 * 'unsupported' | 'off' (no folder chosen) | 'needs-permission' | 'on'
 */
export async function getAutoBackupState() {
  if (!isSupported()) return { state: 'unsupported' };
  try {
    const handle = await getSetting('folder');
    const last = (await getSetting('last')) || null;
    if (!handle) return { state: 'off', last };
    const perm = await handle.queryPermission({ mode: 'readwrite' });
    return { state: perm === 'granted' ? 'on' : 'needs-permission', folderName: handle.name, last };
  } catch {
    return { state: 'off', last: null };
  }
}

/** Must be called from a click. Lets the family pick the folder. */
export async function chooseBackupFolder() {
  let picked = await window.showDirectoryPicker({ id: 'learningos-backups', mode: 'readwrite', startIn: 'documents' });
  // Picking "Documents" itself is fine — the backups get their own subfolder.
  if (picked.name !== FOLDER_NAME) {
    picked = await picked.getDirectoryHandle(FOLDER_NAME, { create: true });
  }
  await setSetting('folder', picked);
  await setSetting('lastFingerprint', null);
  return runAutoBackup({ force: true });
}

/** Must be called from a click, after a restart or browser clear asks again. */
export async function resumeBackupPermission() {
  const handle = await getSetting('folder');
  if (!handle) return { ok: false, reason: 'no-folder' };
  const perm = await handle.requestPermission({ mode: 'readwrite' });
  if (perm !== 'granted') return { ok: false, reason: 'denied' };
  return runAutoBackup({ force: true });
}

async function writeFile(dir, name, text) {
  const fh = await dir.getFileHandle(name, { create: true });
  const w = await fh.createWritable();
  await w.write(text);
  await w.close();
}

let running = false;

/** Write a backup if a folder is ready and something changed. Never throws. */
export async function runAutoBackup({ force = false } = {}) {
  if (!isSupported() || running) return { ok: false, reason: running ? 'busy' : 'unsupported' };
  running = true;
  try {
    const dir = await getSetting('folder');
    if (!dir) return { ok: false, reason: 'no-folder' };
    if ((await dir.queryPermission({ mode: 'readwrite' })) !== 'granted') {
      return { ok: false, reason: 'needs-permission' };
    }
    const file = await buildFullBackup();
    const schools = await buildOwnSchoolBackups();
    // Fingerprint the records only — exportedAt changes on every build.
    const fp = fingerprint(JSON.stringify(file.tables) + JSON.stringify(schools.map((s) => [s.database, s.file.tables])));
    if (!force && fp === (await getSetting('lastFingerprint'))) return { ok: true, skipped: true };

    const text = JSON.stringify(file);
    const existing = [];
    for await (const name of dir.keys()) existing.push(name);

    // Rows dropped since the last backup: save the previous latest before it is overwritten.
    const allCounts = { ...file.manifest.counts };
    for (const s of schools) {
      for (const [store, n] of Object.entries(s.file.manifest.counts)) allCounts[`${s.database}::${store}`] = n;
    }
    const drops = countDrops(await getSetting('lastCounts'), allCounts);
    if (drops.length > 0) {
      try {
        if (existing.includes(LATEST_NAME)) await writeFile(dir, keptName(), await readText(dir, LATEST_NAME));
        for (const s of schools) {
          const fn = schoolFileNames(s.database);
          if (drops.some((d) => d.table.startsWith(`${s.database}::`)) && existing.includes(fn.latest)) {
            await writeFile(dir, fn.kept, await readText(dir, fn.latest));
          }
        }
        await setSetting('lastDrop', { at: new Date().toISOString(), drops });
        console.warn('[LearningOS] Rows dropped since the last backup; the earlier copy was kept:', drops);
      } catch { /* the daily files still hold the earlier copy */ }
    }

    await writeFile(dir, LATEST_NAME, text);
    await writeFile(dir, `${AUTO_PREFIX}${dayStamp()}.json`, text);
    if (!existing.includes(monthlyName())) await writeFile(dir, monthlyName(), text);

    let schoolBytes = 0;
    let schoolRows = 0;
    for (const s of schools) {
      const fn = schoolFileNames(s.database);
      const schoolText = JSON.stringify(s.file);
      await writeFile(dir, fn.latest, schoolText);
      await writeFile(dir, fn.daily, schoolText);
      if (!existing.includes(fn.monthly)) await writeFile(dir, fn.monthly, schoolText);
      schoolBytes += schoolText.length;
      schoolRows += s.file.manifest.totalRows;
    }

    try {
      const bin = await readRecycleBin();
      if (bin.length > 0) await writeFile(dir, RECYCLE_FILE, JSON.stringify({ kind: 'learningos-recycle-bin', exportedAt: new Date().toISOString(), entries: bin }));
    } catch { /* advisory */ }

    const names = [];
    for await (const name of dir.keys()) names.push(name);
    const schoolPrune = schools.flatMap((s) => schoolFilesToPrune(names, s.database));
    for (const old of [...dailyFilesToPrune(names), ...keptFilesToPrune(names), ...schoolPrune]) {
      try { await dir.removeEntry(old); } catch { /* a stale extra file is harmless */ }
    }
    await setSetting('lastCounts', allCounts);

    const last = {
      at: new Date().toISOString(),
      bytes: text.length + schoolBytes,
      rows: file.manifest.totalRows + schoolRows,
      folderName: dir.name,
      schools: schools.map((s) => s.database)
    };
    await setSetting('lastFingerprint', fp);
    await setSetting('last', last);
    return { ok: true, last };
  } catch (e) {
    return { ok: false, reason: 'error', error: e?.message || String(e) };
  } finally {
    running = false;
  }
}
