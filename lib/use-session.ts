"use client";

import { useSession as useNextAuthSession } from "next-auth/react";

/**
 * Client-side hook to get session and user
 * Matches the Kinde API pattern: useKindeBrowserClient()
 */
export function useSession() {
  const { data: session, status } = useNextAuthSession();
  
  const user = session?.user
    ? {
        id: session.user.id || session.user.email || "",
        email: session.user.email || "",
        given_name: session.user.name?.split(" ")[0] || "",
        family_name: session.user.name?.split(" ").slice(1).join(" ") || "",
        picture: session.user.image || "",
        name: session.user.name || "",
      }
    : null;

  return {
    user,
    isLoading: status === "loading",
    isAuthenticated: !!user,
  };
}
