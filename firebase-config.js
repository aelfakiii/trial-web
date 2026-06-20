/* ============================================================
   FIREBASE CONFIG — تحدي قطر
   ============================================================
   This file connects the app to YOUR Firebase project so the
   multiplayer "rooms" feature works on a real, live website.
   Firebase's free "Spark" plan is enough for this app.

   SETUP (about 5 minutes, see README.md for full steps):
   1. Go to https://console.firebase.google.com and create a project.
   2. Inside the project, click "Realtime Database" -> "Create Database".
      Choose a region, start in **test mode** (or use the security
      rules from README.md).
   3. Click the gear icon -> "Project settings" -> scroll to
      "Your apps" -> click the </> (web) icon -> register the app.
   4. Firebase will show you a config object — copy the values into
      the object below, replacing the placeholder text.
   5. Save this file and re-upload it along with index.html.

   If you skip this step, the quiz still works perfectly in
   solo/single-player mode — only "Challenge friends" (multiplayer
   rooms) needs this.
   ============================================================ */

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Don't initialize with placeholder values — let the app detect
// that Firebase isn't configured yet and show a friendly message
// instead of crashing.
if (firebaseConfig.apiKey !== "YOUR_API_KEY") {
  firebase.initializeApp(firebaseConfig);
} else {
  console.warn(
    'Firebase is not configured yet — multiplayer rooms are disabled. ' +
    'See firebase-config.js and README.md to enable them.'
  );
}
