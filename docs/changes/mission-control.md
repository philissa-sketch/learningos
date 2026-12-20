# Change log: Mission Control

One line per change, newest first. Write it in the same commit or pull request as the change.
Say **what** changed and **why** in plain words, and note whether saved work is touched.

| Date | What changed | Why | Touches saved work? |
|---|---|---|---|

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
