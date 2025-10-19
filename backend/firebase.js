// backend/firebase.js
import admin from "firebase-admin";
import { readFileSync } from "fs";

// Path to your Firebase service account key JSON
const serviceAccount = JSON.parse(
  readFileSync("./firebase-key.json", "utf8")
);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

export const db = admin.firestore();
