import { createContext, useContext } from "react";
import type { AuthContextType } from "../types/auth.types";

/**
 * Firebase Authentication context.
 *
 * Consume it with the `useAuth` hook exported below.
 */
export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

/**
 * Consumes the authentication context.
 *
 * @throws {Error} When used outside of an `AuthProvider`.
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error(
      "useAuth must be used within an AuthProvider. " +
        "Wrap the component (or a parent route) with <AuthProvider>.",
    );
  }

  return context;
}
