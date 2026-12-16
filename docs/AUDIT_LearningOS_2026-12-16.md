# LearningOS audit: can it build a curriculum for an adult professional?

**Date:** 2026-12-16 · **Type:** read-only audit. No code, data or progress records were changed. This report is the only file written.
**Commit audited:** `6b61b71` ("Catch-Up card on Today every day, weekends included"), branch `master`, clean working tree.

---

## 0 · Where the project is, and how I confirmed it

**Path:** `C:\Users\pknot\Downloads\learningos`

This was the session's working directory, so no wider search was needed. I confirmed it is the right project in four ways:

- the git remote is `https://github.com/philissa-sketch/learningos.git`
- `README.md` opens with "# LearningOS — A homeschool platform built around what a child wants to become"
- `package.json` has `"name": "learningos"`
- `src/academies/` holds the two live Academies: `lamar/` (Mission Control) and `petal-pestle-academy/` (Petal & Pestle), plus `_template/`

Nothing was run. The build gate (`scripts/run-checks.mjs`) writes `.gate-state.json` when it runs, so running it would have broken the "no new files" rule. Everything below comes from reading the source.

---

## 1 · Is the learner a first-class object, or is one age built in?

**The most important finding.** There are two separate assessment systems in this repo, and they are not built the same way.

### 1a. The platform engine: the numbers are hard-coded constants

Any Academy that uses the platform's own school screens (Lamar's school today, and any new Academy that does not bring its own screens) runs through `src/engine/LessonEngine.jsx`. Its assessment numbers are literals in shared platform files:

| Rule | Where | Value |
|---|---|---|
| Lesson mastery | `src/engine/lessonScoring.js:7`: `export const MASTERY_THRESHOLD = 0.9` | **90%**, not 80% |
| Practice gate per beat | `src/engine/LessonEngine.jsx:238`: `const PRACTICE_MASTERY_THRESHOLD = 0.8` (a local constant inside the component) | 80% |
| Practice cap | `LessonEngine.jsx:239`: `activePracticeTarget * 2` | 2× |
| Practice questions per beat | `LessonEngine.jsx:119`: `activeBeat?.practiceCount \|\| 4`. Legacy fallback `\|\| 20` at `:107` | 4, unless a lesson sets it. Lamar's lessons set 4 (197 beats) or 3 (64 beats) |
| Exit check | `LessonEngine.jsx:~400`: `.filter(r => !r.correct).slice(0, 2)` | up to 2 missed questions, re-asked, unscored |
| Mastery bonus | `lessonScoring.js` `MASTERY_BONUS_XP = 20` | XP |
| Spaced review | `src/engine/dailyPractice.js`: 1 → 3 → 7 days, then doubling, `REVIEW_MAX_INTERVAL_DAYS = 60` | fixed |
| Daily practice set | `generateDailyPracticeSet(…, count = 8, …)` | 8 |
| 5-day study cycle | `src/lib/studyCycle.js`: Day 1 Study Guide, Day 2 Term Blitz, Day 3 weak-spot drill, Day 4 Term Blitz, Day 5 exam, each gated by a calendar day | fixed five days, tied to a **quarterly exam** |
| Lesson phases | `LessonEngine.jsx:21–70`: passage → beat-teach (with optional `hook`) → guided-notes → beat-practice → apply-it → reflect → test → debrief → exit check | fixed order. Phases are skipped only when their data is missing |

None of these values is read from a learner profile, the Academy record or a content slot. To change any of them you have to edit a shared platform file, and that change reaches every Academy that uses the engine.

### 1b. The learner profile does not drive anything

`src/lib/learnerProfile.js` exists and says the profile "is the ENGINE'S INPUT" (header comment). In the code, the only readers are the Parent Dashboard section that shows it and `src/lib/analyticsAnswers.js`, which reads the `learning` section. **Nothing reads the profile to set a threshold, a count, a pace or a lesson shape.**

The profile's own questions also assume a child. `about.stage` offers `'Elementary', 'Middle school', 'High school', 'Between stages'` (`learnerProfile.js:~97`), and the other questions are phrased as a parent describing "them".

