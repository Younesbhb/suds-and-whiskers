import { CalendarDays, Cat, Check, Dog, Phone, Undo2, X } from "lucide-react";
import { setStatus } from "@/actions/admin";
import { SubmitButton } from "@/components/submit-button";
import { getContent } from "@/content";
import { breedName } from "@/content/breeds";
import { sampleNotes } from "@/content/sample-bookings";
import { isoToDate } from "@/lib/booking-rules";
import type { Booking } from "@/lib/bookings";
import { dateLocales, type Lang } from "@/lib/i18n";

export function BookingCard({
  lang,
  booking,
}: {
  lang: Lang;
  booking: Booking;
}) {
  const { admin: t, booking: words, services, periods } = getContent(lang);
  const locale = dateLocales[lang];
  const day = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(isoToDate(booking.day));
  const received = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/Toronto",
  })
    .format(booking.createdAt)
    .replace(/\s/g, "\u00a0");
  const period = periods[booking.period];
  const notes = booking.isSample
    ? sampleNotes(booking.customerName, lang)
    : booking.notes;

  return (
    <div className="rounded-2xl border border-border bg-card p-5 md:p-6">
      {/* On phones, the name only shares its line with the short "Received". */}
      <div className="flex items-end justify-between gap-3">
        <h2 className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xl font-bold break-words">
          {booking.customerName}
          {booking.isSample && (
            <span className="rounded-full bg-mist px-2.5 py-0.5 font-sans text-xs font-semibold tracking-normal text-plum">
              {t.sample}
            </span>
          )}
        </h2>
        <span
          className="shrink-0 pb-1 text-sm text-muted-foreground"
          aria-hidden
        >
          {t.received}
          <span className="hidden sm:inline"> {received}</span>
        </span>
      </div>
      <div className="flex items-start justify-between gap-3">
        <a
          href={`tel:${booking.phone.replace(/[^\d+]/g, "")}`}
          className="-my-1.5 inline-flex min-h-11 min-w-0 items-center gap-2 font-semibold text-plum hover:underline"
        >
          <Phone className="size-4 shrink-0" aria-hidden />
          {booking.phone}
        </a>
        <p className="-mt-1 shrink-0 text-sm text-muted-foreground sm:sr-only">
          <span className="sr-only">{t.received} </span>
          {received}
        </p>
      </div>

      <p className="mt-2 flex items-start gap-2">
        <CalendarDays className="mt-1 size-4 shrink-0 text-plum" aria-hidden />
        <span>
          <span className="inline-block font-semibold first-letter:uppercase">{day}</span>
          {" · "}
          {period.label}{" "}
          <span className="whitespace-nowrap">({period.hint})</span>
        </span>
      </p>

      <ul className="mt-4 space-y-2">
        {booking.pets.map((pet, index) => {
          const Icon = pet.species === "dog" ? Dog : Cat;
          const breed = breedName(pet.species, pet.breed, lang);
          const details = [
            words[pet.species],
            breed,
            `${pet.weight} ${pet.weightUnit}`,
          ]
            .filter(Boolean)
            .join(", ");
          return (
            <li key={index} className="flex items-start gap-2 text-[15px]">
              <Icon className="mt-1 size-4 shrink-0 text-plum" aria-hidden />
              <span className="min-w-0 break-words">
                <span className="font-semibold">{pet.name}</span>{" "}
                <span className="text-muted-foreground">({details})</span>
                <br />
                {pet.services.map((slug) => services[slug].name).join(" + ")}
              </span>
            </li>
          );
        })}
      </ul>

      {notes && (
        <p className="mt-4 rounded-xl bg-mist/60 px-4 py-3 text-[15px] break-words whitespace-pre-line">
          {notes}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        {booking.status === "pending" ? (
          <>
            <form action={setStatus.bind(null, booking.id, "accepted")}>
              <SubmitButton pendingLabel={t.saving}>
                <Check /> {t.accept}
              </SubmitButton>
            </form>
            <form action={setStatus.bind(null, booking.id, "declined")}>
              <SubmitButton variant="outline" pendingLabel={t.saving}>
                <X /> {t.decline}
              </SubmitButton>
            </form>
          </>
        ) : (
          <form action={setStatus.bind(null, booking.id, "pending")}>
            <SubmitButton variant="outline" pendingLabel={t.saving}>
              <Undo2 /> {t.undo}
            </SubmitButton>
          </form>
        )}
      </div>
    </div>
  );
}
