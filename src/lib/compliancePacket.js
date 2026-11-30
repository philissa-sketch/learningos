import { participationSummary } from './participationRecord.js';
import { schoolYearStartKey } from './schoolQuarter.js';
import { scheduledMinutesByDate } from './scheduledMinutes.js';
import { parseDateStr } from './scheduler.js';
import { EVIDENCE_FOLDERS } from './driveLinks.js';
import { READINESS_SKILLS } from './readiness.js';
import { academyContent } from '../content/academyContent.js';
import { buildAcademicPortfolio } from './academicPortfolio.js';
import { projectPools } from '../content/slots/projects.js';
import { isSchoolDay as slotIsSchoolDay } from '../content/slots/timetable.js';

// `stateName` is the generic key every Academy's compliance slot answers; the
// GEORGIA_* names beside it are still one state's and are the contract's next
// job, not this sweep's. The default matters: this packet prints whether or
// not the slot answered, and a records packet with a hole in it is worse than
// one that says "your state".
const { stateName = 'your state', GEORGIA_LAW_CITATION, GEORGIA_REQUIREMENTS = [], MISSION_RUBRIC_CRITERIA = [], findProposal = () => null, instructionProgress = () => null, missionScoreTotals = () => null } = academyContent().compliance;
const { SUBJECT_LABELS = {} } = academyContent().subjects;
// Read at call time from the school that is open now — see
// src/content/slots/timetable.js (Sept 22, 2026).
const isSchoolDay = (...args) => slotIsSchoolDay(academyContent(), ...args);

/**
 * The combined compliance packet — Part 8's "generate one combined,
 * exportable compliance packet from them rather than making the parent
 * assemble it by hand each year."
 *
 * Explicitly NOT a new data source. Every line below is read from
 * records the app already holds: attendance, grades, the reading log,
 * the portfolio, administrative records, course descriptions. If
 * something is missing here, the fix is to record it in the app, not to
 * type it into the packet.
 *
 * WHAT THIS DOCUMENT IS CAREFUL NOT TO CLAIM: it does not certify
 * compliance and it is not filed with anyone. The state keeps these
 * records with the parent — the point is that she can produce them in
 * one step instead of reconstructing a year from memory. The header of
 * the generated file says exactly that, so a printed copy carries the
 * caveat too rather than losing it on the way to the printer.
 *
 * Plain text on purpose: it prints, it emails, it opens on any machine
 * in ten years, and it does not depend on this app still existing.
 *
 * DRIVE LINKS ARE PRINTED IN FULL, not hidden behind link text. A packet
 * gets printed and emailed; a bare URL survives both, and "click here"
 * survives neither. This is what makes the link approach work as a
 * records strategy rather than just as a UI convenience — the packet is
 * a table of contents that points at where the actual scans live.
 */

function line(label, value) {
  return `${label}: ${value}`;
}

function section(title) {
  return `\n${title}\n${'-'.repeat(title.length)}`;
}

