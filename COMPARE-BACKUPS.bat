@echo off
REM ===========================================================================
REM  COMPARE-BACKUPS.bat  --  did any school work go missing?
REM
REM  JUST DOUBLE-CLICK IT. It reads every backup in
REM  Documents\LearningOS Backups, oldest to newest, and lists any rows that
REM  disappeared between two backups, marking the ones that held work
REM  (a grade, completed, feedback). It changes nothing.
REM
REM  The report is saved beside the backups as backup-compare-<date>.txt.
REM  Run it once a month, or any time something looks missing.
REM
REM  Different folder?  COMPARE-BACKUPS.bat "D:\somewhere\LearningOS Backups"
REM ===========================================================================
cd /d "%~dp0"
if "%~1"=="" (
  node scripts\compare-backups.mjs "%USERPROFILE%\Documents\LearningOS Backups"
) else (
  node scripts\compare-backups.mjs "%~1"
)
echo.
pause
