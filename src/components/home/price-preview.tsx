import Link from "next/link";
import { PriceTable } from "@/components/site/price-table";
import { Reveal } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { getContent } from "@/content";
import { priceRows } from "@/content/business";
import type { Lang } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";

export function PricePreview({ lang }: { lang: Lang }) {
  const { prices: t } = getContent(lang).home;
  return (
    <Section tinted id="pricing">
      <Reveal>
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      </Reveal>
      <Reveal delay={0.25} className="mx-auto max-w-3xl">
        <PriceTable lang={lang} rows={priceRows} />
        <div className="mt-10 text-center">
          <Link
            href={pageHref(lang, "pricing")}
            className={buttonVariants({ size: "lg" })}
          >
            {t.more}
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
