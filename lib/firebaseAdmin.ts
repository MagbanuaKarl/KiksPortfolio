import admin from "firebase-admin";

function getFirebasePrivateKey(): string | null {
  const rawKey = process.env.FIREBASE_PRIVATE_KEY;
  if (!rawKey) return null;

  let key = rawKey.trim();
  if (key.startsWith('"') && key.endsWith('"')) {
    key = key.slice(1, -1);
  }

  key = key.replace(/\\r/g, "").replace(/\\n/g, "\n");

  if (
    !key.includes("-----BEGIN PRIVATE KEY-----") ||
    !key.includes("-----END PRIVATE KEY-----")
  ) {
    return null;
  }

  return key;
}

function initAdminFirestore(): admin.firestore.Firestore | null {
  if (admin.apps.length) {
    return admin.firestore();
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = getFirebasePrivateKey();

  if (!projectId || !clientEmail || !privateKey) {
    console.warn(
      "[firebaseAdmin] Missing Firebase Admin credentials; falling back to empty/default server data."
    );
    return null;
  }

  admin.initializeApp({
    credential: admin.credential.cert({
      projectId,
      clientEmail,
      privateKey,
    }),
  });

  return admin.firestore();
}

export const adminFirestore = initAdminFirestore();
