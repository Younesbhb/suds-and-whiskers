import "server-only";
import { Resend } from "resend";
import { getContent } from "@/content";
import { breedName } from "@/content/breeds";
import { business, siteUrl } from "@/content/business";
import { isoToDate } from "@/lib/booking-rules";
import type { NewBooking } from "@/lib/booking-schema";

const dayFormatter = new Intl.DateTimeFormat("en-CA", {
  weekday: "long",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export async function sendNewBookingEmail(booking: NewBooking): Promise<void> {
  const { RESEND_API_KEY, OWNER_EMAIL } = process.env;
  if (!RESEND_API_KEY || !OWNER_EMAIL) {
    console.warn("Email not sent: RESEND_API_KEY or OWNER_EMAIL is missing.");
    return;
  }

  const { booking: words, services, periods } = getContent("en");
  const period = periods[booking.period];
  const day = dayFormatter.format(isoToDate(booking.day));
  const pets = booking.pets.map((pet) => {
    const details = [
      words[pet.species],
      breedName(pet.species, pet.breed, "en"),
      `${pet.weight} ${pet.weightUnit}`,
    ].filter(Boolean);
    const wanted = pet.services.map((slug) => services[slug].name);
    return `- ${pet.name} (${details.join(", ")}): ${wanted.join(" + ")}`;
  });

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    // Resend's shared test address. It only delivers to the account's own email,
    // which is all this demo needs.
    from: `${business.name} <onboarding@resend.dev>`,
    to: OWNER_EMAIL,
    subject: `New booking request from ${booking.customerName}`,
    text: [
      `${booking.customerName}, ${booking.phone}`,
      `${day}, ${period.label.toLowerCase()} (${period.hint})`,
      "",
      ...pets,
      ...(booking.notes ? ["", `Notes: ${booking.notes}`] : []),
      "",
      `Accept or decline: ${siteUrl}/en/admin`,
    ].join("\n"),
  });
  if (error) console.error("New booking email failed:", error);
}
