import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import type { User } from "firebase/auth";
import { auth } from "./firebase.provider";
import { AuthContext } from "../contexts/AuthContext";
import type { AuthContextType } from "../types/auth.types";
import type { UserProfile } from "../types/auth.types";
import { authApi } from "../lib/api/auth.api";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    let active = true;
    let requestId = 0;

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      const currentRequestId = ++requestId;

      setUser(firebaseUser ?? null);
      setProfile(null);
      setLoading(true);

      if (!firebaseUser) {
        setLoading(false);
        return;
      }

      try {
        const token = await firebaseUser.getIdToken();
        const userProfile = await authApi.getMe(token);

        if (active && currentRequestId === requestId) {
          setProfile(userProfile);
        }
      } catch (error) {
        console.error("Failed to fetch user profile:", error);

        if (active && currentRequestId === requestId) {
          setProfile(null);
        }
      } finally {
        if (active && currentRequestId === requestId) {
          setLoading(false);
        }
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const logOut = useCallback(async (): Promise<void> => {
    await signOut(auth);
  }, []);

  const value: AuthContextType = useMemo(
    () => ({ user, profile, loading, logOut }),
    [user, profile, loading, logOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
