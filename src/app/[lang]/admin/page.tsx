import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { signOut } from "@/actions/admin";
import { BookingCard } from "@/components/admin/booking-card";
import { SubmitButton } from "@/components/admin/submit-button";
import { getContent } from "@/content";
import { listBookings, statuses } from "@/lib/bookings";
import { getLang } from "@/lib/i18n";
import { getSession } from "@/lib/session";
import { cn } from "@/lib/utils";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/admin">): Promise<Metadata> {
  return { title: getContent(await getLang(params)).admin.title };
}

export default async function AdminPage({
  params,
  searchParams,
}: PageProps<"/[lang]/admin">) {
  const lang = await getLang(params);
  const session = await getSession();
  if (!session) redirect(`/${lang}/admin/login`);

  const { status: wanted } = await searchParams;
  const status = statuses.find((item) => item === wanted) ?? "pending";
  const bookings = await listBookings(session);
  const shown = bookings.filter((booking) => booking.status === status);
  const { admin: t } = getContent(lang);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold leading-[1.1] md:text-4xl">
          {t.title}
        </h1>
        <form action={signOut.bind(null, lang)}>
          <SubmitButton variant="outline" pendingLabel={t.signOut}>
            {t.signOut}
          </SubmitButton>
        </form>
      </div>

      {session.role === "demo" && (
        <p className="mt-5 rounded-2xl bg-mist px-5 py-4 text-[15px] text-pretty">
          {t.demoBanner}
        </p>
      )}

      <nav
        aria-label={t.tabsLabel}
        className="mt-8 grid grid-cols-3 gap-1 rounded-full bg-mist p-1"
      >
        {statuses.map((item) => {
          const current = item === status;
          const count = bookings.filter((b) => b.status === item).length;
          return (
            <Link
              key={item}
              href={`/${lang}/admin?status=${item}`}
              aria-current={current ? "page" : undefined}
              className={cn(
                "flex h-11 items-center justify-center gap-1.5 rounded-full text-[15px] font-semibold transition-colors",
                current ? "bg-plum text-paper" : "text-ink/75 hover:text-plum"
              )}
            >
              {t.tabs[item]} <span className="tabular-nums">({count})</span>
            </Link>
          );
        })}
      </nav>

      {shown.length > 0 ? (
        <ul className="mt-6 space-y-4">
          {shown.map((booking) => (
            <BookingCard key={booking.id} lang={lang} booking={booking} />
          ))}
        </ul>
      ) : (
        <p className="py-16 text-center text-muted-foreground">
          {t.empty[status]}
        </p>
      )}
    </>
  );
}
