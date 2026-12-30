import type { Metadata } from "next";
import { BookOrCall } from "@/components/site/book-or-call";
import { FaqList } from "@/components/site/faq-list";
import { FaqJsonLd } from "@/components/site/json-ld";
import { PageHero } from "@/components/site/page-hero";
import { PriceTable } from "@/components/site/price-table";
import { Section, SectionHeading } from "@/components/site/section";
import { getContent } from "@/content";
import { priceExtras, priceRows } from "@/content/business";
import { fill, formatPrice } from "@/lib/format";
import { getLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/pages";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/pricing">): Promise<Metadata> {
  return pageMetadata(await getLang(params), "pricing");
}

export default async function PricingPage({
  params,
}: PageProps<"/[lang]/pricing">) {
  const lang = await getLang(params);
  const { pricingPage: t, prices, faqs } = getContent(lang);
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <Section containerClassName="max-w-3xl">
        <PriceTable lang={lang} rows={priceRows} />
      </Section>

      <Section tinted containerClassName="max-w-3xl" className="py-20 md:py-24">
        <SectionHeading
          title={t.extrasTitle}
          lead={t.extrasLead}
          className="mb-8 md:mb-10"
        />
        <ul className="divide-y divide-border/70">
          {priceExtras.map((extra) => {
            const price = formatPrice(lang, extra.price);
            return (
              <li
                key={extra.id}
                className="flex items-center justify-between gap-6 py-4"
              >
                <span className="font-medium">{prices.extras[extra.id]}</span>
                <span className="font-heading text-lg font-bold whitespace-nowrap text-plum">
                  {extra.perMinute ? fill(prices.perMinute, { price }) : price}
                </span>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="questions" containerClassName="max-w-3xl">
        <FaqJsonLd items={faqs} />
        <SectionHeading
          title={t.faqTitle}
          lead={t.faqLead}
          className="mb-8 md:mb-10"
        />
        <FaqList items={faqs} />
        <BookOrCall lang={lang} className="mt-12" />
      </Section>
    </>
  );
}