function formatDate(dateStr) {
  if (!dateStr) return 'no date';
  return parseDateStr(dateStr.slice(0, 10)).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

const KIND_LABELS = {
  'field-trip': 'Field Trips',
  volunteer: 'Volunteer & Service Hours',
  extracurricular: 'Extracurricular Activities',
  award: 'Awards & Certificates',
  test: 'Standardized Test Records',
  'work-sample': 'Student Work Samples'
};

export function buildCompliancePacket({
  studentName = 'Student',
  schoolYear = '',
  generatedOn,
  allAttendance = {},
  reportCard = [],
  readingLog = [],
  portfolio = [],
  // Section 5 is a record of COMPLETED WORK, and completed assignments are
  // most of his. See the section itself for what went wrong without this.
  academicAssignments = [],
  adminRecords = [],
  fieldTrips = [],
  courseDescriptions = {},
  complianceChecks = {},
  evidenceLinks = {},
  missionEvaluations = [],
  readinessAwards = {},
  // The timetable side of attendance — see lib/scheduledMinutes.js. Passed in
  // rather than imported from the store so this stays a pure function.
  khanDailyLog = {},
  peWorkoutLog = [],
  guitarLog = [],
  typingLog = [],
  gardenLog = [],
  scheduleBlocks = null,
  writingEntries = [],
  weeklyWordState = {},
  lessonProgress = {},
  morningMeetings = {},
  khanAcademyAssignments = []
}) {
  const out = [];

  out.push('HOME STUDY PROGRAM — RECORDS PACKET');
  out.push('='.repeat(38));
  out.push(line('Student', studentName));
  if (schoolYear) out.push(line('School year', schoolYear));
  out.push(line('Generated', formatDate(generatedOn)));
  out.push(line('State requirements referenced', `${stateName}, ${GEORGIA_LAW_CITATION}`));
  out.push('');
  out.push(
    'This packet is assembled from records kept in Mission Control Homeschool Academy.'
  );
  out.push(
    'It is a convenience copy of records the parent already keeps. It is not filed with'
  );
  out.push(
    'any agency, it does not certify compliance, and it is not legal advice. Verify current'
  );
  out.push(`requirements against the statute or the ${stateName} Department of Education.`);

  // ---- Instruction ----
  // Same scoping as the on-screen counter — the packet and the screen must
  // never disagree about how many school days there were.
  const progress = instructionProgress(allAttendance, {
    schoolYearStart: schoolYearStartKey(),
    isSchoolDay,
    scheduledMinutesByDate: scheduledMinutesByDate({
      khanDailyLog, peWorkoutLog, guitarLog, typingLog, gardenLog, scheduleBlocks, writingEntries, weeklyWordState,
      lessonProgress,
      morningMeetings,
      khanAcademyAssignments
    })
  });
  out.push(section('1. DAYS OF INSTRUCTION'));
  out.push(line('Days with recorded activity', `${progress.daysLogged} of ${progress.required}`));
  out.push(line('Days meeting 4.5 hours', String(progress.fullDays)));
  out.push(line('Days remaining to reach 180', String(progress.remaining)));
  out.push(line('Hours measured in the app', String(Math.round(progress.appMinutes / 60))));
  out.push(line('Hours recorded by the parent', String(Math.round(progress.offlineMinutes / 60))));
  out.push('');
  out.push('Note: "days with recorded activity" counts any day with real completed work or');
  out.push('recorded time. Instruction hours come from two sources, kept separate above and');
  out.push('added together only for the 4.5-hour test: minutes this app measured while it was');
  out.push('in the foreground, and minutes the parent recorded for instruction that happened');
  out.push('away from it — Khan Academy, physical books, PE, field trips, labs and building.');

  // ---- Subjects and grades ----
  out.push(section('2. SUBJECTS AND PROGRESS'));
  if (reportCard.length === 0) {
    out.push('No graded subjects recorded yet.');
  } else {
    for (const row of reportCard) {
      const label = SUBJECT_LABELS[row.subject] || row.subject;
      // Recorded by participation, not by grade — PE & Nutrition has no
      // assessments by design. "0 of 0 lessons mastered" would misrepresent a
      // subject he does every single day.
      if (row.isParticipation) {
        /**
         * EACH SUBJECT DESCRIBES ITSELF. (Fixed Aug 15, 2026.)
         *
         * This line had PE's field names hardcoded. Gardening and Guitar have
         * none of them, so every value fell through the `|| 0` and this packet
         * told a state reviewer, for a boy who had worked outdoors all
         * season: "Gardening & Applied Engineering: participation credit — 0
         * workouts completed, 0 days tracked, 0 of 0 weekly goals met."
         *
         * Not a crash and not a blank — a confident, specific, wrong sentence
         * in a legal record, about activities the subject does not even have.
         * PE was the only participation subject when this was written, and a
         * default that is right for the only case is invisible until there is
         * a second one.
         */
        out.push(`${label}: ${participationSummary(row.subject, row.participation)}`);
        continue;
      }
      const grade = row.letterGrade || 'not yet graded';
      const pct =
        typeof row.averageAccuracy === 'number' ? ` (${Math.round(row.averageAccuracy * 100)}%)` : '';
      out.push(`${label}: ${grade}${pct} — ${row.mastered} of ${row.totalLessons} lessons mastered`);
      // Where a subject carries two distinct skills under one transcript
      // line, the packet shows both. A single averaged figure would hide
      // exactly the imbalance a reviewer would want to see.
      for (const strand of row.strands || []) {
        if (!strand.letterGrade) continue;
        out.push(
          `    ${strand.label}: ${strand.letterGrade} (${Math.round(strand.averageAccuracy * 100)}%) — ${strand.mastered} of ${strand.totalLessons} mastered`
        );
      }
    }
  }

  // ---- Course descriptions ----
  const described = Object.entries(courseDescriptions).filter(([, v]) => v?.description);
  out.push(section('3. COURSE DESCRIPTIONS'));
  if (described.length === 0) {
    out.push('None written yet.');
  } else {
    for (const [subject, value] of described) {
      out.push(`${SUBJECT_LABELS[subject] || subject}:`);
      out.push(value.description);
      out.push('');
    }
  }

  // ---- Reading ----
  out.push(section('4. READING LOG'));
  if (readingLog.length === 0) {
    out.push('No reading logged yet.');
  } else {
    out.push(line('Entries', String(readingLog.length)));
    for (const entry of readingLog.slice(0, 100)) {
      out.push(
        `${formatDate(entry.date)} — ${entry.title}${entry.author ? ` (${entry.author})` : ''}: ${entry.amount} ${entry.unit}`
      );
    }
    if (readingLog.length > 100) out.push(`...and ${readingLog.length - 100} more entries.`);
  }

  // ---- Portfolio ----
  /**
   * ---- THE PACKET WAS SHOWING SIX FIELD TRIPS AND NOTHING ELSE (Nov 30, 2026) ----
   *
   * The Nov 29-30 audit read this section against her real export. It printed
   * six rows, all of them field trips, under the heading "PORTFOLIO OF
   * COMPLETED WORK" -- while the app's own Portfolio screen
   * (components/Academic/AcademicPortfolioView.jsx) showed those six PLUS every
   * graded writing entry and every completed Academic Success Center
   * assignment. The screen aggregates three sources through
   * buildAcademicPortfolio; this section read the raw `portfolio` table, which
   * only ever holds the manually-logged projects and the field trips.
   *
   * So the one document that represents his year to anyone outside this house
   * was the only place his completed academic work did not appear. It was not
   * a missing link between assignments and the portfolio -- that link already
   * existed on screen. It was this section reading a different source from the
   * screen that shares its name.
   *
   * Now both read the same function, so the packet cannot disagree with the
   * screen she checked it against.
   */
  out.push(section('5. PORTFOLIO OF COMPLETED WORK'));
  const portfolioItems = buildAcademicPortfolio({
    writingEntries,
    academicAssignments,
    portfolio,
    // The same pools the Portfolio screen hands it, so a writing entry prints
    // its real prompt title here instead of a bare promptId.
    /**
     * dailyDrills is in here for a reason found while building this section:
     * 34 of her 70 writing entries are daily drills, and without their pool the
     * builder falls back to the raw promptId -- so this section, and the
     * Portfolio screen that has always used this builder, printed rows reading
     * "wd-w17-d1". The drills carry a real `title` already; they were simply
     * never handed over.
     */
    promptPools: [
      academyContent().writing?.writingPrompts || [],
      academyContent().writing?.dailyDrills || [],
      ...projectPools(academyContent()).map((p) => p.items)
    ]
  });
  /**
   * ---- THE DAILY DRILLS ARE COUNTED, NOT LISTED (Nov 30, 2026) ----
   *
   * The parent, on reading the first version of this section: "Daily drills
   * should be summarized." Thirty-four of his seventy writing entries are the
   * fifteen-minute daily writing drill, and thirty-four nearly identical lines
   * buried the twenty-two pieces of work a reader of this packet is looking
   * for. They are not dropped -- every one is counted, dated and graded in a
   * single line, which is more than a list of titles told anyone.
   *
   * The Portfolio SCREEN still lists them one by one on purpose: that is the
   * view she grades from, where each row is a thing to open.
   */
  const drillIds = new Set((academyContent().writing?.dailyDrills || []).map((d) => d.id));
  const drillItems = portfolioItems.filter((i) => i.promptId && drillIds.has(i.promptId));
  const listedItems = portfolioItems.filter((i) => !(i.promptId && drillIds.has(i.promptId)));

  if (portfolioItems.length === 0) {
    out.push('No portfolio entries yet.');
  } else {
    out.push(line('Entries', String(portfolioItems.length)));
    if (drillItems.length > 0) {
      out.push(line('...of which daily writing drills, summarised below', String(drillItems.length)));
    }
    for (const item of listedItems.slice(0, 100)) {
      const subject = item.subject ? ` [${SUBJECT_LABELS[item.subject] || item.subject}]` : '';
      /**
       * THE FIELD IS dateCompleted, NOT completedAt. (Fixed Aug 13, 2026.)
       *
       * This line read `item.completedAt`, which portfolio rows have never
       * had — the schema is `portfolio: '++id, dateCompleted'` (db.js) and
       * addPortfolioEntry writes `dateCompleted`. So `formatDate(undefined)`
       * returned its 'no date' fallback and EVERY portfolio line in the
       * The records packet printed "no date — <title>". Every entry, for
       * as long as this section has existed.
       *
       * It survived because the fallback is graceful: a packet full of
       * "no date" looks like a parent who has not filled things in, not like
       * a bug. A loud failure here would have been found in a day.
       *
       * `completedAt` is kept as a fallback because a row that arrives from
       * the other computer's export, or from an older build, may carry it.
       */
      const kind = item.sourceLabel ? ` — ${item.sourceLabel}` : '';
      const grade = item.grade ? ` — graded ${item.grade}` : '';
      out.push(`${formatDate(item.completedAt || item.dateCompleted)} — ${item.title}${subject}${kind}${grade}`);
      if (item.detail) out.push(`    ${item.detail}`);
      if (item.reflection) out.push(`    Reflection: ${item.reflection}`);
      if (item.driveUrl) out.push(`    File: ${item.driveUrl}`);
    }
    if (listedItems.length > 100) out.push(`...and ${listedItems.length - 100} more entries.`);

    if (drillItems.length > 0) {
      const dated = drillItems.map((i) => i.completedAt).filter(Boolean).sort();
      const graded = drillItems.filter((i) => i.grade);
      const spread = {};
      for (const i of graded) spread[i.grade] = (spread[i.grade] || 0) + 1;
      const skills = [...new Set(
        drillItems
          .map((i) => (academyContent().writing?.dailyDrills || []).find((d) => d.id === i.promptId)?.skillLabel)
          .filter(Boolean)
      )];
      out.push('');
      out.push(`DAILY WRITING DRILLS — ${drillItems.length} entries, 15 minutes each`);
      if (dated.length) {
        out.push(`    ${formatDate(dated[0])} to ${formatDate(dated[dated.length - 1])}`);
      }
      out.push(`    ${graded.length} of ${drillItems.length} graded${
        graded.length ? `: ${Object.keys(spread).sort().map((g) => `${g} ×${spread[g]}`).join(' · ')}` : ''
      }`);
      if (skills.length) out.push(`    Structures drilled: ${skills.join(', ')}`);
    }
  }

  // ---- Administrative records ----
  out.push(section('6. ACTIVITY AND TEST RECORDS'));
  /**
   * COMPLETED FIELD TRIPS COME FROM TWO PLACES, AND BOTH BELONG HERE.
   * (Fixed Aug 13, 2026.)
   *
   * This section used to read `adminRecords` alone. That table is what the
   * parent types by hand in Records. But the app also has a Field Trip
   * Planner with 21 researched local trips in it, and completing one there
   * wrote to `fieldTrips` — a table this packet never looked at.
   *
   * So a trip she planned, drove to, and marked complete reached her
   * records only as a generic Portfolio line, while the section headed
   * "Field Trips" sat empty unless she typed the same trip in a second time.
   *
   * The dedup below is the reason this is safe to merge rather than append:
   * if she DID type it in by hand, destination+date matches and the planner
   * copy stands down, so the trip appears once.
   */
  const handKeys = new Set(
    adminRecords
      .filter((r) => r.kind === 'field-trip')
      .map((r) => `${(r.title || '').trim().toLowerCase()}|${(r.date || '').slice(0, 10)}`)
  );
  const plannerTrips = fieldTrips
    .filter((t) => t.status === 'completed' && t.destination)
    .map((t) => ({
      kind: 'field-trip',
      date: (t.date || t.completedAt || '').slice(0, 10),
      title: t.destination,
      hours: Number(t.hours) || 0,
      detail: t.notes || null,
      driveUrl: null
    }))
    .filter((t) => !handKeys.has(`${t.title.trim().toLowerCase()}|${t.date}`));

  const byKind = {};
  for (const record of [...adminRecords, ...plannerTrips]) (byKind[record.kind] ??= []).push(record);
  for (const list of Object.values(byKind)) {
    list.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  }
  const kinds = Object.keys(KIND_LABELS).filter((k) => byKind[k]?.length);
  if (kinds.length === 0) {
    out.push('None recorded yet.');
  } else {
    for (const kind of kinds) {
      out.push('');
      out.push(KIND_LABELS[kind]);
      // Field trips carry hours for the same reason volunteering does: it is
      // instructional time, and a reviewer asking "how much" should not have
      // to add up a list by hand.
      if (kind === 'volunteer' || kind === 'field-trip') {
        const total = byKind[kind].reduce((n, r) => n + (Number(r.hours) || 0), 0);
        if (total > 0) out.push(`Total hours: ${total}`);
      }
      for (const record of byKind[kind]) {
        const hours =
          (kind === 'volunteer' || kind === 'field-trip') && record.hours
            ? ` — ${record.hours} hours`
            : '';
        /**
         * THE TEST SCORE PRINTS. (Aug 23, 2026.)
         *
         * `addAdminRecordEntry` stores a `score` on every `kind: 'test'` row,
         * deliberately, with a note about tracking growth across years. This
         * loop printed a date and a title and dropped it — so under the
         * heading "Standardized Test Records", in the one document a state
         * reviewer is handed, the packet named the test and withheld the
         * result. The number was on screen everywhere else and missing from
         * the only place it is evidence.
         */
        const score = kind === 'test' && record.score ? ` — ${record.score}` : '';
        out.push(`${formatDate(record.date)} — ${record.title}${score}${hours}`);
        if (record.detail) out.push(`    ${record.detail}`);
        if (record.driveUrl) out.push(`    File: ${record.driveUrl}`);
      }
    }
  }

  // ---- Quarterly Mission Evaluations ----
  //
  // Placed after the portfolio and before the filing-cabinet address,
  // because for a homeschool record this IS the assessment evidence —
  // it stands in for the standardized testing this family deliberately
  // does not do more often than the law requires.
  //
  // ONLY APPROVED EVALUATIONS APPEAR. A scored-but-unapproved rubric is
  // a draft, and a draft that shows up in a records packet a year later
  // reads exactly like a finished assessment.
  out.push(section('7. QUARTERLY MISSION EVALUATIONS'));
  const approvedMissions = missionEvaluations
    .filter((m) => m.parentApproved && missionScoreTotals(m.scores))
    .sort((a, b) => (a.quarter || '').localeCompare(b.quarter || ''));
  if (approvedMissions.length === 0) {
    out.push('None finalized yet.');
  } else {
    out.push('Project-based assessment, scored on the same rubric each quarter and');
    out.push('finalized by the parent. Scores run 1 (not yet) to 4 (excellent).');
    for (const mission of approvedMissions) {
      const totals = missionScoreTotals(mission.scores);
      const title = mission.customTitle || findProposal(mission.projectId)?.title || 'Mission';
      out.push('');
      out.push(`${mission.quarter} — ${title}`);
      out.push(`  Score: ${totals.total} of ${totals.max}`);
      for (const criterion of MISSION_RUBRIC_CRITERIA) {
        out.push(`    ${criterion.label}: ${mission.scores[criterion.id]}`);
      }
      if (mission.completedAt) out.push(`  Completed: ${formatDate(mission.completedAt)}`);
      if (mission.driveUrl) out.push(`  Files: ${mission.driveUrl}`);
      if (mission.feedback) {
        out.push('  Assessment:');
        for (const paragraph of mission.feedback.split('\n').filter(Boolean)) {
          out.push(`    ${paragraph}`);
        }
      }
    }
  }


  /**
   * ---- THE SKILLS NO TEST MEASURES. (Added Aug 28, 2026.) ----
   *
   * The parent: *"how to use the engineer readiness in the parent dashboard.
   * that isn't connected to anything."*
   *
   * She was right. Eleven skills, three levels, a written rubric, and a full
   * dated history of every level change — all of it stored, and read by exactly
   * two screens: the one she awards on, and a counter on his rewards page. It
   * reached no record at all.
   *
   * The rule at the top of this file says what that made it: *"Every line below
   * is read from records the app already holds. If something is missing here,
   * the fix is to record it in the app, not to type it into the packet."* This
   * WAS recorded in the app. The packet was the thing that was wrong.
   *
   * `readiness.js` states the case better than this comment can: *"a homeschool
   * transcript struggles to evidence soft skills, and dated levels against a
   * written standard are exactly that evidence."*
   *
   * ---- WHY THE HISTORY AND NOT JUST THE LEVEL ----
   *
   * "Gold in Technical Writing" is an opinion. "Bronze Oct 2026, Silver Feb
   * 2027, Gold Mar 2028" is a record of growth, and the second one is what a
   * reader can actually use. The history array already exists precisely because
   * overwriting it once destroyed the date he first reached Bronze.
   *
   * ---- THE EMPTY STATE IS A REAL ANSWER ----
   *
   * A skill with no award prints as not yet awarded. It does NOT print Bronze,
   * a dash, or a zero. This is the same rule `participationRecord.js` enforces:
   * a blank is true, an invented level is a lie in a compliance document.
   */
  out.push(section('8. ENGINEER READINESS'));
  const awardedSkills = READINESS_SKILLS.filter((skill) => readinessAwards[skill.id]?.level);
  out.push('Practical engineering skills, assessed by the parent against a written');
  out.push('rubric rather than by a test. Levels run Bronze (does it when prompted)');
  out.push('to Silver (does it unprompted, and can say why) to Gold (does it in');
  out.push('open-ended situations, and can teach it). Not graded, and deliberately');
  out.push('not part of any subject average.');
  out.push('');
  if (awardedSkills.length === 0) {
    out.push(`None awarded yet. ${READINESS_SKILLS.length} skills are tracked.`);
  } else {
    out.push(`${awardedSkills.length} of ${READINESS_SKILLS.length} skills awarded.`);
    for (const skill of awardedSkills) {
      const award = readinessAwards[skill.id];
      out.push('');
      out.push(`${skill.name} — ${award.level}`);
      const criteria = skill.levels?.[award.level];
      if (criteria) out.push(`  Standard met: ${criteria}`);
      // The dated ladder. Falls back to the single updatedAt for a row written
      // before the history array existed, so an early award is not shown as
      // undated when the app does know when it happened.
      const history = Array.isArray(award.history) && award.history.length
        ? award.history
        : award.updatedAt
          ? [{ level: award.level, at: award.updatedAt }]
          : [];
      for (const step of history) {
        out.push(`  ${step.level}: ${formatDate(step.at)}`);
      }
      if (award.note) out.push(`  Evidence: ${award.note}`);
    }
    const notYet = READINESS_SKILLS.filter((skill) => !readinessAwards[skill.id]?.level);
    if (notYet.length > 0) {
      out.push('');
      out.push(`Not yet awarded: ${notYet.map((s) => s.name).join(', ')}.`);
    }
  }

  // ---- Checklist ----
  out.push(section(`9. ${stateName.toUpperCase()} REQUIREMENTS CHECKLIST`));
  out.push('As marked by the parent. Ticking a box records her own confirmation;');
  out.push('this app does not verify or file anything.');
  out.push('');
  for (const requirement of GEORGIA_REQUIREMENTS) {
    const check = complianceChecks[requirement.id];
    const mark = check?.done ? '[x]' : '[ ]';
    const when = check?.done && check.completedAt ? ` (marked ${formatDate(check.completedAt)})` : '';
    out.push(`${mark} ${requirement.title}${when}`);
  }

  // ---- Where the supporting files live ----
  //
  // Last, not first, because it is a pointer rather than a record. A
  // reader wants the attendance and the grades before they want the
  // filing cabinet's address.
  out.push(section('10. SUPPORTING FILES'));
  const linkedFolders = EVIDENCE_FOLDERS.filter((folder) => evidenceLinks[folder.key]);
  if (linkedFolders.length === 0) {
    out.push('No document folders linked. Scans, photos, certificates and score reports');
    out.push('are not stored in this app — link the folders that hold them so this packet');
    out.push('can point at them.');
  } else {
    out.push('This app stores no files, only links. The documents behind these records live');
    out.push('at the addresses below. Access to them is controlled where they are stored, not');
    out.push('by this packet.');
    for (const folder of linkedFolders) {
      out.push('');
      out.push(folder.label);
      out.push(`  ${evidenceLinks[folder.key]}`);
    }
  }

  out.push('');
  out.push('End of packet.');
  return out.join('\n');
}
