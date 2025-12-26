import { auth } from "@/lib/auth";

/**
 * Server-side helper to get session and user
 * Matches the Kinde API pattern: getKindeServerSession().getUser()
 */
export async function getServerSession() {
  const session = await auth();
  
  return {
    getUser: async () => {
      if (!session?.user) return null;
      
      // Return user object matching Kinde's structure
      return {
        id: session.user.id || session.user.email || "",
        email: session.user.email || "",
        given_name: session.user.name?.split(" ")[0] || "",
        family_name: session.user.name?.split(" ").slice(1).join(" ") || "",
        picture: session.user.image || "",
        name: session.user.name || "",
      };
    },
  };
}
