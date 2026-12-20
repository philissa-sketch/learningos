// ---------------------------------------------------------------------------
// THE JUST-RIGHT METER (Dec 20 2026, owner-approved plan).
//
// The goal for every course is 70–85% right. Under 60% she is frustrated and
// not learning; over 85% the work is too easy to grow her. This reads the
// scores the app already saves (no new data) and says, per course, which
// side of that line she is on — for the Grown-Up Corner only.
//
// Tests: her last 4 test attempts in that course (re-takes included).
// Practice: the practice check of her last 8 lessons read in that course.
// Pure, so a check can run it.
// ---------------------------------------------------------------------------

export const JUST_RIGHT = { low: 70, high: 85, tooHard: 60, tests: 4, lessons: 8 };

export const METER_COURSES = [
  { id: 'herbalism', label: 'Herbalism & Botany', test: (a) => String(a.testId || '').startsWith('herbalism'), lesson: 'hb-' },
  { id: 'sciencelab', label: 'The Science Lab', test: (a) => String(a.testId || '').startsWith('sciencelab'), lesson: 'sl-' },
  { id: 'humanbody', label: 'The Human Body', test: (a) => String(a.testId || '').startsWith('humanbody'), lesson: 'body-' },
  { id: 'social', label: 'Social Studies', test: (a) => String(a.testId || '').startsWith('social'), lesson: 'ss-' },
  { id: 'reading', label: 'Reading', test: (a) => a.kind === 'reading-test' || a.kind === 'reading-quarter', lesson: null }
];

/** The band for a percentage. */
export function band(pct) {
  if (pct == null) return { id: 'none', label: 'Not enough yet', tone: 'muted' };
  if (pct < JUST_RIGHT.tooHard) return { id: 'hard', label: 'Too hard', tone: 'red' };
  if (pct < JUST_RIGHT.low) return { id: 'bit-hard', label: 'A bit hard', tone: 'amber' };
  if (pct <= JUST_RIGHT.high) return { id: 'right', label: 'Just right', tone: 'green' };
  return { id: 'easy', label: 'Ready for more', tone: 'blue' };
}

const avg = (xs) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);
const time = (x) => new Date(x || 0).getTime();

export function justRightRows(attempts = [], lessonReads = {}) {
  return METER_COURSES.map((c) => {
    const tests = attempts
      .filter(c.test)
      .filter((a) => typeof a.percent === 'number')
      .sort((a, b) => time(b.at) - time(a.at))
      .slice(0, JUST_RIGHT.tests);
    const practice = c.lesson
      ? Object.values(lessonReads || {})
          .filter((r) => String(r.lessonId || '').startsWith(c.lesson) && r.practice?.asked > 0)
          .sort((a, b) => time(b.lastReadAt) - time(a.lastReadAt))
          .slice(0, JUST_RIGHT.lessons)
      : [];
    const testPct = avg(tests.map((a) => a.percent));
    const asked = practice.reduce((n, r) => n + r.practice.asked, 0);
    const correct = practice.reduce((n, r) => n + (r.practice.correct || 0), 0);
    const practicePct = asked ? Math.round((100 * correct) / asked) : null;
    return { ...c, testPct, testCount: tests.length, practicePct, practiceCount: practice.length, band: band(testPct) };
  });
}
