/**
 * Academic Success Center — STATIC SEED DATA.
 *
 * This file is the seed layer only. It defines which book slots and
 * which quarterly assignment slots each subject *should* have; the
 * parent's real books, real titles/topics, real due dates, and real
 * completion status live in the `academicBooks` / `academicAssignments`
 * Dexie tables (db.js v16) and are hydrated from these seeds once per
 * `slotId`, never overwritten afterward. Same "static seed + persisted
 * override" pattern already used for Khan Academy assignments — see
 * useAppStore.js's hydrate().
 *
 * HISTORY: this file originally existed as scheduling hooks/placeholders
 * ONLY, built before the Academic Success Center existed, so the real
 * Center could attach a real book/report/due date later without the
 * curriculum needing to be rewritten (PROJECT_PLAN.md Part 9's
 * "Development Note"). That Center is now built (v1 — Books,
 * Assignments, Portfolio) and these seeds feed it directly.
 *
 * REAL CONTENT ONLY: `title`/`author` are deliberately null and topics
 * are deliberately unset. No book title in this app is ever guessed —
 * the parent fills in the real book she actually has or actually
 * assigns. A slot's `note` describes what the slot is FOR (which is
 * real information, derived from that subject's real curriculum), never
 * what book fills it.
 *
 * BLACK AMERICAN EXCELLENCE: four subjects carry a slot flagged
 * `blackExcellence: true`, per Part 9's requirement that "every
 * applicable subject should intentionally include Black American experts
 * and innovators." These are still title-less like every other slot —
 * what makes them different is that a real, verified list of candidate
 * titles exists for them in blackExcellenceLibrary.js, offered in the
 * Book Library with one click. The slot is Required rather than
 * Recommended on purpose: this was an explicit ask, not a nice-to-have.
 *
 * ⚠️ CHANGING A DUE DATE HERE DOES NOTHING FOR A LEARNER WHO ALREADY HAS
 * THE ROW. Hydration runs once per slotId and never overwrites. Every
 * learner who has used the app for more than a day already has these
 * rows, so a seed edit reaches new Academies only.
 *
 * To move a date on a real screen you must ALSO add an entry to
 * `ASSIGNMENT_CORRECTIONS` in src/store/useAppStore.js, naming the wrong
 * value it is replacing so a date the parent chose herself is never
 * touched. That table's own comment records the day this was learned:
 * everything was fixed here, everything was verified, and none of it
 * reached the databases that matter — "the parent looked at her real
 * screen and the old dates were still there." It happened again on
 * Sept 5, 2026, by exactly the same route.
 *
 * `verify-assignment-dates.mjs` holds the two in agreement once both
 * exist. It cannot tell that a seed CHANGED — nothing can see history —
 * so this paragraph is the half of the rule that has to be read.
 *
 * SLOT IDS: every seed entry carries a stable `slotId`. Hydration is
 * idempotent per slotId, which means (a) re-running hydrate never
 * duplicates a slot, and (b) adding new subjects/quarters to this file
 * later automatically seeds them for an existing user without touching
 * any slot she has already filled in. Never renumber or reuse an
 * existing slotId — that would orphan the parent's real data.
 */

