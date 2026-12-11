COLLEGE ATTENDANCE MANAGER v1.5

AUTOMATIC BACKUP BEHAVIOUR
- Every change is immediately saved in this browser's localStorage.
- An additional local auto-backup snapshot is maintained automatically.
- When offline, changes remain saved locally and marked as pending.
- When the internet returns, the app automatically sends the latest full backup to the configured Google Sheet.
- The app retries pending backups periodically while online.
- Closing the browser does not erase already-saved local data. A page-hide handler refreshes the local snapshot, but browser close events cannot guarantee a cloud upload; cloud sync happens when online.

FIRST-TIME GOOGLE SHEETS SETUP
1. Open the Google Sheet used for attendance backup.
2. Extensions > Apps Script. Paste the included Code.gs.
3. Deploy > New deployment > Web app.
4. Execute as: Me. Who has access: Anyone (only if appropriate for your institution; keep the URL private).
5. Deploy and copy the /exec URL.
6. Open the app > Backup & Sync. Paste the URL and click Save URL ONCE.
7. From then on, online saves are backed up automatically. If offline, pending changes sync when internet returns.

IMPORTANT
- This is snapshot backup, not live multi-device database synchronization. Avoid editing the same records on multiple devices before syncing.
- The app uses browser storage. Do not clear browser site data/cache for this app. Keep occasional manual JSON backups too.
- If the app is opened in a different browser/device, configure the same cloud URL there and use Restore latest cloud backup when needed.
- XLSX/XLS import may require internet; CSV import works offline.
