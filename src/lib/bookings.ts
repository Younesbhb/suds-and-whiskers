import "server-only";
import { sampleBookings } from "@/content/sample-bookings";
import {
  bookingDays,
  todayInMontreal,
  type PeriodId,
} from "@/lib/booking-rules";
import type { BookedPet, NewBooking } from "@/lib/booking-schema";
import { db } from "@/lib/db";
import type { Lang } from "@/lib/i18n";
import type { Session } from "@/lib/session";

export const statuses = ["pending", "accepted", "declined"] as const;

export type Status = (typeof statuses)[number];

export type Booking = {
  id: string;
  isSample: boolean;
  status: Status;
  customerName: string;
  phone: string;
  notes: string;
  day: string;
  period: PeriodId;
  pets: BookedPet[];
  createdAt: Date;
};

const MAX_REQUESTS_PER_HOUR = 5;

export async function insertBooking(
  booking: NewBooking,
  visitorId: string,
  options: { ipHash?: string; isSample?: boolean } = {}
): Promise<void> {
  const sql = db();
  await sql`
    insert into bookings
      (visitor_id, is_sample, customer_name, phone, notes, day, period, pets, ip_hash)
    values (
      ${visitorId}, ${options.isSample ?? false}, ${booking.customerName},
      ${booking.phone}, ${booking.notes}, ${booking.day}, ${booking.period},
      ${sql.json(booking.pets)}, ${options.ipHash ?? null}
    )
  `;
}

export async function hasTooManyRequests(ipHash: string): Promise<boolean> {
  const [{ count }] = await db()<{ count: number }[]>`
    select count(*)::int as count from bookings
    where ip_hash = ${ipHash} and created_at > now() - interval '1 hour'
  `;
  return count >= MAX_REQUESTS_PER_HOUR;
}

// The owner sees every real request. A demo visitor sees only their own rows.
function visibleTo(session: Session) {
  const sql = db();
  return session.role === "owner"
    ? sql`not is_sample`
    : sql`visitor_id = ${session.visitorId}`;
}

export async function listBookings(session: Session): Promise<Booking[]> {
  return db()<Booking[]>`
    select
      id,
      is_sample as "isSample",
      status,
      customer_name as "customerName",
      phone,
      notes,
      to_char(day, 'YYYY-MM-DD') as day,
      period,
      pets,
      created_at as "createdAt"
    from bookings
    where ${visibleTo(session)}
    order by is_sample, bookings.day, created_at
    limit 200
  `;
}

export async function updateStatus(
  session: Session,
  id: string,
  status: Status
): Promise<void> {
  await db()`
    update bookings set status = ${status}
    where id = ${id} and ${visibleTo(session)}
  `;
}

export async function addSamples(visitorId: string, lang: Lang): Promise<void> {
  const [existing] = await db()`
    select 1 from bookings where visitor_id = ${visitorId} and is_sample limit 1
  `;
  if (existing) return;

  const openDays = bookingDays(todayInMontreal()).filter((day) => !day.closed);
  await Promise.all(
    sampleBookings.map((sample, index) =>
      insertBooking(
        { ...sample, notes: sample.notes[lang], day: openDays[index * 2].iso },
        visitorId,
        { isSample: true }
      )
    )
  );
}

export async function deleteOldBookings(): Promise<void> {
  await db()`delete from bookings where created_at < now() - interval '30 days'`;
}
