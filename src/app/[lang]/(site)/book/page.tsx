import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { BookingCalendar } from "@/components/site/booking-calendar";
import { HoursList } from "@/components/site/hours-list";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { getContent, getServices } from "@/content";
import { getBreeds } from "@/content/breeds";
import { business } from "@/content/business";
import { getLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/pages";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/book">): Promise<Metadata> {
  return pageMetadata(await getLang(params), "book");
}

export default async function BookPage({ params }: PageProps<"/[lang]/book">) {
  const lang = await getLang(params);
  const content = getContent(lang);
  const t = content.bookPage;
  return (
    <>
      <PageHero compact title={t.title} lead={t.lead} />

      <Section
        className="py-10 md:py-16"
        containerClassName="grid max-w-5xl gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-16"
      >
        <BookingCalendar
          lang={lang}
          t={content.booking}
          periods={content.periods}
          services={getServices(lang)}
          breeds={getBreeds(lang)}
        />

        <aside className="space-y-8 lg:pt-2">
          <div className="rounded-2xl bg-mist/60 p-6">
            <h2 className="text-lg font-bold">{t.phoneTitle}</h2>
            <p className="mt-2 text-[15px] text-muted-foreground">
              {t.phoneText}
            </p>
            <a
              href={business.phoneHref}
              className={`${buttonVariants({ variant: "default" })} mt-4 w-full`}
            >
              <Phone /> {business.phone}
            </a>
          </div>

          <div>
            <h2 className="text-lg font-bold">{t.stepsTitle}</h2>
            <ol className="mt-4 space-y-4">
              {t.steps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-plum font-heading text-sm font-bold text-paper">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-[15px] text-ink/85">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-lg font-bold">{content.hoursTitle}</h2>
            <HoursList
              rows={content.hours}
              className="mt-3 max-w-xs text-[15px]"
            />
          </div>
        </aside>
      </Section>
    </>
  );
}
