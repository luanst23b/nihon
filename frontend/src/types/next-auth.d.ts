import type { JlptLevel, PlanTier, Role } from "@/types";
import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    user: {
      id: string;
      role: Role;
      plan: PlanTier;
      proExpiresAt?: string | null;
      jlptLevel: JlptLevel;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: Role;
    plan: PlanTier;
    proExpiresAt?: string | null;
    jlptLevel: JlptLevel;
    accessToken: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: Role;
    plan?: PlanTier;
    proExpiresAt?: string | null;
    jlptLevel?: JlptLevel;
    accessToken?: string;
  }
}
