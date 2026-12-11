COLLEGE ATTENDANCE MANAGER v1.6 – FIREBASE TWO-WAY SYNC

FILES
- index.html: main app
- manifest.json, sw.js: installable PWA support
- Code.gs: not used in v1.6 (legacy file only)

IMPORTANT BEFORE USE
1. The app must be hosted on HTTPS (GitHub Pages is suitable). Do not open index.html by double-clicking for Firebase Auth/Firestore.
2. Firebase Console > Project settings > Your apps > select the correct Web App > SDK setup and configuration > Config. Copy the firebaseConfig object (the object beginning with { and ending with }).
3. Open the app URL. Paste the config object in the Firebase Config box. You may paste either the object itself or `const firebaseConfig = { ... };`. Click Save Firebase Config.
4. Login with the Email/Password user created in Firebase Authentication. Use the same account on laptop and phone.
5. Firestore Rules must allow only the intended Admin UID. The rules set in the Firebase project should be: allow read, write: if request.auth != null && request.auth.uid == 'YOUR_ADMIN_UID'; Replace with the exact UID of the Admin user.

DATA AND SYNC
- Data is stored locally and in Firestore collections under users/{uid}/{students|subjects|sessions|units|practicals}.
- Both devices must use the same Firebase project and same authorized account.
- Firestore web offline persistence is enabled where supported; offline writes are queued and sent when online. Keep browser site data intact.
- First login: if Cloud Firestore is empty but this browser has v1.5 local data, the app asks whether to import it. Choose OK on the device containing the correct master data. On the other device, sign in after the import has completed; it will load cloud data.
- Do not import separate old local datasets from multiple devices into the same cloud project. Choose one master dataset first.
- If two devices edit the same record at the same time, the latest cloud write can win. Avoid editing the same attendance session simultaneously.
- Download JSON backups regularly. Firebase Spark does not include scheduled Firestore backups; scheduled backup products may require billing.

SECURITY
- Never publish student data or backup JSON files to GitHub.
- Keep repository code public only if it contains no student data, passwords, service account keys, or private exports.
- Firebase config is client-side configuration, not a password; Firestore Security Rules and Authentication protect data.
- Do not share Admin password. Add only authorized users and update rules deliberately if more users are needed.

LIMITATIONS
- This is a single-admin shared dataset setup. Same account required on both devices.
- Sync requires the app to be open/online to transmit queued changes; a browser cannot guarantee upload after it is fully closed while offline.
- Test with sample data before using live student records.
