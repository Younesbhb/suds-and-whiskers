"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { z } from "zod";
import {
  addSamples,
  deleteOldBookings,
  statuses,
  updateStatus,
  type Status,
} from "@/lib/bookings";
import { isLang, type Lang } from "@/lib/i18n";
import { endSession, getSession, startDemo } from "@/lib/session";

// Anyone can call an action with any value, so the language is checked before it
// ends up in an address.
function adminPath(lang: Lang): string {
  return `/${isLang(lang) ? lang : "en"}/admin`;
}

export async function signInDemo(lang: Lang): Promise<void> {
  const visitorId = await startDemo();
  await addSamples(visitorId, isLang(lang) ? lang : "en");
  after(deleteOldBookings);
  redirect(adminPath(lang));
}

export async function signOut(lang: Lang): Promise<void> {
  await endSession();
  redirect(`${adminPath(lang)}/login`);
}

export async function setStatus(id: string, status: Status): Promise<void> {
  const session = await getSession();
  if (!session) throw new Error("Not logged in");
  const input = z
    .object({ id: z.uuid(), status: z.enum(statuses) })
    .parse({ id, status });
  await updateStatus(session, input.id, input.status);
  refresh();
}
