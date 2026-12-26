# QAZA-E-UMRI

قَضَاء عُمْرِي — “Your Lifetime Qaza Journey. Every Prayer Matters.”

A local-first, installable Qaza Namaz tracker built with HTML, CSS, and vanilla JavaScript. Profile, balances, completion history, targets, and optional private records are stored in IndexedDB in the browser. The app has no account or backend.

## Run locally

Serve this directory with a static file server and open its localhost URL. The app has no build step. Service workers and installation require localhost or HTTPS. Relative asset paths and manifest scope support GitHub Pages project subdirectories.

## Features

- Profile setup with user-selected birth and accountability dates, gender, editable details, and a separate confirmed date-based recalculation preview.
- Six prayer balances and daily targets; individual, bulk, atomic complete-day and custom completion entries with audited undo.
- Male Jumu’ah adjustment, optional private Haid/Nifas date records and calendar, pregnancy details, and madhhab preference.
- Dashboard, balance views, calendar, history, analytics, estimates, private notes, and Jammat/Tasbih resource cards.
- Plain or AES-GCM encrypted JSON backup, restore into an empty tracker, and local print-to-PDF report.
- Responsive sidebar drawer with independent navigation scrolling, light/dark theme, PWA manifest, icon, and service worker.
- Protected “Reset my Qaza journey” flow: optional backup, exact typed phrase, and second confirmation. It clears only this app’s IndexedDB stores and its saved theme preference.

## Data model and safety

The existing IndexedDB name `farz-khaza-local` remains for compatibility. Schema version 2 adds `qazaDayCompletions`, `jumuahRecords`, `womenRecords`, and `migrationSnapshots` without deleting version 1 stores or records. Version 1 JSON backups remain readable. Restore is limited to a destination with no profile or completion history.

Encrypted backups use AES-GCM with a PBKDF2-derived key. The password is never saved. Browser storage can be lost if site data is cleared or a device is lost, so keep a separate backup.

Date estimates are personal planning aids, not religious rulings. Consult a qualified scholar about individual circumstances and differences in guidance.

## Checks

Run `node --check app.js` and `node --test tests/core.test.cjs` from this directory. Browser testing is still required for database migration, reset, restore, and responsive interactions.
