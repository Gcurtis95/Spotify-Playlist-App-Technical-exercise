

import NextAuth, { Session } from "next-auth";
import Spotify from "next-auth/providers/spotify";

// Extend the Session type to include access_token
declare module "next-auth" {
  interface Session {
    access_token?: string;
  }
}

export const { auth, handlers, signIn, signOut } = NextAuth({
  providers: [
    Spotify({
      authorization: {
        url: "https://accounts.spotify.com/authorize",
        params: {
          scope: [
            "user-read-email",
            "user-read-private",
            "playlist-read-private",
            "playlist-modify-private",
            "playlist-modify-public",
            "playlist-read-collaborative",
          ].join(" "),
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        return {
          ...token,
          access_token: account.access_token,
          expires_at: account.expires_at,
          refresh_token: account.refresh_token,
        };
      }
      return token;
    },
    async session({ session, token }) {
      session.access_token =
        typeof token.access_token === "string" ? token.access_token : undefined;
      return session;
    },
  },
});
