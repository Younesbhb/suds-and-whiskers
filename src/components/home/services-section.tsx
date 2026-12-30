import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { getContent, getServices } from "@/content";
import { fill } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";

export function ServicesSection({ lang }: { lang: Lang }) {
  const content = getContent(lang);
  return (
    <Section id="services">
      <Reveal>
        <SectionHeading {...content.home.services} />
      </Reveal>
      <RevealGroup className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {getServices(lang).map((service) => (
          <RevealItem key={service.slug}>
            <Link
              href={`${pageHref(lang, "services")}#${service.slug}`}
              className="group block transition-transform duration-300 motion-safe:hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(min-width: 1024px) 16rem, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-5 text-xl font-bold">{service.name}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">
                {service.short}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-plum">
                {fill(content.serviceRow.details, { name: service.name })}
                <ArrowRight
                  className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
