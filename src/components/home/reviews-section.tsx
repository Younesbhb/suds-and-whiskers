import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { ReviewCard } from "@/components/site/review-card";
import { Section, SectionHeading } from "@/components/site/section";
import { getContent } from "@/content";
import { reviews } from "@/content/business";
import type { Lang } from "@/lib/i18n";

export function ReviewsSection({ lang }: { lang: Lang }) {
  const { reviews: t } = getContent(lang).home;
  return (
    <Section tinted id="reviews">
      <Reveal>
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      </Reveal>
      <RevealGroup className="grid gap-6 md:grid-cols-2">
        {reviews.map((review) => (
          <RevealItem key={review.id}>
            <ReviewCard lang={lang} review={review} />
          </RevealItem>
        ))}
      </RevealGroup>
      <p className="mt-10 text-center text-[15px] text-muted-foreground">
        {t.note}
      </p>
    </Section>
  );
}