### 1c. Petal & Pestle: the numbers are named settings, but they are code written for one child

`src/academies/petal-pestle-academy/config/assessment.js` (1,444 lines) is the other system. Every number there is a named, documented export: `LESSON_TEST = { practice: 6, scored: 4 }`, `PRACTICE_GATE.maxMisses = 1`, `EXIT_TICKET.maxQuestions = 2`, `WEEKLY_TEST.total = 8`, `QUARTER_TEST.total = 24`, `BANDS` at 0.9 and 0.7, `RETAKE.minDaysBetween = 2`, `REVIEW_INTERVALS = [1, 3, 7, 16, 35, 70]`, `WARM_UP.questions = 3`.

That is configuration in the sense that the numbers are kept apart from the logic. But the file lives in her Academy folder, its comments explain each number by her age and reading level, and only her own screens read it (`views.js` → `screens/HerSchool`). It is not a platform feature a new Academy can fill in.

### 1d. The framework described in the brief is one instance, and it does not match the code exactly

| Brief says | Code says |
|---|---|
| 80% mastery gate | Platform: **90%** for lesson mastery. 80% is the **per-beat practice** gate |
| 5–10 practice questions before a 10-question test | Platform: 3–4 practice questions per beat. Test length is whatever each lesson's `questions` array holds. Petal: 6 practice + 4 scored |
| 1–2 exit-ticket questions | Matches both systems (`slice(0, 2)`, `EXIT_TICKET.maxQuestions = 2`) |
| Quarterly cumulative exams weighted 10–15% | **I could not find a 10–15% weight.** Both gradebooks weight a quarter exam by the count of that quarter's lessons or weekly tests sat ("an exam weighs what the quarter weighs": `src/lib/missionGrades.js:40`, `petal-pestle-academy/lib/gradebook.js:182`). That is closer to half the subject grade than to 10–15% |
| 5-day spaced-retrieval study cycle | Matches `src/lib/studyCycle.js` (platform, Lamar's engine) |
| 4-part lesson template (hook / core / guided practice / solo) | The engine has hook → teach → guided notes → practice → apply-it → reflect → test. The four parts are there in spirit, with more phases than four |

**Verdict on Q1:** In the platform engine, one learner's design is **hard-coded**. The thresholds, counts, cycle and phase order are constants in shared files, and the learner profile cannot change them. The only "configured" version (Petal's `assessment.js`) is configured per Academy **in code**, inside that Academy's own folder. It is not driven by a learner profile.

---

## 2 · What do the content generators actually consume?

