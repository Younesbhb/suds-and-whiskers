"use server";

import { after } from "next/server";
import { bookingSchema } from "@/lib/booking-schema";
import {
  deleteOldBookings,
  hasTooManyRequests,
  insertBooking,
} from "@/lib/bookings";
import { sendNewBookingEmail } from "@/lib/email";
import { getIpHash, getOrCreateVisitorId } from "@/lib/session";

export type BookingResult =
  | { ok: true }
  | { ok: false; error: "invalid" | "rate" | "server" };

export async function submitBooking(input: unknown): Promise<BookingResult> {
  const parsed = bookingSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };

  try {
    const ipHash = await getIpHash();
    if (await hasTooManyRequests(ipHash)) return { ok: false, error: "rate" };
    await insertBooking(parsed.data, await getOrCreateVisitorId(), { ipHash });
  } catch (error) {
    console.error("Saving a booking failed:", error);
    return { ok: false, error: "server" };
  }

  // The request is saved: the visitor doesn't wait for the email or the cleanup.
  after(() =>
    Promise.all([sendNewBookingEmail(parsed.data), deleteOldBookings()])
  );
  return { ok: true };
}
