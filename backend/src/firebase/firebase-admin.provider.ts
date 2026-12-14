import { applicationDefault, initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

export const FIREBASE_AUTH = 'FIREBASE_AUTH';

export const firebaseAdminProvider = {
  provide: FIREBASE_AUTH,
  useFactory: () => {
    const app =
      getApps().length > 0
        ? getApps()[0]
        : initializeApp({
            credential: applicationDefault(),
          });

    return getAuth(app);
  },
};
