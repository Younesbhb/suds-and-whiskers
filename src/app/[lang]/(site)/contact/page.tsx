import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { AddressLines } from "@/components/site/address-lines";
import { HoursList } from "@/components/site/hours-list";
import { MapEmbed } from "@/components/site/map-embed";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { getContent } from "@/content";
import { business, directionsUrl } from "@/content/business";
import { getLang } from "@/lib/i18n";
import { pageHref, pageMetadata } from "@/lib/pages";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/contact">): Promise<Metadata> {
  return pageMetadata(await getLang(params), "contact");
}

function ContactItem({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist">
        <Icon className="size-5 text-plum" aria-hidden />
      </span>
      <div className="w-full max-w-xs">
        <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        {children}
      </div>
    </li>
  );
}

export default async function ContactPage({
  params,
}: PageProps<"/[lang]/contact">) {
  const lang = await getLang(params);
  const content = getContent(lang);
  const t = content.contactPage;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <ul className="space-y-6">
              <ContactItem icon={Phone} label={t.phone}>
                <a
                  href={business.phoneHref}
                  className="-my-2 inline-block py-2 text-xl font-bold text-plum hover:underline"
                >
                  {business.phone}
                </a>
              </ContactItem>
              <ContactItem icon={Mail} label={t.email}>
                <a
                  href={`mailto:${business.email}`}
                  className="-my-2 inline-block py-2 text-lg font-semibold break-all hover:underline"
                >
                  {business.email}
                </a>
              </ContactItem>
              <ContactItem icon={MapPin} label={t.address}>
                <p className="text-lg font-semibold">
                  <AddressLines />
                </p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-plum hover:underline"
                >
                  {content.actions.directions}
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              </ContactItem>
              <ContactItem icon={Clock} label={content.hoursTitle}>
                <HoursList rows={content.hours} className="mt-2" />
                <p className="mt-2 text-sm text-muted-foreground">
                  {content.byAppointment}
                </p>
              </ContactItem>
            </ul>

            <div className="mt-10 rounded-2xl bg-mist/60 p-6">
              <h2 className="text-lg font-bold">{t.gettingHere}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                {t.gettingHereText}
              </p>
            </div>

            <Link
              href={pageHref(lang, "book")}
              className={`${buttonVariants({ variant: "rose", size: "lg" })} mt-8`}
            >
              <CalendarCheck /> {content.actions.bookOnline}
            </Link>
          </div>

          <MapEmbed lang={lang} className="min-h-[420px]" />
        </div>
      </Section>
    </>
  );
}