// Subject-level book slots (Required / Recommended / Optional /
// Reference), per Part 9's "Personal Book Library" and "Subject Reading
// Libraries."
export const subjectBookPlaceholders = {
  math: [
    { slotId: 'book::math::1', type: 'Recommended', title: 'Reaching for the Moon: The Autobiography of NASA Mathematician Katherine Johnson', author: 'Katherine Johnson', blackExcellence: true, note: 'Math history / applied-math biography' }
  ],
  reading: [
    { slotId: 'book::reading::1', type: 'Required', title: 'Ghost', author: 'Jason Reynolds', blackExcellence: true, note: 'Required grade-level novel' },
    { slotId: 'book::reading::2', type: 'Recommended', title: 'Hidden Figures: Young Readers\' Edition', author: 'Margot Lee Shetterly', blackExcellence: true, note: 'Recommended independent read' },
    { slotId: 'book::reading::3', type: 'Optional', title: 'Tristan Strong Punches a Hole in the Sky', author: 'Kwame Mbalia', blackExcellence: true, note: 'Optional free-choice read' },
    /**
     * HATCHET, BACK AS ITS OWN SLOT (Nov 30, 2026) -- parent-approved in chat.
     *
     * It is NOT a re-swap. Hatchet WAS `book::reading::1` until Aug 7, 2026,
     * when she replaced it with Ghost on purpose; that decision stands and
     * reading::1 is untouched. What this adds is the row the library never
     * had for a book he actually read: the Nov 29-30 audit found SIX logged
     * reading nights for Hatchet (Oct 6-16) with no book to attach to, and
     * the Q1 Reading Assignment and Book Report both still name it.
     *
     * Seeds as 'not-started' like every other slot. He has in fact finished
     * it -- that is hers to tick, because the seeder may not decide on her
     * behalf that a book is complete.
     */
    { slotId: 'book::reading::4', type: 'Required', title: 'Hatchet', author: 'Gary Paulsen', note: 'Q1 assigned novel, read Oct 6-16; the Q1 Reading Assignment and Book Report name it' },
    // Came from the retired `writing` subject in the merge (Aug 6, 2026),
    // placed here in ACADEMIC_BOOK_TYPES order rather than appended —
    // Required, Recommended, Optional, Reference. A grammar or
    // writing-craft book is a Reference in the literal sense: it gets
    // consulted, not read front to back, and 'Reference' already existed
    // as a type for exactly this.
    //
    // The slotId deliberately keeps its old `writing` key. Slot ids are
    // the stable identity a seeded row is matched on, so renaming one
    // would orphan whatever the parent had already recorded against it
    // and seed a duplicate beside it.
    { slotId: 'book::writing::1', type: 'Reference', title: 'Just Write: Here\'s How!', author: 'Walter Dean Myers', blackExcellence: true, note: 'Writing-craft or grammar reference' }
  ],
  socialStudies: [
    { slotId: 'book::socialStudies::1', type: 'Required', title: 'A Long Walk to Water', author: 'Linda Sue Park', note: 'World regional history read (Africa, Middle East, or Southern/Eastern Asia)' },
    { slotId: 'book::socialStudies::2', type: 'Recommended', title: 'National Geographic Kids Guide to Genealogy', author: 'T. J. Resler', note: 'Genealogy or family-history-methods read' },
    { slotId: 'book::socialStudies::3', type: 'Required', title: 'Red-Tail Angels: The Story of the Tuskegee Airmen of World War II', author: 'Patricia C. McKissack and Fredrick L. McKissack', blackExcellence: true, note: 'Black American Excellence — Black American history, aviation, or civil-rights read pairing with the Trailblazers unit (see the Black American Excellence Library for real, verified titles)' }
  ],
  // Aerospace, Science, and Technology did not exist as built subjects
  // when this file was first written. Their slots below are described
  // against what those courses ACTUALLY cover in this app — Aerospace's
  // 49 quarter-tagged lessons across Q1-Q4 + Summer, Science's Khan
  // Academy MS Biology sequence plus the hands-on experiments in
  // scienceExperiments.js, and Technology's semester-paced Q1-Q2 (web
  // development, automation, robotics programming) — not against a
  // generic reading list.
  aerospace: [
    { slotId: 'book::aerospace::1', type: 'Required', title: 'Black Wings: Courageous Stories of African Americans in Aviation and Space History', author: 'Von Hardesty', blackExcellence: true, note: 'Aerospace/aviation nonfiction or a NASA publication, paced alongside the quarterly Aerospace lessons' },
    { slotId: 'book::aerospace::2', type: 'Recommended', title: 'Eugene Bullard: World\'s First Black Fighter Pilot', author: 'Larry W. Greenly', blackExcellence: true, note: 'Biography or autobiography of a real aerospace engineer, astronaut, or aviation pioneer' },
    { slotId: 'book::aerospace::3', type: 'Reference', title: 'Rocketry: Investigate the Science and Technology of Rockets and Ballistics', author: 'Carla Mooney', note: 'Reference kept on the shelf all year (rocketry, flight, or engineering-design handbook)' },
    { slotId: 'book::aerospace::4', type: 'Required', title: 'Chasing Space: Young Readers\' Edition', author: 'Leland Melvin', blackExcellence: true, note: 'Black American Excellence — biography or memoir of a Black American aerospace engineer, astronaut, mathematician, or aviator (see the Black American Excellence Library for real, verified titles)' },
    /**
     * APOLLO 8 (Nov 30, 2026) -- parent-approved in chat.
     *
     * `asg::aerospace::Q1::1` has assigned it since Aug (due 2026-10-16) and
     * he logged a reading night against it on Oct 26, but the library held no
     * row for it, so that night joined nothing. It existed in the repo only as
     * `rec-apollo8`, a candidate offered for book::aerospace::1 -- a slot that
     * went to Black Wings instead. Title, author, publisher and year here are
     * the ones already verified in bookRecommendations.js, not re-sourced.
     */
    { slotId: 'book::aerospace::5', type: 'Required', title: 'Apollo 8: The Mission That Changed Everything', author: 'Martin W. Sandler', note: 'Q1 Aerospace reading spine, assigned by asg::aerospace::Q1::1 (due 2026-10-16)' },
  ],
  science: [
    { slotId: 'book::science::1', type: 'Recommended', title: 'The Immortal Life of Henrietta Lacks: The Young Reader’s Edition', author: 'Rebecca Skloot and Gregory Mone', blackExcellence: true, note: 'Life-science read paced alongside Khan Academy MS Biology (cells, body systems, genetics, ecosystems)' },
    { slotId: 'book::science::2', type: 'Optional', title: 'Janice VanCleave\'s A+ Science Fair Projects', author: 'Janice VanCleave', note: 'Hands-on experiment or science-project book to pair with the Science experiments already in the Writing Journal' },
    { slotId: 'book::science::3', type: 'Required', title: 'Find Where the Wind Goes: Moments from My Life', author: 'Mae Jemison', blackExcellence: true, note: 'Black American Excellence — biography or collective biography of Black American scientists (see the Black American Excellence Library for real, verified titles)' }
  ],
  // PE & Nutrition was missed in the v1 pass and added in the Part 9
  // completion audit (Aug 2026) — it is a real active subject with a
  // full curriculum, and Part 9 names it directly ("sports science,
  // nutrition, fitness, exercise physiology"). Framing rule for this
  // subject applies here exactly as it does everywhere else in PE: books
  // are about strength, health, and how the body works — never
  // appearance, weight loss, or body comparison.
  pe: [
    { slotId: 'book::pe::1', type: 'Recommended', title: 'The Way We Work: Getting to Know the Amazing Human Body', author: 'David Macaulay', note: 'How the body works — sports science, exercise physiology, or strength-training fundamentals for a young athlete' },
    { slotId: 'book::pe::2', type: 'Optional', title: 'The Complete Cookbook for Young Chefs', author: 'America\'s Test Kitchen Kids', note: 'Nutrition or real cooking reference to pair with the Nutrition track' }
  ],
  technology: [
    { slotId: 'book::technology::1', type: 'Recommended', title: 'Python for Kids, 2nd Edition: A Playful Introduction to Programming', author: 'Jason R. Briggs', note: 'Coding or computer-science read paced alongside the Q1-Q2 Technology lessons' },
    { slotId: 'book::technology::2', type: 'Recommended', title: 'Great Minds of Science (Black Lives #1): A Nonfiction Graphic Novel', author: 'Tonya Bolden', blackExcellence: true, note: 'Biography of a real computer scientist, programmer, or inventor' },
    { slotId: 'book::technology::3', type: 'Required', title: 'African American Inventors (Black Stars)', author: 'Otha Richard Sullivan with Jim Haskins', blackExcellence: true, note: 'Black American Excellence — Black American inventors, engineers, or computing pioneers (see the Black American Excellence Library for real, verified titles)' }
  ]
};

// Quarter-level scheduling hooks — reading assignments and major
// assignments, per Part 9's "Intelligent Book Assignment System,"
// "Book Report Center," and "Major Academic Projects." Each entry is a
// SLOT with a real intent and no real content: the parent gives it a
// real title/topic and (optionally) a real due date in the Academic
// Success Center's Parent Setup tab, which is what turns it from a
// placeholder into a real, trackable assignment.
const READING_QUARTERS = ['Q1 2026-2027', 'Q2 2026-2027', 'Q3 2026-2027', 'Q4 2026-2027', 'Summer 2027'];

