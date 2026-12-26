# QAZA-E-UMRI validation report

Date: 2026-12-26

## Automated checks

- `node --check app.js` — passed.
- `node --test tests/core.test.cjs` — 5 passed, 0 failed.
- `manifest.json` parsed successfully.
- The pre-upgrade source backup contains the same eight project files; no backup files were overwritten.

## Implemented but not browser-verified

The sidebar drawer and scrolling, 320px/mobile layouts, dashboard resource cards, profile recalculation preview, private period calendar, typed two-stage reset, and existing backup/PDF flows have not been exercised in a browser during this session. Earlier, Chrome was locked and the localhost server was unavailable. The live IndexedDB was not reset or migrated during these checks.

## Known limits

- The report uses the browser print dialog and “Save as PDF”; embedded Arabic fonts and page numbering depend on the browser print engine.
- Reminder checks run when the app is open; background notifications are not guaranteed.
- English is fully implemented; other language preferences do not translate all interface content.
- Manual profile recalculation is a date-based estimate and needs user review.
