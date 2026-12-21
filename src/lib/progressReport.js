/**
 * ---- A PROGRESS REPORT THE LEARNER CAN READ ---- (Dec 21, 2026)
 *
 * The parent, after a mid-year report was written for her: "can the progress
 * report be on the app for him to see as well."
 *
 * The report is written outside the app (from his export), as a small JSON
 * file in the learner's own words. The parent imports it with the same button
 * as the weekly grading review. It is saved as a parent MESSAGE that carries
 * the report, because messages already travel between the two computers in
 * the progress files: no new table, no new sync path. The learner's Progress
 * page shows the newest one.
 *
 * Nothing about any learner lives in this file: the content is the file's.
 */
export const REPORT_KIND = 'learningos-progress-report';

const str = (v, max = 600) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function isProgressReportFile(data) {
  return Boolean(data && data.kind === REPORT_KIND && typeof data.title === 'string' && DATE.test(data.date || ''));
}

/** The file, cleaned to what the screen draws. Malformed rows are dropped. */
export function cleanReport(data) {
  if (!isProgressReportFile(data)) return null;
  const rows = Array.isArray(data.subjects) ? data.subjects : [];
  const sections = Array.isArray(data.sections) ? data.sections : [];
  return {
    id: str(data.id, 80) || `report-${data.date}`,
    title: str(data.title, 120),
    date: data.date,
    headline: str(data.headline),
    subjects: rows
      .filter((r) => r && str(r.subject))
      .slice(0, 12)
      .map((r) => ({ subject: str(r.subject, 60), score: str(r.score, 40), strong: str(r.strong, 300), next: str(r.next, 300) })),
    sections: sections
      .filter((s) => s && str(s.heading) && Array.isArray(s.items))
      .slice(0, 8)
      .map((s) => ({ heading: str(s.heading, 80), items: s.items.map((i) => str(i, 400)).filter(Boolean).slice(0, 10) })),
    retest: DATE.test(data.retest || '') ? data.retest : null
  };
}

/** The newest report among the messages, or null. */
export function latestReport(messages = []) {
  const withReport = (messages || []).filter((m) => m && m.kind === 'report' && m.report && m.report.date);
  if (withReport.length === 0) return null;
  return withReport.reduce((a, b) => (String(b.report.date) > String(a.report.date) ? b : a)).report;
}