export const quarterlyAcademicPlaceholders = {
  math: {
    'Q1 2026-2027': [{ slotId: 'asg::math::Q1::1', type: 'Portfolio Entry', format: 'applied-math', dueDate: '2026-10-02', title: 'Decimal place value in the real world — cost out a build', note: 'Pick something you actually want to build — a model rocket, a shelf, a PC. Price at least 8 real parts from a real store, to the cent, and total them. Then show that total rounded to the nearest dollar and to the nearest ten dollars, and say which one you would use to tell someone what it costs, and why.' }],
    'Q2 2026-2027': [{ slotId: 'asg::math::Q2::1', type: 'Portfolio Entry', format: 'applied-math', dueDate: '2026-11-06', title: 'Ratios and proportion — build a scale model to spec', note: 'Choose a real object with published dimensions — a rocket, a plane, a car. Pick a scale (1:50, 1:100), then build or draw it to that scale. Show the arithmetic for at least 5 measurements: full size, the ratio, the model size. Measure the finished model and give the percent error for each one.' }],
    'Q3 2026-2027': [{ slotId: 'asg::math::Q3::1', type: 'Portfolio Entry', format: 'applied-math', dueDate: '2027-02-05', title: 'Negative numbers — chart altitude against temperature', note: 'Find real temperature-by-altitude numbers — a weather balloon sounding or a standard atmosphere table — for at least 8 altitudes, going high enough that the temperatures turn negative. Plot altitude against temperature, label both axes with units, and work out the drop in °C per 1,000 m between two points you pick. Say what the negative sign means for a plane cruising at 11,000 m.' }],
    'Q4 2026-2027': [{ slotId: 'asg::math::Q4::1', type: 'Portfolio Entry', format: 'applied-math', dueDate: '2027-04-30', title: 'Geometry — surface area of a payload fairing', note: 'A payload fairing is a cone sitting on a cylinder. Pick real dimensions — 2 numbers for the cone, 2 for the cylinder, a real rocket\'s or your own — draw it labelled, and compute the surface area of the cone, the cylinder and the total, formulas written out and units squared. Then use it: at a price per square metre you choose, what does the skin cost?' }],
    'Summer 2027': [{ slotId: 'asg::math::Summer::1', type: 'Portfolio Entry', format: 'applied-math', dueDate: '2027-07-09', title: 'Transformations — design a tiled heat-shield pattern', note: 'Design one tile that covers a surface with no gaps, then cover at least a 6 by 6 area with it using only sliding, turning and flipping. Mark on the drawing where you used each move and name it. Finish by saying why a gap in a real heat shield matters.' }]
  },
  reading: {
    'Q1 2026-2027': [
      /**
       * THE BOOK STARTS WHEN THE OTHER REPORT IS TURNED IN. (Moved Sept 5, 2026.)
       *
       * The parent: the Hatchet book should not be started until Sept 18,
       * which is when the A Long Walk to Water report is due.
       *
       * At 2026-09-18 it could not be. A Reading Assignment carries a 21-day
       * lead — a novel is not read the night before — so a book DUE Sept 18
       * had been saying "start now" since Aug 28, on his board beside the
       * report he was supposed to be finishing. Starting Sept 18 means
       * finishing Oct 9.
       *
       * The date it moves onto is the one the Hatchet BOOK REPORT just
       * vacated, and that is not a coincidence: the report moved to Oct 30 for
       * the same reason in the same pass, and Oct 30 is three weeks after this
       * — the pattern every other report in this file uses. The whole Hatchet
       * chain now sits behind Sept 18 rather than straddling it.
       *
       * KNOWN AND ACCEPTED: Aug 28 to Sept 17 has no new Reading Assignment
       * open. He is not idle — A Long Walk to Water's report runs notes, draft
       * and polish across exactly that window — but there is no new book in
       * his hands until Sept 18, and that is the deliberate trade for not
       * having two books open at once.
       */
      /**
       * THE HATCHET READING (asg::reading::Q1::1) WAS RETIRED. (Oct 5, 2026.)
       *
       * The parent: Red-Tail Angels was on his English card twice — once as the
       * Social Studies reading moved there, due Oct 30, and once on this slot,
       * where the Hatchet reading had been swapped to it, due Oct 9. She kept
       * the Oct 30 one. This slot is in RETIRED_ASSIGNMENT_SLOTS, so it is never
       * seeded again and an untouched row is deleted on hydrate.
       *
       * The jacket report below now goes with the Oct 30 reading rather than the
       * Oct 9 one, and stays due Oct 30 — the same day he finishes the book, at
       * the parent's direction. That is deliberately inside the usual "a report
       * lands two weeks after its book" rule; verify-assignment-dates.mjs and
       * verify-academic-schedule.mjs name this one slot as the exception.
       */
      /**
       * TWO BOOK REPORTS WERE OPEN AT ONCE. (Moved Sept 5, 2026.)
       *
       * The parent: the Hatchet report should not start until the A Long Walk
       * to Water report is turned in. She was right, and the arithmetic says
       * why.
       *
       * A Book Report carries four weekly milestones — read, notes, draft,
       * polish — and a 21-day lead on the first one. So the date a report
       * actually LANDS ON HIS BOARD is its due date minus 42 days, not minus
       * seven. At 2026-10-09 that was Aug 28: the Hatchet reading step opened
       * three weeks BEFORE the Salva's-well report it was supposed to follow
       * was even due, and both sat on his board together.
       *
       * This is the same fault this file has now found three times at three
       * different depths — a date with no run-up, then a milestone with no
       * start, and now two run-ups overlapping each other. Each fix looked
       * complete and the next one was sitting one level down.
       *
       * 2026-10-30 is the earliest date that clears it: minus 42 days is
       * Sept 18, the day A Long Walk to Water is due. It is also the last day
       * of Q1's due window (QUARTER_DUE_WINDOWS.Q1 ends [10, 30]), so there is
       * no slack left in this quarter — a fifth Q1 report would have nowhere
       * legal to go, and that is a real constraint rather than an oversight.
       *
       * The reading assignment for Hatchet is still due Sept 18 and has not
       * moved. He reads the book on that schedule; the report's own "read"
       * step is then already satisfied when it opens, which is the correct
       * relationship between the two and was not true before.
       *
       * ---- WHY THIS IS A DATE AND NOT A RULE ----
       *
       * Because the app cannot express the rule. Nothing anywhere models "this
       * assignment waits for that one" — there are only dates, and a date is
       * the only tool available today. Hand-computing minus-42 to encode a
       * dependency is exactly the kind of arithmetic that goes stale the next
       * time either date moves.
       *
       * docs/ASSIGNMENT_PREREQUISITES.md scopes the real fix as platform work.
       * When it lands, this date is free to go back to the three-weeks-after
       * pattern every other report in this file uses.
       */
      { slotId: 'asg::reading::Q1::2', type: 'Book Report', dueDate: '2026-10-30', format: 'creative-project', title: 'Red-Tail Angels — book jacket redesign', note: 'Redesign the cover and write a 150-word back-cover blurb. Deliberately a visual project: his writing is two strands behind his reading, and Q1 is grammar catch-up. Runs alongside the Red-Tail Angels reading and is due the day he finishes it.' },
      /**
       * Red-Tail Angels' reading lives on the English Language Arts card.
       * (Moved Oct 5, 2026 at the parent's direction.) It kept its
       * `asg::socialStudies::Q1::2` slot id on purpose: a slot id is the
       * identity a hydrated row is matched on, so renaming it would orphan the
       * row and seed a duplicate. Only the subject it is filed under moved —
       * for an already-hydrated row that happens in ASSIGNMENT_CORRECTIONS.
       */
      { slotId: 'asg::socialStudies::Q1::2', type: 'Reading Assignment', dueDate: '2026-10-30', title: 'Red-Tail Angels: The Tuskegee Airmen — weekly chapter pacing', note: 'Weekly chapter pacing. Read it for itself — the historical analysis that used to follow it was dropped Sept 5, 2026, and Q2\'s writing is the family-history research paper instead.' },
      { slotId: 'asg::writing::Q1::1', type: 'Writing Portfolio Entry', format: 'writing-sample', dueDate: '2026-10-23', title: 'Q1 writing portfolio — his strongest Journal entry', note: 'Pick your strongest Writing Journal entry from this quarter. Write two sentences saying why it is the best one. Then revise it once more: fix every spelling and grammar error, and rewrite the one paragraph you know is weakest. Turn in the revised version, not the original.' }
    ],
    'Q2 2026-2027': [
      { slotId: 'asg::reading::Q2::1', type: 'Reading Assignment', dueDate: '2026-11-20', title: 'Hidden Figures: Young Readers\' Edition — Margot Lee Shetterly', note: 'Weekly chapter pacing. Pairs with the genealogy quarter in Social Studies and with his aerospace goal.' },
      { slotId: 'asg::reading::Q2::2', type: 'Book Report', dueDate: '2026-12-11', format: 'biography', title: 'Hidden Figures — figure profile and letter to the author', note: 'Profile one of the mathematicians, then write a letter to Margot Lee Shetterly. First real structured writing of the year, still scaffolded.' },
      { slotId: 'asg::writing::Q2::1', type: 'Research Paper', format: 'person-study', dueDate: '2026-12-18', title: 'Research paper — a Black American aviator or engineer, three sources', note: 'Pick one Black American aviator or engineer — Bessie Coleman, the Tuskegee Airmen, Katherine Johnson, Robert Lawrence, Mary Jackson. Use three independent sources and name each one. Answer one question about them rather than telling their whole life: what did they have to get past, and what did they change for the people after them?' }
    ],
    'Q3 2026-2027': [
      { slotId: 'asg::reading::Q3::1', type: 'Reading Assignment', dueDate: '2027-01-29', title: 'Ghost — Jason Reynolds', note: 'Weekly chapter pacing. A track-team novel about a boy outrunning his own history — fast, funny, and about what to do with pressure.' },
      { slotId: 'asg::reading::Q3::2', type: 'Presentation', dueDate: '2027-03-19', format: 'speech', title: 'Ghost — 3-minute pitch', note: 'Pitch the book in 3 minutes, out loud, with nothing read off a page: the trouble Ghost is in, the 2 smartest things he does about it, and why someone should read it. Practise it twice, timed, before you give it.' },
      { slotId: 'asg::writing::Q3::1', type: 'Writing Portfolio Entry', format: 'writing-sample', dueDate: '2027-03-05', title: 'Q3 writing portfolio — his strongest Journal entry', note: 'Pick your strongest Writing Journal entry from this quarter. Write two sentences saying why it is the best one. Then revise it once more: fix every spelling and grammar error, and rewrite the one paragraph you know is weakest. Turn in the revised version, not the original.' }
    ],
    'Q4 2026-2027': [
      { slotId: 'asg::reading::Q4::1', type: 'Reading Assignment', dueDate: '2027-04-23', title: 'March: Book One — John Lewis, Andrew Aydin, and Nate Powell', note: 'Weekly chapter pacing. Graphic memoir, 128 pages — serious content in an accessible format.' },
      { slotId: 'asg::reading::Q4::2', type: 'Book Report', dueDate: '2027-05-14', format: 'character-study', title: 'March: Book One — literary analysis', note: 'Pick one person in the book and track how they change from the first pages to the last. Give 3 moments, with page numbers, that show the change, and say what caused each one. Finish with a paragraph on what the book is arguing about courage. This is the one full formal essay of the year — build it one step a week.' },
      { slotId: 'asg::writing::Q4::1', type: 'Research Paper', format: 'failure-analysis', dueDate: '2027-05-21', title: 'Capstone research paper — an engineering failure and what it changed', note: 'Pick an engineering failure — Challenger, Apollo 1, the Tacoma Narrows bridge, the Hyatt Regency walkway. Three independent sources, each named. Explain what physically failed, the decision that let it happen, and the rule or standard that changed afterwards. This is the longest piece of the year: build it one step a week.' }
    ],
    'Summer 2027': [
      { slotId: 'asg::reading::Summer::1', type: 'Reading Assignment', dueDate: '2027-06-25', title: 'Tristan Strong Punches a Hole in the Sky — Kwame Mbalia', note: 'Independent summer reading. Black American folklore turned adventure — John Henry and Brer Rabbit as living characters. Book-club style discussion with a parent instead of a write-up.' },
      { slotId: 'asg::writing::Summer::1', type: 'Writing Portfolio Entry', format: 'writing-sample', dueDate: '2027-06-30', title: 'Summer writing portfolio — his strongest Journal entry', note: 'Pick your strongest Writing Journal entry from the summer. Write two sentences saying why it is the best one. Then revise it once more: fix every spelling and grammar error, and rewrite the one paragraph you know is weakest. Turn in the revised version, not the original.' }
    ]
  },
  socialStudies: {
    // Q1 is Khan Academy World History alone now — Mission Control's own
    // Social Studies lessons start in Q2 — so this quarter's work is paced
    // against Khan's Early Agrarian Societies unit rather than a lesson.
    'Q1 2026-2027': [
      { slotId: 'asg::socialStudies::Q1::1', type: 'Reading Assignment', dueDate: '2026-08-28', title: 'A Long Walk to Water — weekly chapter pacing', note: 'Paced alongside Khan Academy\'s Early Agrarian Societies World History unit' },
      /**
       * THE BOOK REPORT FOR A LONG WALK TO WATER. (Added Aug 10, 2026.)
       *
       * The parent, looking at the reading row: "Is he supposed to be doing a
       * book report to this book. It doesn't show, it just states that it is
       * due." He was not — Social Studies Q1 had two Reading Assignments and
       * no graded writing of any kind, so the quarter's grade rested entirely
       * on Khan unit tests.
       *
       * Same format she chose for the Hatchet report: Creative Project. That
       * format asks for a made thing plus a written page explaining what it
       * represents, which chapter it comes from, and what he would change.
       *
       * The made thing here is Salva's well, because the end of this book is
       * literally water engineering — a drilled borehole, a casing, a pump —
       * and he wants to be an engineer. A labelled cross-section counts as
       * much as a physical model.
       *
       * DUE THREE WEEKS AFTER THE BOOK, not with it. The four Book Report
       * milestones run one a week (read, notes, draft, polish), so a report
       * due the same day as the reading leaves no room for three of them.
       * Sept 18 is a Friday and a full school day.
       */
      /**
       * NOT A BOOK REPORT. (Retyped Sept 5, 2026.)
       *
       * The parent, against the usual middle-school load: one book report per
       * quarter, in language arts only — none in history, science or
       * aerospace. This slot was typed 'Book Report' and had never been one in
       * content: it asks him to build a well, which is the Portfolio Entry
       * 'build' format almost word for word ("a model, a rocket, a print, a
       * drawing to scale").
       *
       * The type is not a label here. 'Book Report' carries four weekly steps
       * and a 21-day lead on the first, so this sat on his board for 42 days;
       * 'Portfolio Entry' carries seven days and no chain. That is the right
       * shape for one afternoon's build, and it is most of why Q1 looked
       * crowded.
       *
       * The DUE DATE does not move. Sept 18 is the day the Hatchet chain is
       * built to start behind — see the reading note above.
       */
      { slotId: 'asg::socialStudies::Q1::3', type: 'Portfolio Entry', dueDate: '2026-09-18', format: 'build', title: 'A Long Walk to Water — build or draw Salva\'s well', note: 'Build or draw a cross-section of the borehole well from the end of the book. Label at least 6 parts, write down the real measurements you used, and photograph the finished thing. Finish with 2 sentences on why that well changes life in the village.' }
    ],
    // Q2 is the Genealogy quarter, on its own.
    'Q2 2026-2027': [
      /**
       * A REPORT THE NOTE PROMISED AND NOTHING SCHEDULED. (Added Aug 10, 2026.)
       *
       * The reading assignment for this book carried a note describing a
       * report — but its TYPE was Reading Assignment, so the app never asked
       * for the report, never scaffolded it, and never graded it. Three books
       * were in that state. The parent found the same fault on A Long Walk to
       * Water: "Is he supposed to be doing a book report to this book. It
       * doesn't show, it just states that it is due."
       *
       * Dated three weeks after the book, so the four weekly Book Report
       * milestones (read, notes, draft, polish) land one per week with the
       * reading deadline as week one.
       */
      /**
       * asg::socialStudies::Q2::3 — Red-Tail Angels historical analysis —
       * DROPPED Sept 5, 2026 at the parent's direction, and retired from rows
       * already seeded via RETIRED_ASSIGNMENT_SLOTS in useAppStore.js.
       *
       * It was the SECOND history book report in a year that should carry at
       * most one, and Q2 already holds the family-history Research Paper two
       * weeks later — a Book Report due Nov 20 and a Research Paper due Dec 4,
       * with 42- and 42-day run-ups, so their windows sat on top of each other
       * for a month. The book itself stays: asg::socialStudies::Q1::2 is still
       * the Red-Tail Angels reading, and its note no longer promises a report.
       */
      { slotId: 'asg::socialStudies::Q2::2', type: 'Research Paper', format: 'historical-investigation', dueDate: '2026-12-04', title: 'Family history research paper — one ancestor, three independent sources', note: 'Pick one ancestor. Find three independent sources about them — a census record, a certificate, a newspaper page, or an interview you record with a relative. Say what each source claims, where two of them agree, and what you could not confirm. Include a short family tree showing where this person sits.' }
    ],
    // Q3 now holds Geography, Government & Political Systems, and Economics.
    'Q3 2026-2027': [
      { slotId: 'asg::socialStudies::Q3::2', type: 'Portfolio Entry', format: 'build', dueDate: '2027-02-19', title: 'Map portfolio — physical features of Africa, Southwest Asia, and Southern & Eastern Asia', note: 'Hand-draw three maps: Africa, Southwest Asia, and Southern & Eastern Asia. On each one label at least 8 physical features — rivers, deserts, mountains, seas — plus a scale and a compass. Then write a paragraph per map naming one feature that decides where people live there, and how.' }
    ],
    // Q4 now holds Environment & Culture (SS7G2/SS7G4, plus the rest of the
    // geography strand as those lessons are completed).
    'Q4 2026-2027': [
      { slotId: 'asg::socialStudies::Q4::2', type: 'Portfolio Entry', format: 'investigation', dueDate: '2027-05-07', title: 'Environment and culture — one region, one problem, one fix', note: 'Pick one region from this quarter — Africa, Southwest Asia, or Southern & Eastern Asia. Name one environmental problem from the lessons and draw a map showing where it hits hardest. Then give 3 specific facts about how the people there live with it. Finish with one engineering response that already exists somewhere in the world, roughly what it cost, and whether it would work in your region and why. Photograph the map and put the link on this card.' },
    ],
    'Summer 2027': [
      { slotId: 'asg::socialStudies::Summer::1', type: 'Reading Assignment', dueDate: '2027-07-16', title: 'Free choice from the Black American Excellence Library', note: 'Independent summer reading' }
    ]
  },
  // Aerospace runs all five periods — it has real quarter-tagged lessons
  // in every one (Q1-Q4 ten each, Summer nine) plus a real Quarterly
  // Exam per period, so a per-quarter major assignment has real content
  // to attach to in each.
  aerospace: {
    'Q1 2026-2027': [
      { slotId: 'asg::aerospace::Q1::1', type: 'Reading Assignment', dueDate: '2026-10-16', title: 'Apollo 8: The Mission That Changed Everything — weekly chapter pacing', note: 'Paced alongside the Q1 Aerospace lessons' },
      // ---- RETITLED Aug 20, 2026 ----
      // Called "Bottle rocket" and dated Sept 16, this slot named the week-2
      // project (Aug 14) and carried the date of the week-6 one. The parent:
      // "I don't understand why the rocket project was setup so late. It
      // doesn't take a month to do it." She was reading a title and a date
      // that belonged to two different projects.
      //
      // The date was always the right one: Sept 16 is the Wednesday after the
      // Wind Tunnel Test (Fri Sept 11), the last hands-on Aerospace project of
      // Q1. The title is what was wrong. The bottle rocket already has its
      // write-up — he wrote it in the Writing Journal on Aug 16 and she graded
      // it C, 73%.
      /**
       * THE WIND TUNNEL LEFT Q1. (Moved Sept 5, 2026.)
       *
       * The parent: *"Mission Control has projects due that he hasn't learned
       * about."*
       *
       * The note above this used to say Sept 16 was "the Wednesday after the
       * Wind Tunnel Test (Fri Sept 11), the last hands-on Aerospace project of
       * Q1." That was wrong, and nothing could see it: the write-up is of the
       * `ae7-wind-tunnel` project, which needs lesson
       * `ae7-wind-tunnels-flight-testing` — **number 43 of Aerospace's 49**.
       * Aerospace runs two sessions a week, so at one lesson per session that
       * lesson is not reachable until **2027-01-20**. It was due in week 7.
       *
       * It is a SUMMER project — `ae7-wind-tunnels-flight-testing` declares
       * `quarter: 'Summer 2027'` — and now lives at asg::aerospace::Summer::3.
       *
       * **Q1 Aerospace has no NEW project, and cannot have one.** All three
       * hands-on Aerospace projects exist, and the lessons they need are
       * declared Q2 (Bottle Rocket), Summer (Parachute Drop) and Summer (Wind
       * Tunnel). Nothing in this subject is buildable in Q1. That is a
       * curriculum fact, not a scheduling accident, and it is written here so
       * the next person does not "fix" it by moving a project back into Q1.
       *
       * The one entry below is not a new project. It collects a build he has
       * ALREADY done — see its own note.
       */
      /**
       * THE PARACHUTE DROP HE DID, THAT NOTHING COLLECTED. (Added Sept 5, 2026.)
       *
       * The Writing Journal scheduled the Parachute Drop build in week 4
       * (2026-08-28) and he did it. No assignment anywhere collected the
       * result: no portfolio entry, no grade, no line on the transcript. It
       * was the only one of the three Aerospace builds with nothing waiting
       * for it, and it went unnoticed because the two schedulers — the Writing
       * Journal and this file — have never been compared.
       *
       * Deliberately carries NO `needsLesson`. Its lesson,
       * `ae7-reentry-heat-shields`, is declared Summer 2027, and gating this
       * on Summer would leave a build he finished in August uncollected for
       * eleven months. It asks only what he OBSERVED — which canopy fell
       * slower, and by how much — not the reentry physics he has not met. The
       * theory belongs to the Summer lesson, not to this record.
       *
       * PARENT: this is new content written to collect existing work. Change
       * the date or the wording if it does not match what he actually built.
       */
      { slotId: 'asg::aerospace::Q1::4', type: 'Portfolio Entry', format: 'investigation', dueDate: '2026-10-09', title: 'Parachute drop — what you built and what you measured', note: 'The parachute you dropped in week 4. Photograph it, give the canopy size and string length, and write down the fall times you actually recorded — including the drops that went wrong. Say which version fell slowest and name one thing that could have skewed the timing. Why it works belongs to the Summer reentry lesson; this is the record of what happened.' }
    ],
    'Q2 2026-2027': [
      // *Chasing Space: Young Readers' Edition* (Leland Melvin) was dropped
      // from Q2 on Aug 8, 2026 at the parent's direction. Q2 is seven weeks
      // and carried four books — two of them astronaut memoirs adapted for
      // young readers, running at the same time as each other. The title is
      // still on his shelf as book::aerospace::4 and still in the Black
      // American Excellence Library; only the Q2 due date is gone.
      //
      // *Spaceman* moved Dec 11 -> Dec 18 with the slot removed, so the three
      // remaining Q2 books land exactly two weeks apart: Nov 20 / Dec 4 /
      // Dec 18. See readingStaggerMap in useAppStore.js, which is what
      // actually moves a row already in her database.
      /**
       * THE ROCKET, DONE AGAIN — THIS TIME AFTER THE LESSON. (Sept 5, 2026.)
       *
       * The Aug 20 note in Q1 says the bottle rocket "already has its write-up
       * — Aug 16, graded C, 73%." Both halves are true and together they are
       * the whole problem: `ae7-rocket-design` declares `quarter: 'Q2'`. He
       * built and wrote up a propulsion project in WEEK 2, a full quarter
       * before propulsion is taught, and the write-up asks him to "explain the
       * role of pressure and Newton's Third Law." He scored a C.
       *
       * That is also why the Q1 slot looked wrong in August. The parent said
       * the rocket was "setup so late" for Sept 16 — it only read as late
       * because the project had already happened early.
       *
       * Not a repeat of work he has done: the project's own `iterationPrompt`,
       * one deliberate change to the rocket he already built, due in the
       * quarter that teaches the physics. The parent regrades the August entry
       * herself once this is in.
       */
      { slotId: 'asg::aerospace::Q2::2', type: 'Portfolio Entry', format: 'investigation', dueDate: '2026-12-04', needsLesson: 'ae7-rocket-design', title: 'Bottle rocket, second launch — change one thing and measure it', note: 'Launch the rocket you already built again, changing exactly one thing: the water amount, the fin design, or the air pressure. Record how high or far it went on every launch, including the ones that went badly. Then explain what changed using thrust and Newton\'s Third Law from the Rocket Design lesson, and name one thing that could have skewed the result.' }
    ],
    'Q3 2026-2027': [
      { slotId: 'asg::aerospace::Q3::2', type: 'Reading Assignment', dueDate: '2027-03-12', title: 'Chasing Space: Young Readers\' Edition — Leland Melvin — weekly pacing', note: 'Weekly chapter pacing. Read it for itself — what used to be an engineering analysis of it is now the Q4 flight test.' }
    ],
    'Q4 2026-2027': [
      /**
       * A REPORT THE NOTE PROMISED AND NOTHING SCHEDULED. (Added Aug 10, 2026.)
       *
       * The reading assignment for this book carried a note describing a
       * report — but its TYPE was Reading Assignment, so the app never asked
       * for the report, never scaffolded it, and never graded it. Three books
       * were in that state. The parent found the same fault on A Long Walk to
       * Water: "Is he supposed to be doing a book report to this book. It
       * doesn't show, it just states that it is due."
       *
       * Dated three weeks after the book, so the four weekly Book Report
       * milestones (read, notes, draft, polish) land one per week with the
       * reading deadline as week one.
       */
      /**
       * WAS A BOOK REPORT ON *HIGHER, STEEPER, FASTER*. (Replaced Sept 5, 2026.)
       *
       * Aerospace should carry no book reports at all — it is assessed by what
       * gets built and measured. The book stays as Q3 reading; what it used to
       * end in is now a flight test whose DATA feeds the Engineering Showcase
       * already scheduled three weeks later (asg::aerospace::Q4::2), so Q4
       * gains a real measurement instead of a second write-up.
       *
       * PARENT: this title and note are new content written to replace the
       * report — change either if you want a different investigation.
       */
      { slotId: 'asg::aerospace::Q4::3', type: 'Portfolio Entry', dueDate: '2027-04-23', format: 'investigation', title: 'Flight test — glide ratio across three wing shapes', note: 'Three wing shapes on the same fuselage, five launches each, distance and height recorded every time. Keep the runs that went badly. The data goes into the Engineering Showcase in May.' },
      { slotId: 'asg::aerospace::Q4::2', type: 'Presentation', dueDate: '2027-05-19', format: 'engineering-showcase', title: 'Engineering showcase — a year of aerospace builds', note: 'Choose 3 of your builds from this year — bottle rocket, parachute drop, wing test, glider. For each one: what you set out to do, the numbers you measured, and what you changed after the first attempt. Finish with the build you would redo and how. 10 minutes, the objects or their photos on the table, practised out loud twice.' }
    ],
    'Summer 2027': [
      // Moved out of Q1 on Sept 5, 2026, and then out of Q3 the same day, when
      // the lesson's DECLARED quarter was read instead of estimated from the
      // timetable: `ae7-wind-tunnels-flight-testing` says
      // `quarter: 'Summer 2027'`. Estimating a fact the data states outright
      // is how it landed in Q3; this is the stated value.
      { slotId: 'asg::aerospace::Summer::3', type: 'Portfolio Entry', format: 'investigation', dueDate: '2027-07-23', needsLesson: 'ae7-wind-tunnels-flight-testing', title: 'Wind tunnel test — design, results, and what the airflow showed', note: 'Run the wind tunnel you built. Test at least 3 shapes, 3 runs each, at the same fan speed. Record what the airflow does — smoke, thread, tufts — and every number you can measure. Photograph each shape in the tunnel. Finish with which shape moved air most smoothly and how you would rebuild the tunnel to make the test fairer.' },
      { slotId: 'asg::aerospace::Summer::2', type: 'Portfolio Entry', format: 'build', dueDate: '2027-06-30', title: 'Summer build — glider or wind tunnel, documented end to end', note: 'Pick one: a glider you can launch the same way ten times, or a small wind tunnel. Build it, then test it — ten launches with the distance measured, or at least 3 shapes compared in the tunnel. Write down every number, including the runs that went wrong. Photograph the build. Finish with what you changed after the first tests and what that did to the numbers.' }
    ]
  },
  // Science runs all five periods because Khan Academy MS Biology is
  // really scheduled across Q1-Q4 + Summer in this app (see the Khan
  // Academy seed batches in useAppStore.js), even though Mission
  // Control's own Science lessons are archived.
  science: {
    'Q1 2026-2027': [
      { slotId: 'asg::science::Q1::1', type: 'Portfolio Entry', format: 'build', dueDate: '2026-09-25', title: 'Cell model — build it, label it, explain what each part does', note: 'Build a 3D model of an animal or a plant cell — clay, recycled parts, whatever you have. Label at least 8 organelles and write one sentence for each saying what it does for the cell. Say which material you used for which part and why that material fits the real thing\'s job. Photograph the finished model and put the link on this card.' }
    ],
    'Q2 2026-2027': [
      { slotId: 'asg::science::Q2::1', type: 'Portfolio Entry', format: 'investigation', dueDate: '2026-12-02', title: 'Body systems — trace one path from breath to working muscle', note: 'Follow one oxygen molecule from the air you breathe to a muscle cell doing work. Name every structure it passes through, in order — at least 8 — and what happens at each one. Draw the path as a labelled diagram. Finish with what changes when you run, and why your body does that.' }
    ],
    'Q3 2026-2027': [
      { slotId: 'asg::science::Q3::1', type: 'Reading Assignment', dueDate: '2027-02-26', title: 'Genetics: Breaking the Code of Your DNA — weekly chapter pacing', note: 'Weekly chapter pacing. Read it for itself — what used to be a scientific review of it is now the genetics investigation below, three weeks after you finish.' },
      /**
       * A REPORT THE NOTE PROMISED AND NOTHING SCHEDULED. (Added Aug 10, 2026.)
       *
       * The reading assignment for this book carried a note describing a
       * report — but its TYPE was Reading Assignment, so the app never asked
       * for the report, never scaffolded it, and never graded it. Three books
       * were in that state. The parent found the same fault on A Long Walk to
       * Water: "Is he supposed to be doing a book report to this book. It
       * doesn't show, it just states that it is due."
       *
       * Dated three weeks after the book, so the four weekly Book Report
       * milestones (read, notes, draft, polish) land one per week with the
       * reading deadline as week one.
       */
      /**
       * WAS A BOOK REPORT ON THE GENETICS BOOK. (Replaced Sept 5, 2026.)
       *
       * Science is assessed by lab work, not by reports on books. The book
       * stays as Q3 reading (asg::science::Q3::1); this is now the lab it was
       * always the reading for, and it needs no equipment.
       *
       * PARENT: this title and note are new content written to replace the
       * report — change either if you want a different investigation.
       */
      { slotId: 'asg::science::Q3::2', type: 'Portfolio Entry', dueDate: '2027-03-26', format: 'investigation', title: 'Genetics investigation — trace one inherited trait through three generations', note: 'Pick one simple trait — attached earlobes, tongue rolling, widow\'s peak — and chart who has it across three generations of the family. Then predict the next generation with a Punnett square and say what could skew the result. The genetics book is the reading behind it; this is the lab.' }
    ],
    'Q4 2026-2027': [
      { slotId: 'asg::science::Q4::1', type: 'Portfolio Entry', format: 'investigation', dueDate: '2027-04-28', title: 'Ecosystem study — one Georgia habitat, observed across four weeks', note: 'Pick one spot outside — the garden, a creek, a patch of woods. Visit it once a week for four weeks, same day and time. Each visit write the date, the weather, the temperature, and what is living there with counts, and photograph the same view. At the end, write what changed across the four weeks and give one reason you think it changed.' }
    ],
    'Summer 2027': [
      { slotId: 'asg::science::Summer::1', type: 'Presentation', dueDate: '2027-07-23', format: 'science-fair-display', title: 'Science fair display — the summer experiment', note: 'Turn one summer experiment into a science-fair board: the question, what you expected, what you did step by step so someone else could repeat it, your data in a table and a chart, and what you found. At least 3 trials. Photograph the setup. Then present it out loud in 5 minutes without reading the board.' }
    ]
  },
  // Technology is deliberately Q1-Q2 ONLY. It is semester-paced — 32
  // real quarter-tagged lessons across Q1 and Q2 and nothing beyond
  // them — so seeding Q3/Q4/Summer slots here would invent scheduled
  // work against curriculum that does not exist. If Technology content
  // is extended later, add those quarters here then (new slotIds seed
  // automatically without disturbing existing data).
  technology: {
    'Q1 2026-2027': [
      // Moved from 2026-09-11 on Sept 5, 2026. The Tinkercad Nameplate needs
      // lesson `tech7-cad` — number 20 of Technology's 40 — and Technology
      // runs two sessions a week, so that lesson is not reachable until
      // 2026-10-08. It was due in week 6, which would have needed four
      // lessons a week against two scheduled sessions.
      { slotId: 'asg::technology::Q1::1', type: 'Portfolio Entry', format: 'build', dueDate: '2026-10-16', needsLesson: 'tech7-cad', title: 'Tinkercad Mission Nameplate — designed, dimensioned, documented', note: 'Build the nameplate in Tinkercad: type exact dimensions instead of dragging them, and use one shape as a hole. Screenshot it. Then change the base length by 10 mm, screenshot again, and write down what else moved when it did.' }
    ],
    'Q2 2026-2027': [
      // Needs lesson `tech7-cad-2`, number 30 of 40, reachable 2026-11-12.
      // Dec 2 already clears it — checked, not assumed.
      { slotId: 'asg::technology::Q2::1', type: 'Portfolio Entry', format: 'investigation', dueDate: '2026-12-02', needsLesson: 'tech7-cad-2', title: 'The Change-One-Number Test — parametric design write-up', note: 'Take one of your CAD designs and pick a single number in it — a length, a hole size, a wall thickness. Change it 3 times, screenshot the result each time, and write down what else moved when it did. Finish by naming the one number you would make the master measurement if you rebuilt the design, and why.' },
      { slotId: 'asg::technology::Q2::2', type: 'Presentation', dueDate: '2026-12-11', format: 'demonstration', title: 'Demo your CAD build — walk through one design decision', note: 'Demo one program or CAD build you made this quarter, live, in 5 minutes. Show it working, then walk through one decision you made and why you chose it over the other option. Finish with the bug or problem that cost you the most time and how you found it. Practise out loud twice first.' }
    ]
  }
};

