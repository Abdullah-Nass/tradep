import type { User } from "firebase/auth";

export type UserRole = "ADMIN" | "USER";

export interface UserProfile {
  _id: string;
  firebaseUid: string;
  email?: string;
  displayName?: string;
  role: UserRole;
}

export interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  logOut: () => Promise<void>;
}
