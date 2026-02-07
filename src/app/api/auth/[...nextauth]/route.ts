// =============================================================================
// NextAuth Configuration — Simple Credentials Provider
// =============================================================================
// For demo/development: accepts any username as login.
// In production, replace with OAuth or database-backed auth.

import NextAuth, { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET || "twinny-auth-secret-change-in-production-2026",
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  debug: process.env.NODE_ENV === "development",
  providers: [
    CredentialsProvider({
      name: "Twinny",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "Enter your name" },
      },
      async authorize(credentials) {
        // Accept any non-empty username for demo purposes
        const username = credentials?.username?.trim();
        if (!username || username.length < 1) {
          return null;
        }
        return {
          id: username.toLowerCase().replace(/\s+/g, "-"),
          name: username,
          email: `${username.toLowerCase().replace(/\s+/g, ".")}@twinny.app`,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.userId) {
        (session.user as { id?: string }).id = token.userId as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
