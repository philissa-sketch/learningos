# Safeguards against lost work

Written Dec 20, 2026, after the parent said: "I believe work went missing during
audits, change of schedule, trying to figure out how to balance the school work.
What can we do for that not to happen again?"

## The rules

1. **No automatic clean-up may delete work.** Every delete the app makes by
   itself goes through `autoRepairDelete` (`src/lib/protectedWork.js`). It
   refuses any row with a grade, completed, a score, feedback, text, or work in
   progress. The build fails if a clean-up skips it
   (`scripts/verify-auto-delete-guard.mjs`).
2. **Every automatic delete can be undone.** Deleted rows go to the recycle bin
   first, which is saved as `learningos-recycle-bin.json` in the backup folder.
3. **Backups remember further back than two weeks.** The backup folder holds:
   - `…-latest.json` (newest) and 14 daily files
   - `…-monthly-YYYY-MM.json`, one per month, **never deleted**
   - `…-kept-<date-time>.json`, the copy from just before any table lost rows
   - `learningos-school-<database>-…` — the same set for each school that keeps
     its own database (Petal & Pestle, Contractor Services). Restore one from the
     Parent Dashboard › Restart protection › Restore a school's own records. It
     only adds or updates; it never deletes.
4. **Every change goes on a branch and through a pull request.** Nothing is
   pushed straight to `master`. The pull request is the record of what changed.
5. **Every change gets one line in its school's change log** (`docs/changes/`).
6. **One site, one browser.** learningos-academy.netlify.app in Chrome or Edge.
   Old addresses are archives only.

## The monthly habit (10 minutes, first Sunday of the month)

| Step | How |
|---|---|
| 1. Check nothing went missing | Double-click `COMPARE-BACKUPS.bat`. It should say "Nothing a learner did has gone missing." |
| 2. Copy backups off this computer | Copy the newest `…-monthly-` files (platform and each school) and `learningos-recycle-bin.json` to Google Drive › LearningOS Backups. |
| 3. Read the change logs | Skim `docs/changes/`. Anything you don't recognise, ask about. |

## If something is missing

1. Don't make more changes in the app.
2. Run `COMPARE-BACKUPS.bat`. It names each missing row and the backups it was
   between.
3. Restore from the backup dated just **before** the drop: Parent Login ›
   Import › From a file. Or send the report and ask for a merge of just the
   missing rows.
