import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

const API_URL =
  process.env.INTERNAL_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3001/api";

function resolveBridgeSecret(): string {
  const configured =
    process.env.OAUTH_BRIDGE_SECRET?.trim() ||
    process.env.JWT_SECRET?.trim() ||
    "";
  if (process.env.NODE_ENV === "production") {
    if (!configured || configured.length < 16) {
      throw new Error(
        "OAUTH_BRIDGE_SECRET or JWT_SECRET (>= 16 chars) is required in production",
      );
    }
    return configured;
  }
  return configured || "nihon-dev-jwt-secret-fallback";
}

const providers: NextAuthOptions["providers"] = [
  CredentialsProvider({
    name: "Email",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Mật khẩu", type: "password" },
    },
    async authorize(credentials) {
      if (!credentials?.email || !credentials?.password) return null;

      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password,
        }),
      });

      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.data?.accessToken) {
        throw new Error(payload?.message || "Đăng nhập thất bại");
      }

      const { accessToken, user } = payload.data;
      return {
        id: user.id,
        email: user.email,
        name: user.name,
        image: user.avatarUrl,
        role: user.role,
        plan: user.plan ?? "FREE",
        proExpiresAt: user.proExpiresAt ?? null,
        jlptLevel: user.jlptLevel,
        accessToken,
      };
    },
  }),
];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  );
}

export const authOptions: NextAuthOptions = {
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
  providers,
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider !== "google") {
        return true;
      }
      if (!user?.email) {
        return "/login?error=OAuthBridgeFailed";
      }
      try {
        const res = await fetch(`${API_URL}/auth/oauth`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-oauth-bridge-secret": resolveBridgeSecret(),
          },
          body: JSON.stringify({
            email: user.email,
            name: user.name ?? undefined,
            avatarUrl: user.image ?? undefined,
          }),
        });
        const payload = await res.json().catch(() => null);
        if (!res.ok || !payload?.data?.accessToken) {
          return "/login?error=OAuthBridgeFailed";
        }
        (account as Record<string, unknown>).__haruOAuth = payload.data;
        return true;
      } catch {
        return "/login?error=OAuthBridgeFailed";
      }
    },
    async jwt({ token, user, account, trigger }) {
      if (account?.provider === "google" && user?.email) {
        const preloaded = (account as Record<string, unknown>).__haruOAuth as
          | {
              accessToken?: string;
              user?: {
                id: string;
                role: "STUDENT" | "ADMIN";
                plan?: "FREE" | "PRO";
                proExpiresAt?: string | null;
                jlptLevel?: "N5" | "N4" | "N3" | "N2" | "N1";
              };
            }
          | undefined;
        let data = preloaded;
        if (!data?.accessToken) {
          const res = await fetch(`${API_URL}/auth/oauth`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-oauth-bridge-secret": resolveBridgeSecret(),
            },
            body: JSON.stringify({
              email: user.email,
              name: user.name ?? undefined,
              avatarUrl: user.image ?? undefined,
            }),
          });
          const payload = await res.json().catch(() => null);
          if (res.ok && payload?.data?.accessToken) {
            data = payload.data;
          }
        }
        if (!data?.accessToken || !data?.user) {
          throw new Error("OAUTH_BRIDGE_FAILED");
        }
        token.id = data.user.id;
        token.role = data.user.role;
        token.plan = data.user.plan ?? "FREE";
        token.proExpiresAt = data.user.proExpiresAt ?? null;
        token.jlptLevel = data.user.jlptLevel;
        token.accessToken = data.accessToken;
      } else if (user) {
        token.id = user.id;
        token.role = user.role;
        token.plan = user.plan ?? "FREE";
        token.proExpiresAt = user.proExpiresAt ?? null;
        token.jlptLevel = user.jlptLevel;
        token.accessToken = user.accessToken;
      } else if (trigger === "update" && token.accessToken) {
        const res = await fetch(`${API_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token.accessToken}` },
        });
        const payload = await res.json().catch(() => null);
        if (res.ok && payload?.data) {
          token.name = payload.data.name;
          token.role = payload.data.role;
          token.plan = payload.data.plan ?? "FREE";
          token.proExpiresAt = payload.data.proExpiresAt ?? null;
          token.jlptLevel = payload.data.jlptLevel;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id ?? "";
        session.user.role = token.role ?? "STUDENT";
        session.user.plan = token.plan ?? "FREE";
        session.user.proExpiresAt = token.proExpiresAt ?? null;
        session.user.jlptLevel = token.jlptLevel ?? "N5";
      }
      session.accessToken = token.accessToken;
      return session;
    },
  },
};
