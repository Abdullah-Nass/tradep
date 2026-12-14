import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "../providers/firebase.provider";

export type AuthErrorCode = string;

/**
 * Translation keys (in the `auth.errors` namespace) that the auth service can
 * resolve Firebase errors to. Keeping them typed lets the view layer call
 * `t(key)` without `any` casts.
 */
export type AuthErrorI18nKey =
  | "auth.errors.invalid_email"
  | "auth.errors.invalid_credentials"
  | "auth.errors.user_not_found"
  | "auth.errors.wrong_password"
  | "auth.errors.user_disabled"
  | "auth.errors.email_already_in_use"
  | "auth.errors.account_exists"
  | "auth.errors.weak_password"
  | "auth.errors.too_many_requests"
  | "auth.errors.network_error"
  | "auth.errors.popup_closed"
  | "auth.errors.popup_cancelled"
  | "auth.errors.login_failed"
  | "auth.errors.signup_failed";

/**
 * Application-level auth error.
 *
 * Instead of leaking raw Firebase errors (e.g. `auth/invalid-credential`) to
 * the UI, this carries a stable translation key that the view layer can resolve
 * with `react-i18next`'s `t()`.
 */
export class AppAuthError extends Error {
  readonly code: AuthErrorCode;
  readonly i18nKey: AuthErrorI18nKey;

  constructor(code: AuthErrorCode, i18nKey: AuthErrorI18nKey) {
    super(i18nKey);
    this.code = code;
    this.i18nKey = i18nKey;
  }
}

/** Maps Firebase error codes to translation keys in the `auth.errors` namespace. */
const FIREBASE_TO_I18N: Record<string, AuthErrorI18nKey> = {
  "auth/invalid-email": "auth.errors.invalid_email",
  "auth/invalid-credential": "auth.errors.invalid_credentials",
  "auth/user-not-found": "auth.errors.user_not_found",
  "auth/wrong-password": "auth.errors.wrong_password",
  "auth/user-disabled": "auth.errors.user_disabled",
  "auth/email-already-in-use": "auth.errors.email_already_in_use",
  "auth/credential-already-in-use": "auth.errors.account_exists",
  "auth/account-exists-with-different-credential": "auth.errors.account_exists",
  "auth/weak-password": "auth.errors.weak_password",
  "auth/too-many-requests": "auth.errors.too_many_requests",
  "auth/network-request-failed": "auth.errors.network_error",
  "auth/popup-closed-by-user": "auth.errors.popup_closed",
  "auth/cancelled-popup-request": "auth.errors.popup_cancelled",
};

function mapFirebaseError(error: unknown): AppAuthError {
  if (error instanceof AppAuthError) return error;

  const firebaseError = error as { code?: string } | undefined;
  const code = firebaseError?.code ?? "auth/unknown";
  const i18nKey: AuthErrorI18nKey =
    FIREBASE_TO_I18N[code] ?? "auth.errors.login_failed";

  return new AppAuthError(code, i18nKey);
}

/** Sign in an existing user with email and password. */
export async function signIn(email: string, password: string): Promise<void> {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    throw mapFirebaseError(error);
  }
}

/** Sign in with Google using a popup window. */
export async function signInWithGoogle(): Promise<void> {
  try {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  } catch (error) {
    throw mapFirebaseError(error);
  }
}

/** Register a new user with email and password. */
export async function signUp(email: string, password: string): Promise<void> {
  try {
    await createUserWithEmailAndPassword(auth, email, password);
  } catch (error) {
    throw mapFirebaseError(error);
  }
}

/** Sign out the current user. */
export async function logOut(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error) {
    throw mapFirebaseError(error);
  }
}