/**
 * The assignment types the seeds use. Also the picker list the parent
 * chooses from when adding her own custom assignment, so a custom
 * assignment has the same shape as a seeded one rather than a free-text
 * category that can't be grouped or counted.
 */
export const ACADEMIC_ASSIGNMENT_TYPES = [
  'Reading Assignment',
  'Book Report',
  'Research Paper',
  'Presentation',
  'Portfolio Entry',
  'Writing Portfolio Entry'
];

/** Book slot types — matches what the seeds above use. */
export const ACADEMIC_BOOK_TYPES = ['Required', 'Recommended', 'Optional', 'Reference'];

/**
 * Every subject with Academic Success Center seed data, in display
 * order — active Mission Control subjects first (Aerospace is the
 * signature course), then the Khan-Academy-taught/archived ones. Any
 * subject key present in either seed object above but missing here is
 * still handled by the UI (appended at the end), so adding a subject
 * to the seeds without touching this list can't make it disappear.
 */
/**
 * Canonical ordering, enforced rather than hand-maintained.
 *
 * Added August 6, 2026 after the parent caught it directly: *"Can we
 * merge them in the order they should go not just adding it randomly."*
 * She was right, and the problem was bigger than the merge that prompted
 * it — an audit found FIVE subjects already out of order, all from
 * entries appended to the end of a list instead of placed in it. The
 * Black Excellence books were the clearest case: Required reads, sitting
 * below the Recommended and Optional ones, purely because they were
 * added later.
 *
 * Sorting here rather than fixing the five by hand is the difference
 * between fixing an instance and fixing the cause. Whoever adds the next
 * book can append it to whichever array is convenient and it still comes
 * out in the right place.
 *
 * The sort is STABLE, so ordering deliberately chosen WITHIN a type —
 * which Required novel comes first, which reading assignment leads the
 * quarter — is preserved exactly as written.
 */
