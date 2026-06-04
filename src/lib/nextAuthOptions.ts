import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import Github from "next-auth/providers/github";
import { env } from "@/config/env";
import { login, loginWithOAuth } from "@/services/Auth";

const ACCESS_TOKEN_TTL_MS = 30 * 60 * 1000;

export const authOptions = {
  providers: [
    Google({
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      authorization: {
        params: {
          prompt: "select_account",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
    Github({
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    }),
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const data = await login({
            email: credentials?.email,
            password: credentials?.password,
          });
          if (data?.data?.user) {
            return {
              id: data.data.user.id,
              name: data.data.user.userName,
              email: data.data.user.email,
              accessToken: data.data.token,
            };
          }
          return null;
        } catch (error) {
          throw new Error(error?.response?.data?.message || "Login Failed");
        }
      },
    }),
  ],

  callbacks: {
    async signIn({ account, profile }) {
      const oauthProviders = ["google", "github"];

      if (account && oauthProviders.includes(account.provider)) {
        try {
          const backendData = await loginWithOAuth({
            email: profile?.email!,
            userName:
              profile?.name ||
              (profile as any)?.login ||
              "User",
            avatarUrl:
              (profile as any)?.picture ||
              (profile as any)?.avatar_url ||
              (profile as any)?.profilePicture ||
              "",
            provider: account.provider,
            providerId: account.providerAccountId,
          });

          if (backendData?.data?.token) {
            (account as any).backendUser = backendData.data.user;
            (account as any).backendToken = backendData.data.token;
            return true;
          }
          return false;
        } catch (error) {
          console.error("OAuth API Error:", error);
          return false;
        }
      }

      return true;
    },

    async jwt({ token, user, account }) {
      if (user && account) {
        const isOAuth = ["google", "github"].includes(account.provider);

        return {
          ...token,
          id: isOAuth ? (account as any).backendUser?.id : user.id,
          accessToken: isOAuth
            ? (account as any).backendToken
            : (user as any).accessToken,
          expiresAt: Date.now() + ACCESS_TOKEN_TTL_MS,
        };
      }

      if (Date.now() < token.expiresAt) {
        return token;
      }

      return token;
    },

    async session({ session, token }) {
      session.user.id = token.id;
      session.accessToken = token.accessToken;
      session.error = token.error;
      return session;
    },
  },

  session: { strategy: "jwt" as const },
  pages: { signIn: "/signin" },
  secret: env.NEXT_AUTH_SECRET,
};