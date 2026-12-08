
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { 
  getFirestore, 
  Firestore, 
  initializeFirestore, 
  persistentLocalCache, 
  persistentMultipleTabManager 
} from 'firebase/firestore';
import { firebaseConfig } from './config';

/**
 * Singletons to prevent multiple initializations which cause 
 * "Internal Assertion Failed" errors in Next.js environments.
 *
 * Only app and firestore are created here. Auth is reached through `useUser`,
 * which loads that SDK after first paint, and storage is not used at all since
 * uploads moved to the blob store, so neither belongs in the bundle every public
 * page has to download before it can paint.
 */
let app: FirebaseApp;
let firestore: Firestore;

export function initializeFirebase() {
  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }
  
  if (!firestore) {
    if (typeof window !== 'undefined') {
      // Browser side - enable persistence to save data "directly in the app"
      firestore = initializeFirestore(app, {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager()
        })
      });
    } else {
      // Server side - standard firestore
      firestore = getFirestore(app);
    }
  }

  return { app, firestore };
}

export * from './provider';
export * from './auth/use-user';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './firestore/use-memo-firebase';