function sortByCanonicalType(list, typeOrder) {
  return [...list].sort((a, b) => {
    const ai = typeOrder.indexOf(a.type);
    const bi = typeOrder.indexOf(b.type);
    // An unrecognized type sorts last rather than to the front, so a
    // typo in a new entry is visible instead of silently promoted.
    return (ai === -1 ? typeOrder.length : ai) - (bi === -1 ? typeOrder.length : bi);
  });
}

for (const subject of Object.keys(subjectBookPlaceholders)) {
  subjectBookPlaceholders[subject] = sortByCanonicalType(
    subjectBookPlaceholders[subject],
    ACADEMIC_BOOK_TYPES
  );
}

for (const subject of Object.keys(quarterlyAcademicPlaceholders)) {
  for (const quarter of Object.keys(quarterlyAcademicPlaceholders[subject])) {
    quarterlyAcademicPlaceholders[subject][quarter] = sortByCanonicalType(
      quarterlyAcademicPlaceholders[subject][quarter],
      ACADEMIC_ASSIGNMENT_TYPES
    );
  }
}

export const ACADEMIC_SUBJECT_ORDER = [
  'aerospace',
  'technology',
  'socialStudies',
  'science',
  'pe',
  'reading',
  'math'
];

/**
 * ASSIGNMENT TYPES THAT GET A CARD OF THEIR OWN.
 *
 * Oct 5, 2026. The parent: the Q1 writing portfolio was sitting inside the
 * English Language Arts card among the reading work, and should have its own.
 * Maps an assignment TYPE to the heading of the card it is shown on. It only
 * changes where the row is DRAWN — the row keeps its subject, so its grade
 * still counts toward English Language Arts on the report card and transcript.
 */
export const ASSIGNMENT_CARD_SPLITS = {
  'Writing Portfolio Entry': 'Writing Portfolio'
};

export { READING_QUARTERS as ACADEMIC_SUCCESS_CENTER_QUARTER_ORDER };
