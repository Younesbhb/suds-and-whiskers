import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { AddressLines } from "@/components/site/address-lines";
import { HoursList } from "@/components/site/hours-list";
import { MapEmbed } from "@/components/site/map-embed";
import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { getContent } from "@/content";
import { business, directionsUrl } from "@/content/business";
import type { Lang } from "@/lib/i18n";

export function VisitSection({ lang }: { lang: Lang }) {
  const content = getContent(lang);
  const t = content.home.visit;
  return (
    <Section id="find-us">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-plum">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-[1.1] text-balance md:text-[40px]">
            {t.title}
          </h2>
          <ul className="mt-7 space-y-4 text-[16px]">
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-plum" aria-hidden />
              <span>
                <AddressLines />
              </span>
            </li>
            <li>
              <a
                href={business.phoneHref}
                className="-my-2.5 flex items-center gap-3 py-2.5 font-semibold text-plum hover:underline"
              >
                <Phone className="size-5 shrink-0" aria-hidden />
                {business.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${business.email}`}
                className="-my-2.5 flex items-center gap-3 py-2.5 break-all hover:underline"
              >
                <Mail className="size-5 shrink-0 text-plum" aria-hidden />
                {business.email}
              </a>
            </li>
          </ul>

          <HoursList rows={content.hours} className="mt-8 max-w-sm" />

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonVariants({ variant: "outline" })} mt-8`}
          >
            {content.actions.directions} <ExternalLink aria-hidden />
          </a>
        </Reveal>

        <Reveal delay={0.35}>
          <MapEmbed lang={lang} className="min-h-[360px]" />
        </Reveal>
      </div>
    </Section>
  );
}
