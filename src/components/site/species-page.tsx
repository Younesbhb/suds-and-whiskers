import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { BeforeAfterSlider } from "@/components/site/before-after-slider";
import { BookOrCall } from "@/components/site/book-or-call";
import { FaqList } from "@/components/site/faq-list";
import { PageHero } from "@/components/site/page-hero";
import { PriceTable } from "@/components/site/price-table";
import { ReviewCard } from "@/components/site/review-card";
import { Section, SectionHeading } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { getContent } from "@/content";
import type { Species } from "@/content/breeds";
import { galleryPairs, priceRows, reviews } from "@/content/business";
import type { Lang } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";

export function SpeciesPage({
  lang,
  species,
  icons,
  faqIds,
}: {
  lang: Lang;
  species: Species;
  icons: LucideIcon[];
  faqIds: string[];
}) {
  const content = getContent(lang);
  const t = species === "dog" ? content.dogPage : content.catPage;
  const rows = priceRows.filter((row) => (row.id === "cat") === (species === "cat"));
  const faqs = content.faqs.filter((faq) => faqIds.includes(faq.id));

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <Section className="pt-16 md:pt-20">
        <div className="mx-auto max-w-3xl space-y-5 text-[17px] leading-relaxed text-ink/90">
          {t.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {t.perks.map((perk, index) => {
            const Icon = icons[index];
            return (
              <div key={perk.title}>
                <span className="grid size-12 place-items-center rounded-full bg-mist">
                  <Icon className="size-5 text-plum" aria-hidden />
                </span>
                <h2 className="mt-4 text-lg font-bold">{perk.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                  {perk.text}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section tinted>
        <SectionHeading
          eyebrow={t.pricesEyebrow}
          title={t.pricesTitle}
          lead={t.pricesLead}
        />
        <div className="mx-auto max-w-3xl">
          <PriceTable lang={lang} rows={rows} />
          <div className="mt-8 text-center">
            <Link
              href={pageHref(lang, "pricing")}
              className={buttonVariants({ variant: "outline" })}
            >
              {content.actions.allPrices}
            </Link>
          </div>
        </div>
      </Section>

      <Section>
        {species === "dog" ? (
          <>
            <SectionHeading
              eyebrow={content.dogPage.exampleEyebrow}
              title={content.dogPage.exampleTitle}
              lead={content.dogPage.exampleLead}
            />
            <BeforeAfterSlider
              beforeSrc={galleryPairs[0].before}
              beforeAlt={content.photos.doodle.before}
              afterSrc={galleryPairs[0].after}
              afterAlt={content.photos.doodle.after}
              labels={content.slider}
              className="mx-auto aspect-[4/3] max-w-3xl md:aspect-[16/10]"
              sizes="(min-width: 768px) 48rem, 100vw"
            />
            <p className="mt-3 text-center text-sm text-muted-foreground">
              {content.galleryPage.photoNote}
            </p>
          </>
        ) : (
          <SectionHeading
            eyebrow={content.home.reviews.eyebrow}
            title={content.catPage.reviewsTitle}
          />
        )}
        <div className="mx-auto mt-14 grid max-w-4xl gap-6 first:mt-0 md:grid-cols-2">
          {reviews
            .filter((review) => review.species === species)
            .map((review) => (
              <ReviewCard key={review.id} lang={lang} review={review} tinted />
            ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          {content.home.reviews.note}
        </p>
        {species === "cat" && (
          <div className="relative mx-auto mt-14 aspect-[16/10] max-w-3xl overflow-hidden rounded-2xl bg-mist">
            <Image
              src="/images/gallery-cat.jpg"
              alt={content.snapshots.cat}
              fill
              sizes="(min-width: 768px) 48rem, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </Section>

      <Section tinted containerClassName="max-w-3xl" className="py-20 md:py-24">
        <SectionHeading title={t.faqTitle} className="mb-8 md:mb-10" />
        <FaqList items={faqs} />
      </Section>

      <section className="bg-plum py-20 text-paper md:py-24">
        <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
          <h2 className="text-3xl font-bold leading-[1.1] text-balance md:text-4xl">
            {t.ctaTitle}
          </h2>
          <BookOrCall
            lang={lang}
            label={t.ctaButton}
            service={species === "cat" ? "cat-grooming" : undefined}
            onDark
            className="mt-8"
          />
        </div>
      </section>
    </>
  );
}
