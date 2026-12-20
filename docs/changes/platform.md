# Change log: The platform (shared engine, sign-in, backups, front door)

One line per change, newest first. Write it in the same commit or pull request as the change.
Say **what** changed and **why** in plain words, and note whether saved work is touched.

| Date | What changed | Why | Touches saved work? |
|---|---|---|---|
| 2026-12-20 | Automatic clean-ups go through one guard that refuses to delete graded, completed or in-progress work; every row it does delete goes to a recycle bin. Auto-backup now keeps a monthly copy forever, keeps the earlier copy whenever rows drop, and saves the recycle bin to its own file. Added COMPARE-BACKUPS.bat. | The parent believed work went missing during audits and schedule changes. A check of all backups from Nov 24 to Dec 20 found nothing graded lost, but the same kind of loss happened on Sept 28. | Yes: it stops deletes, it never makes them |
