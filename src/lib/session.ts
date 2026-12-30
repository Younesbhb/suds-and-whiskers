import "server-only";
import { createHmac, randomUUID } from "node:crypto";
import { getSessionCookie } from "better-auth/cookies";
import { cookies, headers } from "next/headers";
import { z } from "zod";
import { auth } from "@/lib/auth";

const VISITOR_COOKIE = "visitor";
const DEMO_COOKIE = "demo";
const DAY = 60 * 60 * 24;

export type Session = { role: "owner" } | { role: "demo"; visitorId: string };

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
} as const;

export async function getSession(): Promise<Session | null> {
  const requestHeaders = await headers();
  // Sign-ups are closed, so any valid login is the owner.
  if (
    getSessionCookie(requestHeaders) &&
    (await auth().api.getSession({ headers: requestHeaders }))
  ) {
    return { role: "owner" };
  }

  // The demo is open to everyone, so it isn't a login. It only shows the rows
  // that carry this browser's own random id.
  const store = await cookies();
  const visitorId = readVisitorId(store.get(VISITOR_COOKIE)?.value);
  return store.has(DEMO_COOKIE) && visitorId
    ? { role: "demo", visitorId }
    : null;
}

export async function startDemo(): Promise<string> {
  const visitorId = await getOrCreateVisitorId();
  (await cookies()).set(DEMO_COOKIE, "1", { ...cookieOptions, maxAge: 7 * DAY });
  return visitorId;
}

export async function endSession(): Promise<void> {
  (await cookies()).delete(DEMO_COOKIE);
  const requestHeaders = await headers();
  if (getSessionCookie(requestHeaders)) {
    await auth().api.signOut({ headers: requestHeaders });
  }
}

function readVisitorId(value: string | undefined): string | null {
  return z.uuid().safeParse(value).data ?? null;
}

export async function getOrCreateVisitorId(): Promise<string> {
  const store = await cookies();
  const existing = readVisitorId(store.get(VISITOR_COOKIE)?.value);
  if (existing) return existing;
  const id = randomUUID();
  store.set(VISITOR_COOKIE, id, { ...cookieOptions, maxAge: 30 * DAY });
  return id;
}

export async function getIpHash(): Promise<string> {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret) {
    throw new Error("BETTER_AUTH_SECRET is missing. See .env.example.");
  }
  const forwarded = (await headers()).get("x-forwarded-for");
  const ip = forwarded?.split(",")[0].trim() ?? "unknown";
  return createHmac("sha256", secret).update(ip).digest("hex");
}
