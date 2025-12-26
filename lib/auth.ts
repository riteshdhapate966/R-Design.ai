import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        // Use Google ID (sub) as the user ID
        session.user.id = token.sub;
      }
      return session;
    },
    async jwt({ token, user, account }) {
      // Store the Google user ID in the token
      if (account?.providerAccountId) {
        token.sub = account.providerAccountId;
      }
      if (user) {
        token.sub = user.id || account?.providerAccountId || token.sub;
      }
      return token;
    },
  },
  pages: {
    signIn: "/",
  },
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
});
