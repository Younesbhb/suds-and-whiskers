import type { Metadata } from "next";
import Link from "next/link";
import { CtaSection } from "@/components/home/cta-section";
import { ServicesJsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { ServiceRow } from "@/components/site/service-row";
import { getContent, getServices } from "@/content";
import { getLang } from "@/lib/i18n";
import { pageHref, pageMetadata } from "@/lib/pages";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/services">): Promise<Metadata> {
  return pageMetadata(await getLang(params), "services");
}

const linkClass =
  "font-semibold text-plum underline-offset-4 hover:underline";

export default async function ServicesPage({
  params,
}: PageProps<"/[lang]/services">) {
  const lang = await getLang(params);
  const { servicesPage: t } = getContent(lang);
  return (
    <>
      <ServicesJsonLd lang={lang} />
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <p className="mx-auto mt-6 max-w-3xl px-5 text-center text-[15px] text-muted-foreground md:px-8">
        {t.pagesIntro}{" "}
        <Link href={pageHref(lang, "dog")} className={linkClass}>
          {t.dogLink}
        </Link>{" "}
        {t.and}{" "}
        <Link href={pageHref(lang, "cat")} className={linkClass}>
          {t.catLink}
        </Link>
        .
      </p>

      <Section containerClassName="space-y-24 md:space-y-32">
        {getServices(lang).map((service, index) => (
          <ServiceRow
            key={service.slug}
            lang={lang}
            service={service}
            index={index}
          />
        ))}
      </Section>
      <CtaSection lang={lang} />
    </>
  );
}
