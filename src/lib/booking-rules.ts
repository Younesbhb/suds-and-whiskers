// Rules shared by the booking form and the server, so both always agree.
export const MAX_PETS = 4;

export const maxLengths = {
  petName: 40,
  breed: 60,
  customerName: 80,
  notes: 500,
};

export const weightPattern = /^\d{1,3}([.,]\d{1,2})?$/;

// A string because the phone input's "pattern" attribute uses it too.
export const phonePattern = "[\\d\\s\\(\\)+.\\-]{7,25}";

export const periodIds = [
  "morning",
  "late-morning",
  "afternoon",
  "late-afternoon",
  "flexible",
] as const;

export type PeriodId = (typeof periodIds)[number];

const MONDAY = 1;

export type BookingDay = { iso: string; closed: boolean };

// The salon's date, whatever the visitor's or the server's time zone.
// The Swedish format happens to be YYYY-MM-DD.
export function todayInMontreal(now = new Date()): string {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Toronto",
  }).format(now);
}

export function isoToDate(iso: string): Date {
  return new Date(`${iso}T12:00:00Z`);
}

// From tomorrow to the end of next month.
export function bookingDays(todayIso: string): BookingDay[] {
  const today = isoToDate(todayIso);
  const last = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 2, 0, 12)
  );
  const days: BookingDay[] = [];
  const date = new Date(today);
  date.setUTCDate(date.getUTCDate() + 1);
  while (date <= last) {
    days.push({
      iso: date.toISOString().slice(0, 10),
      closed: date.getUTCDay() === MONDAY,
    });
    date.setUTCDate(date.getUTCDate() + 1);
  }
  return days;
}

export function isBookable(iso: string, todayIso: string): boolean {
  return bookingDays(todayIso).some((day) => day.iso === iso && !day.closed);
}
