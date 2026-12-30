import "server-only";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { siteUrl } from "@/content/business";
import { authOptions } from "@/lib/auth-options";
import { db } from "@/lib/db";

const { VERCEL_URL, VERCEL_BRANCH_URL } = process.env;

function createAuth() {
  return betterAuth({
    ...authOptions(db()),
    baseURL: siteUrl,
    trustedOrigins: process.env.VERCEL
      ? [VERCEL_URL, VERCEL_BRANCH_URL].flatMap((host) =>
          host ? [`https://${host}`] : []
        )
      : ["http://localhost:*"],
    // The owner is the only account, and only the setup script can create it.
    emailAndPassword: { enabled: true, disableSignUp: true },
    plugins: [nextCookies()],
  });
}

let instance: ReturnType<typeof createAuth> | undefined;

// Created on first use, so the public pages build and run without a database.
export function auth() {
  instance ??= createAuth();
  return instance;
}
