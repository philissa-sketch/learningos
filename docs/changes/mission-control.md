# Change log: Mission Control

One line per change, newest first. Write it in the same commit or pull request as the change.
Say **what** changed and **why** in plain words, and note whether saved work is touched.

| Date | What changed | Why | Touches saved work? |
|---|---|---|---|

## 2026-12-29 — Every project comes from a lesson (parent asked)
- "Bottle rocket, second launch" is removed. The first launch and its write-up are untouched.
- Every project now names the lesson, online-course unit or assigned book that teaches it, and stays off his screens until that lesson or unit is done. The 13 science experiments used to name lessons that no longer exist; each now names a real one.
- If the lesson is finished late, the project is due on a Friday at least a week after it, so it never arrives already overdue. Before, it came due on its date either way.
- Waiting projects are not counted as past due. Parent Dashboard > Coming Up has a new "Waiting for a lesson" list that names the lesson for each.
- Not changed: reading a book, picking his best journal entry, weekly writing, garden builds (the garden's own briefs teach them) and quarterly missions (the parent picks those, and each lists its lessons).
- Saved work: nothing is deleted except an untouched second-launch row (a copy goes to the recycle bin). Finished projects and any with work turned in always show. A project with only steps ticked waits, and keeps its ticks (the CAD demo is one).
- Code: lib/lessonFirst.js, lib/useLessonGate.js, `LESSONS_FIRST` in data/schoolYear/schoolYear.js. Check: scripts/verify-projects-lesson-based.mjs.

## 2026-12-28 — Only this quarter and back work on his screens (parent asked)
- Quarter 3, Quarter 4 and Summer items no longer show on his screens until they open: Lesson Roster, Academic Center assignments and books, Writing Journal, Schedule, Morning Meeting, the "what's due" card, Nova's messages, and the garden calendar and builds. Unfinished Quarter 1 and 2 work all stays, including Quarter 2 papers with January dates. Before, later work was listed with a lock.
- Quarter 3 opens Monday, Jan 4, 2027 (parent's choice). By month alone it would have opened Friday, Jan 1. To move it, change `OPENS_ON` in data/schoolYear/schoolYear.js.
- Field trips and Planner rows dated in a later quarter wait too. The Parent Dashboard still shows the whole year.
- The "Body systems" project is dropped. The unit that teaches it left his science plan on Aug 9, so it asked for something he was never taught.
- Saved work: nothing is deleted except an untouched Body systems row (a copy goes to the recycle bin). A row marked in progress with nothing turned in stays saved and is only left off the lists; one holding real work still shows.
- Code: lib/openWork.js, lib/retiredSlots.js, content/slots/schoolYear.js (`heldDate`). Check: scripts/verify-later-quarters-hidden.mjs.

## 2026-12-28 — Journal notes reach him (parent asked)
- Loading her file on his computer brought only the letter for a journal entry he already had. Her note, the four scores and the percentage now come with it. Notes an earlier import dropped are filled in the next time her file is loaded.
- His Writing Journal page has a new "Your graded writing" list: newest first, with the letter, her note and what he wrote. Comments in a grading review that are written for her are never shown there.
- Saved work: adds notes and scores to graded entries. A newer grade still wins, and no writing is changed.
- Code: lib/writingGradeMerge.js, Writing/WritingFeedbackCard.jsx. Check: scripts/verify-writing-notes.mjs.

## 2026-12-22 — Line Plot Lab (audit fix 6)
- New "Line Plots" tab (Practice). It draws a line plot of his own last 12 weeks (workouts per week, or garden entries per week) and asks 5 number questions (how many weeks, most common, range, at least N, total), checked against the drawn counts.
- A Today row at the math block on Fridays from Jan 8 until he has scored 4 of 5 or better twice. 10 XP for the first set of a day.
- Saved in the grammarLog table as kind 'line-plot', so it travels in his file; the grammar drill ignores those rows.
- Saved work: nothing existing changed.
- Check: scripts/verify-line-plot.mjs.

## 2026-12-21 — Daily grammar drill, map & money question, math reminder (parent chose "Build both")
- New Grammar tab (Practice) and a "Grammar drill" row on Today from Dec 28, in the first 10 minutes of Language Arts. 12 skills at 4th–5th grade level (capitals, agreement, irregular past, perfect tenses, pronouns, sound-alike words, apostrophes, commas, quotation marks, comparing, double negatives, prefix spelling), 12 sentences each. He retypes 6 sentences a day with the mistake fixed; capitals and punctuation count; pasting is off. Missed sentences come back first the next day. A skill passes after 2 days at 5 of 6; after the last skill it keeps going as mixed review. 10 XP for the first sitting of a day.
- Sittings are saved in a new table (db v39 `grammarLog`) that travels in his file and merges on import like typing.
- Morning Meeting: on Tuesdays and Thursdays from Dec 29, one map or money question (44 questions, 4 choices, the reason shown after he answers). His answer is saved on the meeting row as `quickQuestion`.
- His daily math row now says "Before you press Check: reread the question and check your last step."
- Why: the Dec 21 placement check showed gaps in grammar (online unit scores were not carrying over), economics and geography, and math misses on the last step.
- Saved work: nothing existing is changed; one new table is added.
- Check: scripts/verify-grammar-drill.mjs.

## 2026-12-20 — Full diagnostic check + technical-writing outline
- Placement tab now holds the full check: Math (existing), Reading & Language Arts (6 strands, with his Jul/Aug IXL bands for reference), Science (4 strands), Social Studies (4 strands). Each strand ladders 4th→8th grade.
- New "The full check" table on the Placement tab: each strand now vs. last sitting, plus the next skill. Re-sit in ~3 months to answer "is it working?".
- Lab report, research report, design documentation, mission report and scientific observation get a "Start with the outline" button (empty box only) and a live section checklist (advisory, never blocks saving).
- Checks: scripts/verify-full-diagnostic.mjs, scripts/verify-writing-outline.mjs.

## 2026-12-20 — Move on after 2 tries at 80%+ (parent's choice)
- getTodaysMission now skips a lesson he has tried twice with a best score of 80% or higher. The questions he missed are already scheduled into daily Review.
- Mastery is unchanged: still 90%, and only a 90%+ lesson counts as mastered in totals and reports. The lesson list shows "Moved on · NN%" so it isn't mistaken for mastered. He can retry any time.
- Quarterly exams never move on. A moved-on lesson doesn't lock its quarter's exam.
- Effect right away: Technology moves past Internet Research (80% twice, Dec 16).
- Check: scripts/verify-move-on.mjs.

## 2026-12-20 — Winter make-up week (Dec 21–24)
- New `MAKEUP_WEEKS` in the timetable slot (src/academies/lamar/data/schedule/makeupWeeks.js) and `makeupWeekFor()`. These are school days, not holidays, so attendance still counts.
- During the week, Today hides NEW app lessons and shows a make-up card with: placement tests (with a Start button to the Placement tab and an "N of 4 done" count), any unfinished mission project, and overdue assignments, read live from the store. PE, typing, Khan and Review rows still show.
- Parent moved Red-Tail Angels (SS Q1) to Q3 using Parent Setup. Hidden Figures stays in make-up week.
- Check: scripts/verify-makeup-week.mjs.

## 2026-12-20 — "Add photo" on build assignments; pictures kept in backups
- Build (visual) assignments get an "Add photo" button. The picture is shrunk and saved on the assignment, travels in his progress export, and shows on the parent's grading screen after she imports. The Drive-link box stays as a second option.
- Import merge: his photo is added when hers has none, and replaces hers only when newer. A blank never removes one.
- Backups (auto, monthly, own-school) used to turn every picture into `{}`. They now save pictures as text and restores turn them back into pictures. Older backups are unchanged.
- Touches saved work: adds fields only (photoFile, photoName, photoUpdatedAt). Nothing is removed.
- Check: scripts/verify-assignment-photo.mjs; verify-help-and-build-evidence updated for the file.

## 2026-12-20 — Own-words guard (parent's choice: block paste, allow in research notes)
- Pasting and dragging text in are refused in the writing journal, the report draft and final copy, the lesson "explain it" box and short-answer questions. He sees: "Pasting is turned off here. Type it in your own words." Research notes still allow paste.
- The app counts the minutes he actually types (breaks over a minute are skipped) and how many pastes were refused. Both are saved with the work and travel in his export.
- Her grading screens (journal rubric and assignment grading) now show: typing time and words a minute, refused pastes, and any AI-page leftovers in the text ("AI Mode", "You said", AI disclaimers, chatbot wording, markdown). These are facts, not a grade.
- Touches saved work: adds fields only (typingMs, pasteBlocked, draftTextTypingMs, finalTextTypingMs). Older entries show no time.
- Check: scripts/verify-own-words.mjs; verify-planner-feeds updated for the new optional argument.

## 2026-12-20 — Suggested grade on journal entries (parent confirms)
- The journal grading panel shows a rule-based suggestion for each rubric row (Structure, Clarity, Detail, Mechanics) with the reason, plus the letter. "Use these" fills the scores; Save is still hers. If her scores come out 8+ points above it, an amber line asks her to take another look.
- Rules: the drill's required parts, paragraphs and sentences, length against the prompt's minimum, specifics vs vague words, run-ons, capitals and end punctuation. Copied-looking text (AI-page leftovers, or typed faster than anyone writes) is suggested 1s, with the reason. It does not judge ideas, facts or spelling.
- The Sunday board shows the suggested letter beside each ungraded journal entry.
- Touches saved work: no. Nothing is stored; the suggestion is worked out on screen.
- Check: scripts/verify-suggested-grade.mjs.

## 2026-12-20 — Weekly grading review import (parent's choice: Claude grades weekly from his export)
- New "Import grading review" on the Writing Journal screen. It reads a grading-review-YYYY-MM-DD.json and attaches a review (letter, rubric, subject-accuracy score and note, a comment for her, a suggested note for him) to each matching ungraded journal entry or assignment.
- The journal grading panel shows the review with "Use these", which fills the rubric and the note. Assignment grading shows the review beside his work. Nothing is graded until she saves. Graded work is never touched.
- Touches saved work: adds a `review` field only.
- Check: scripts/verify-grading-review.mjs.

## 2026-12-20 — The grading review now enters the grades (parent asked)
- "Import grading review" makes a backup, then enters each grade with its review: journal entries get the rubric, percent and a note for him; assignments get the letter and feedback; "In his own words" answers get the letter and note and clear from the board. Work she already graded is never changed. She can change any grade the usual way.
- The import button is also on the Sunday board, above Ready to grade.
- Graded rows keep the review, so the reason stays visible.
- Check: scripts/verify-grading-review.mjs updated.
- Same day: the review file can also REOPEN late work (parent: "These are late work that needs to be completed"). A reopen puts the assignment back to in progress with no completion date, so it shows as overdue on the make-up card. It never touches a grade she gave. Reopens travel between computers by a `reopenedAt` stamp: a newer reopen beats his older "completed", and his older "completed" can't undo it.

## 2026-12-20 — Undo an accidental "Mark complete" on a field trip
- Parent Dashboard › Field Trips: a completed trip now has **Undo complete**. It puts the trip back to planned so the Reschedule box can take the real date.
- It takes back only what completing wrote: the trip's portfolio entry and the school minutes the trip booked on its day (left alone if that day's minutes were changed by hand).
- Store: `reopenFieldTrip(id)`. Check: scripts/verify-field-trip-reopen.mjs.

## 2026-12-20 — Past due cleanup: late work re-dated, leftovers set aside
- Parent's choice: "Re-date late work, clear leftovers".
- Late work moves to make-up week: CAD demo Dec 21, Body systems Dec 22, Bottle rocket Dec 23, Hidden Figures report Dec 24. Lab Report (Journal) Dec 22.
- The two research papers go to the first Fridays back: family history Jan 8, aviator paper Jan 15, 2027.
- Red-Tail Angels moves to Q3 (listed and graded in Q3, guarded by fromQuarter): chapter pacing Feb 5, book report Feb 12, 2027.
- Set aside (kept, not deleted; still count if finished): Catapult, Satellite Model, Same Model Different Story, Garden Build 2 and Build 6.
- Moves are from-guarded (a date she changed herself is left alone) and never change the quarter a grade counts toward.
- Code: academies/lamar/data/migrations/lateWork.js (LATE_WORK_DATES, CALENDAR_ADJUSTMENTS), store pass after ASSIGNMENT_CORRECTIONS, plannerFeeds applyCalendarAdjustments, `setAside` skipped by every Past due list. The make-up week list on Today also shows work re-dated into the week. Check: scripts/verify-late-work.mjs.

## 2026-12-20 — Adapting when he struggles (parent chose "All three")
- **Reteach before a retry:** a lesson tried and still under 80% opens with "Let's go over it again first": the teaching steps, then every question missed last time with the right answer and why, then "Try again" (components/Lesson/ReteachPanel.jsx). Quarterly exams and review drills never reteach.
- **Slow down a struggling subject:** after 2 tries under 80% on a lesson, his Today row adds "Review first" (about 10 minutes on what he missed plus that subject's due review; practice, not scored) ahead of the retry. No new lesson in that subject opens until he clears it (getTodaysMission already serves the first lesson not cleared).
- **Struggling now:** a list on the Parent Dashboard › This Week board with subject, lesson, tries, best and last score, and the date.
- Each attempt now saves `lastAccuracy` and `lastMissed`. Mastery (90%) and move-on (2 tries at 80%+) are unchanged. Check: scripts/verify-adaptivity.mjs.

## 2026-12-20 — Cleanup audit (parent chose "All 10, including the delete")
- **Timetable** (saved timetables are converted once, only when still on the shipped layout; a day she laid out herself is left alone):
  - Morning Meeting 08:30–08:45, then a new **Review** block 08:45–09:00. The Review row on Today now sorts into it, and its minutes count only on a day a review set was finished.
  - **Robotics** block hidden until Q4 starts (Apr 5, 2027), then it comes back by itself and the end of the day moves back behind it.
  - **Guitar** 15:00–15:15, Mon/Wed/Fri only (the Today row shows on those days only).
  - **Friday gardening** 15:15–15:45 for the winter. The **Mon–Thu garden check** (block and calendar row) is paused until Mar 1, 2027.
- **Typing:** no change. The audit read "ticked, no sessions saved" as not done, but he types on EdClub, which the app can't see, so the hand tick is the only signal.
- **Reward requests** waiting on her now show on the This Week board with Approve / Deny & refund (they were only in Parent Setup › Rewards).
- **Games** is off the Practice menu (never opened). The screen is still in the app.
- **Old July math try** (m7-fractions-1, 0%, from before math moved off the app) is left out of the subject average while it still holds exactly those values. Nothing deleted.
- **Field trip copies:** her database held 2,570 trip rows for 23 trips. Cause: the import compared incoming rows only with trips on screen, so every deleted copy from the other computer was added again (99 per import). Fixed in the import. A one-time startup step then permanently removes the deleted copies (about 2,480), keeping every live trip, one deleted row per trip that has no live row, and anything holding work. The auto-backup keeps a copy of the file from before it.
- Checks: scripts/verify-cleanup-dec20.mjs (new); verify-schedule-times, verify-aerospace-hour, verify-guitar and verify-timetable-order updated to the new day.

## 2026-12-20 — Summer catch-up (parent chose it)
- Lessons he fell behind on before the Nov 3 move to daily blocks finish in Summer Session (Jun 7 – Jul 31, 2027) instead of lengthening his days now. Nothing had to move for that: the next lesson served is always the first one not cleared, and summer weekdays are school days with the same daily blocks.
- Pacing panel: Aerospace and Technology (subjects.js SUMMER_CATCH_UP) may spill into summer at 3 lessons a week, less the summer's own lessons. A row whose gap fits there reads "Summer catch-up" with how many finish before May 26 and how many in summer. A gap bigger than the summer room is still shown as a problem.
- Today: a lesson whose own quarter has ended reads "Catch-up from Q1 · …" (any subject).
- Check: scripts/verify-summer-catchup.mjs.

## 2026-12-21 — Planner items off his screens for make-up week (parent chose it)
- Rows from her Planner tab are hidden on his Today page (Academic Center card) and in Morning Meeting from Dec 21 until Dec 28, 2026 (her date). migrations.PLANNER_PAUSE in lateWork.js; lib/plannerFeeds.js withoutPausedPlanner.
- Academic Center work, the make-up week list and her own Planner tab are untouched. Nothing deleted. Check: scripts/verify-planner-pause.mjs.
- Same day, after her screenshot: she meant the whole daily "Today" list. It is now hidden too while PLANNER_PAUSE runs (through Dec 27), so his screen shows the make-up week list only. It comes back Dec 28.

## 2026-12-21 — Progress report he can read (parent asked)
- A progress report file (kind `learningos-progress-report`, written from his export, kept in project files, never in the repo) is imported with the same **Import grading review** button. It is saved as a parent message that carries the report, so it travels to his computer in her file like any message.
- His Progress page shows the newest one at the top: headline, a subject table (score, strong at, next to work on), short sections and the next check date. Hidden until one is sent; the same report twice is one message.
- Code: lib/progressReport.js, store sendProgressReport, Dashboard/ProgressReportCard.jsx. Check: scripts/verify-progress-report.mjs.