**Shape of a generator** (Lamar's practice slot, `src/academies/lamar/data/practice/problemTemplates.js`, 14,110 lines):

```js
{ id: 'gen-first-powered-flight', subject: 'aerospace', tier: 1,
  topic: '…', build: makeNoRepeatFactBankGenerator(bank) }
```

**Shape of a fact bank:** a plain array of objects:

```js
{ prompt, correct, explanation,
  distractors: [{ text, feedback }, …] }   // each wrong answer carries its own explanation
```

**The machinery is generic and lives in the platform.** `src/engine/problemTemplates.js` exports `buildFactBankQuestion`, `makeNoRepeatFactBankGenerator` and `shuffleWithinTemplate`. It reads templates from the Academy's `practice` slot (`optionalContent(academyContent(), 'practice').templates`).

**How lessons use them:** each lesson beat carries `practiceGeneratorId` and `practiceCount` (for example `src/academies/lamar/data/lessons/aerospace7.js`, beat "The First Powered Flight"). The engine looks the generator up by id. The weak-spot drill, daily practice and spaced review all work from generator ids.

**Counts:** the file header says 256 generators. By subject: aerospace 99, technology 73, math 34, social studies 30, reading 11, robotics 8, science 1. 210 of them are fact-bank generators. **I could not match the "~52 generators for one subject" figure.** No subject has 52.

**Is a new subject data or code?** **Data, written as JavaScript files.** A fact bank needs no new logic, only arrays in the shape above. They do have to be committed as `.js` modules in an Academy folder, because the platform loads Academies with `import.meta.glob('../academies/*/content.js')` at **build** time (`src/content/academyContent.js`). There is no upload or runtime authoring path. A new subject means a commit and a Netlify rebuild.

**Exactly where a new subject's data goes** (if her Academy used the platform engine):

| What | File (pattern) | Slot |
|---|---|---|
| Subject list, labels, strands | `src/academies/<her-pack>/content.js` → `subjects` (`SUBJECT_LABELS`, `STRANDS`, …, see `src/content/slots/subjects.js`) | `subjects` (required) |
| Lessons (beats, glossary, questions) | `src/academies/<her-pack>/data/lessons/*.js` → exported through `lessons.allLessons` | `lessons` (required) |
| Fact banks / generators | `src/academies/<her-pack>/data/practice/*.js` → `practice.templates` | `practice` |
| Days and terms | `content.js` → `timetable`, `schoolYear` | `timetable` (required), `schoolYear` |
| Guide voice, theme | `content.js` → `guide`, `theme` | required. The template supplies defaults |

The front door creates the Academy record at runtime and points it at a pack folder (`contentPackFor`, `AcademyShell.jsx:59`). The folder itself has to exist in the build.

---

## 3 · Can a curriculum follow an author-defined sequence (bid → award → mobilize → invoice → get paid → close out → file)?

**Not as a first-class idea.** Sequence lives along these axes:

- **Subject.** The Lesson Roster groups by `lesson.subject` (`src/components/Lesson/LessonRoster.jsx:95–99`). The subjects slot is required.
- **Calendar period.** Lessons carry `quarter: 'Q1 2026-2027'` and `sequenceInQuarter`. The `schoolYear` slot defines periods as **calendar months** (`PERIODS: [{ id, label, months: [m, …] }]`, `src/content/slots/schoolYear.js`). The roster locks lessons by period ("Opens in Q2", "complete every Q1 lesson first", `LessonRoster.jsx:213–260`). Quarterly exams are spliced into each subject's lesson array after a named lesson id (`src/academies/lamar/data/lessons/index.js`).
- **Array order within a subject.** "Today's mission" serves the next lesson not yet mastered, in array order.

A contractor's-year sequence is a **process order across subjects**, not a calendar. The closest workarounds are:

- One subject per stage. This loses the five real subjects.
- One umbrella subject with stages as `STRANDS`. Strands exist, but they hang off one subject and drive reporting, not ordering.
- Leaving `schoolYear` empty, which "gates nothing", and relying on array order inside one subject.

Each of these bends the structure. None of them carries "this bonding lesson belongs to the Award stage, beside this tax lesson".

**Verdict on Q3:** The structure assumes subjects and calendar periods. A stage-based sequence can only be imitated.

---

## 4 · Can a curriculum attach to a live, ongoing real-world case?

**No. Nothing like this exists.** I searched for case, client and live-case concepts across `src/`. There is no entity for an outside situation that changes over time and that lessons point back to. The nearest things are:

- the `projects` slot (`src/content/slots/projects.js`): static pools of hands-on project definitions
- mission evaluations and the portfolio / `evidenceLinks`: records of work the learner did, not a living subject the lessons refer to

A lesson has no field that points to an external record, and no table holds one.

---

## 5 · Is assessment pluggable?

**Partly, with a real gap.**

- **Question types are a closed if/else in two shared files.** `src/engine/lessonScoring.js` knows `choice`, `numeric`/text and `shortAnswer`. `src/components/Lesson/QuestionCard.jsx:27–87` renders the same set. The engine's own header says "add new question `type`s … here", meaning in the shared engine. There is no registry. Adding a type means editing files Lamar's school runs on.
- **A written-answer path exists.** `shortAnswer` is recorded, flagged `awaitingParentGrade`, and left out of the score until a grown-up grades it (`lessonScoring.js`, `isAutoGradable`). That is the nearest fit for "a contractor describes his problem; say what he needs". But it assumes a **second person** grades it, and I found no model-answer or self-check field on short-answer questions.
- **"Here is a real document: what are you looking at?"** has no support. Questions are text. Pictures are limited to built-in SVG diagrams selected by `diagramId` from `src/components/Lesson/diagrams/`, which live in platform code. There is no image, PDF or attachment on a question.
- **Petal & Pestle shows the other route.** That Academy brings its own screens through the `views` slot (`petal-pestle-academy/views.js` → `HerSchool`, `GrownUpCorner`) and its own assessment engine (`lib/assessmentEngine.js`, `lib/testGate.js`). An Academy **can** add its own assessment types **inside its own folder** without touching anyone else's. It costs building those screens.

---

## 6 · Is there a reference layer that is not a lesson?

**No.** The glossary is lesson data:

- Terms live in each lesson as `novaIntro.glossary: { term: "definition string" }`.
- `src/lib/glossary.js` `getQuarterGlossaryTerms(subject, quarter)` gathers them for **one subject and one quarter**, for the Study Guide and Review Game.
- Each entry is a single string. There is nowhere to record "where it appears in the accounting software" or "why it matters to the contractor's money" as separate fields.
- Search (`src/lib/lessonSearch.js`) looks only at lesson **title, theme, quarter and subject**. Glossary terms are not searched.

A searchable, standalone glossary would have to be faked as lessons, or built as her Academy's own screen and data file, the way Petal & Pestle built its own screens.

---

## 7 · Scheduling across dormancy

What the code does when she is away for weeks and comes back at about 2 hours a week:

| Mechanism | Behaviour after weeks away | Evidence |
|---|---|---|
| Progress / mastery | **Kept.** The mastered flag is sticky. Nothing expires | `recordLessonResult` (store), "mastered FLAG sticky" note in `lessonScoring.js` |
| Platform spaced review | **Nothing expires or resets.** Every item comes due. The daily set is **capped at 8**, puts due items first in pool order (not most overdue first) and fills the rest with random items. The backlog does not grow on screen, but it clears at only 8 items a session | `src/engine/dailyPractice.js` |
| Petal-style review queue | Due items sorted **most overdue first**. "An item that comes due while she is on holiday simply waits." The warm-up is 3 questions a day | `petal-pestle-academy/lib/reviewQueue.js:110`, `config/assessment.js` |
| 5-day study cycle | No expiry, but it is built around a quarterly exam and a calendar day between steps | `src/lib/studyCycle.js` |
| Streak | **Resets to 1** after any missed school day. With no `WEEK_PATTERN`, `dayPattern` gives no weekend, so `isSchoolDay` is true **every day** and every day off breaks the streak. The high-water mark is kept | `store/useAppStore.js:~811`, `src/content/slots/timetable.js:116–158` |
| Period gating | Calendar-driven: lessons "open in Q2". After months away, every past period is open at once. "Behind" is measured against the calendar | `LessonRoster.jsx:213–260` |
| Pacing panel | Measured against weeks left in the year. Sustained rate includes the gaps on purpose, so a dormant stretch shows as a slow rate | `src/lib/coursePacing.js` |
| Catch-Up | The current Catch-Up work (last five commits) is in **Petal & Pestle's** folder (`lib/catchUp.js`) and lists lessons the timetable set **this week** | `git show --stat` of `6dae8dc`, `6b61b71` |

**Verdict on Q7:** Nothing is lost or deleted, and her place is kept. But the platform's scheduling is calendar-based: weekdays, quarters, streaks and "behind". A four-month thin stretch will read as falling behind and repeated broken streaks. The platform review queue is drained 8 items a session, not most-overdue first.

---

## 8 · Blast radius: what a new adult Academy would touch that the children depend on

### What is already isolated

- **Records.** One IndexedDB database per Academy, named `LearningOSDB_<id>` (`src/academies/registry.js` `dbNameFor`). Records cannot cross between learners.
- **Content.** Each Academy's folder is its own code-split chunk, so her content would not be downloaded by the children.
- **Petal & Pestle** keeps its own Dexie database (`petal-pestle-academy/db/db.js`, `new Dexie(ownDbName(academyId))`) and its own screens.

### Shared surfaces, and what could break

| Shared surface | Used by | What could break |
|---|---|---|
| `src/engine/LessonEngine.jsx`, `lessonScoring.js`, `dailyPractice.js`, `src/lib/studyCycle.js` | Lamar (directly) | Any change to make thresholds, counts or phases configurable, or to add a question type, changes the code his lessons run on. A wrong default changes his mastery, XP and grades. |
| `src/components/Lesson/QuestionCard.jsx` | Lamar | Same, for any new question type. |
| `src/db/db.js` schema (now v37) | Every Academy that uses the platform school (Lamar) | A new table (glossary, live case) is a version bump on **his** database the next time it opens. It must also be added to `EXPORT_TABLE_POLICY`, or `verify-export-completeness` goes red. Two-computer sync carries the table list. |
| `src/lib/learnerProfile.js` | Profile screen, analytics | Adding an "Adult" stage or new questions changes the screen both families see. Low risk if it only adds. |
| `src/content/academyContent.js` (slot contract, `REQUIRED_SLOTS`, `mergeContent`) | Every Academy | Adding a slot changes the contract every Academy is checked against. |
| `src/academies/_template/` | Every Academy without its own guide or nav | Edits change what fills the gaps for both children. |
| `src/content/slots/timetable.js`, `schoolYear.js` | Both | Changing "no pattern = every day is a school day" or period rules moves streaks, attendance and locks on saved rows (labels are stored strings). |
| Household database (`src/db/householdDb.js`): Academy registry, parent passcode, last-used Academy | The whole family | Creating her Academy adds a registry row. That is normal use. Any change to the registry *code* reaches the front door everyone signs in through. |
| Build gate: `scripts/run-checks.mjs` + `build-gate.json`, `prebuild` | Every deploy | `verify-content-pack`, `verify-first-screen`, `verify-import-graph`, `verify-nav-declared` and `verify-khan-unit-completion` scan **every** Academy folder. A broken new folder, or one syntax error in it, fails the build. Netlify then keeps the last good site, so the children's site stays up, but **no fix for the children can deploy until her folder is green again.** |
| `scripts/verify-no-learner.mjs` + `generic-debt.json` ratchet | Platform zone | Anything about her subjects put in `src/engine`, `src/lib` or `src/components` would fail the guard or grow the debt list, which must never grow. Her content must stay in her folder. |
| Front door / sign-in (`FrontDoorGate.jsx`, `src/lib/frontDoor.js`) | Everyone | Not touched if she is just another Academy. |
| Netlify site address | Everyone | Must not change. Browser records are tied to the address (`README.md` "Deploying"). |

---

## 9 · Verdict

### (a) Can the platform build this curriculum as it stands today? **No.**

The evidence, in order of weight:

1. **The assessment design is hard-coded for a child.** The thresholds, practice counts, 5-day cycle and phase order are constants in shared engine files (§1a), and the learner profile changes none of them (§1b). The profile's only "stage" choices are school stages.
2. **Her real assessments cannot be expressed.** There are no document or image questions, and the only open-ended type assumes a second person grades it (§5).
3. **No reference layer.** The glossary is one-string-per-term inside lessons, grouped by subject and quarter, and not searchable (§6).
4. **No live-case object** of any kind (§4).
5. **The sequence is subject × calendar quarter**, and dormancy is judged against a school calendar (§3, §7).

What *does* work today without code: writing her subjects, lessons, glossary terms and multiple-choice fact banks as data in a new Academy folder (§2). That would give her a vocabulary drill inside a child's school: Morning Meeting, PE & Nutrition, Typing, Khan sequences, Georgia-style attendance and streaks. It would not be the curriculum she described.

### (b) The smallest change that would make it possible

**Follow the route Petal & Pestle already proved: a self-contained Academy folder with its own screens, and no change to shared files.**

The `views` slot lets an Academy ship its own screens beside the platform's (`src/content/slots/views.js`, `petal-pestle-academy/views.js`). Petal & Pestle runs its whole school that way, with its own settings file, assessment engine and database. Her Academy would need, all inside `src/academies/<her-pack>/`:

1. **`content.js`** filling the five required slots (`subjects`, `lessons`, `timetable`, `guide`, `theme`) plus `nav` and `views`. Her nav would leave out the platform tabs she doesn't use (Morning, PE, Typing, Khan).
2. **Her own settings file** (in the style of Petal's `config/assessment.js`): her mastery bar, session length, review intervals, and "no calendar, no streak". These become hers without touching Lamar's 90%.
3. **A small set of her own screens:**
   - a stage-ordered lesson list (the contractor's-year spine as a field on her lessons)
   - a searchable glossary built from its own data file, with fields for meaning, where it appears in the software, and why it matters
   - a case notebook for the live client
   - two assessment types: "identify this document" (with an image) and "what does he need" (a written answer checked against a model answer she can see)
   - a review queue that serves most-overdue first, as Petal's `reviewQueue.js` already does
4. **Her own small Dexie database for records**, as Petal did, so no change to `src/db/db.js`.
5. **It reuses** the platform's fact-bank builders (`buildFactBankQuestion`, `makeNoRepeatFactBankGenerator`) by importing them, which is how Lamar's folder already uses them. Nothing in the platform changes.

**Rough effort:** about **1½ to 3 weeks of focused build sessions** for that minimal shell, before any course content. This is a judgment from the size of comparable pieces in this repo (Petal's review queue, test gate and screens), not a measurement. The platform spec itself (§8, "How long a new Academy's career track takes") notes that the *system* is what took months for the second Academy. This shell is much smaller than Petal's because it drops the rewards, garden, report card and compliance pieces. **On her calendar, the build would use most or all of the three December weeks**, leaving content authoring for January to April. That is a planning decision for her, not something the code settles.

**The other route, and why it is not the smallest:** making the platform engine configurable (move the constants into a slot, add question types to `QuestionCard`/`lessonScoring`, add an "Adult" profile stage, add glossary and case tables to `db.js`). The code changes are comparable in size, but every one lands in files Lamar's school runs on.

### (c) What the change would risk for the children's schoolwork

**With the self-contained route (recommended):**

- **Records:** none at risk. Her Academy gets its own database. Lamar's and Azianna's databases are never opened by her code.
- **Content and screens:** none at risk. No shared engine, component, slot, template or schema file changes.
- **The real risk is deploys.** Her folder enters the build. Several checks scan every Academy folder, and a Vite syntax error anywhere fails the whole build (§8, build gate). While her folder is broken, **no fix for either child can ship.** The site itself stays up on the last good version. Keep her folder green before every push, and do not add her to `gatedAcademies` until her own checks exist and pass.
- **Front door:** creating her Academy adds one row to the household registry. That is the normal path both children's Academies already use.

**With the shared-engine route:** every item in the §8 table applies. The worst case is a changed default in `lessonScoring.js` or `LessonEngine.jsx` quietly moving Lamar's mastery, XP or grades, or a `db.js` version bump that fails to upgrade his live database.

---

## 10 · What I could not establish, and what it would take

| Item | Why not | What would settle it |
|---|---|---|
| "~52 generators for one subject" | No subject has 52 (§2 counts) | Ask where the figure came from. It may be an older count or another file |
| "Quarterly exams weighted 10–15%" | Not found. Both gradebooks weight exams by lessons sat in the quarter | Ask whether this is a plan not yet built, or check `PROJECT_PLAN.md`, which the code cites but which is **not in `docs/`** |
| Lamar's typical **test length** per lesson | Each lesson's `questions` array is authored separately. I counted practice per beat, not test sizes | A one-off count script over `data/lessons/*.js` (read-only) |
| Whether the platform school screens render cleanly for an Academy that leaves most optional slots blank | The code promises "blank renders as absent", but nothing was run | Run `npm run dev` with a scratch pack in a throwaway branch, or run `scripts/verify-first-screen.mjs` (note: running checks writes `.gate-state.json`) |
| Whether the live site carries the same Academies and pack pointers as the repo | The registry is in each browser's household database, not in git | Look in the Parent Dashboard on each computer |
| Exact runtime behaviour after months of dormancy (for example how many due items a returning learner actually sees) | Read from code only, not observed | Fake the clock forward in a scratch Academy and open daily practice |
| Whether every check script that scans all folders would accept a views-only Academy | Not run | Run `node scripts/run-checks.mjs` on a branch that holds an empty scratch folder |
| Effort estimate in §9(b) | A judgment, not a measurement | A one-day spike building the glossary screen alone would calibrate it |
