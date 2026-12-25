const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim(),
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim(),
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim(),
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim(),
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim(),
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim(),
};

export const CONTACT_COLLECTION = 'contactMessages';

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

let dbPromise = null;

async function getFirestoreDb() {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase is not configured.');
  }

  if (!dbPromise) {
    dbPromise = (async () => {
      const [{ getApps, initializeApp }, { getFirestore }] = await Promise.all([
        import('firebase/app'),
        import('firebase/firestore'),
      ]);

      const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
      return getFirestore(app);
    })();
  }

  return dbPromise;
}

export async function saveContactMessage({ name, email, subject, message }) {
  const [db, { addDoc, collection, serverTimestamp }] = await Promise.all([
    getFirestoreDb(),
    import('firebase/firestore'),
  ]);

  const docRef = await addDoc(collection(db, CONTACT_COLLECTION), {
    name,
    email,
    subject,
    message,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
}
