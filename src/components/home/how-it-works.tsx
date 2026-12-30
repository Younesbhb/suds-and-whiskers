import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { getContent } from "@/content";
import type { Lang } from "@/lib/i18n";

export function HowItWorks({ lang }: { lang: Lang }) {
  const { how: t } = getContent(lang).home;
  return (
    <Section id="how-it-works">
      <Reveal>
        <SectionHeading eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      </Reveal>
      <RevealGroup className="grid gap-10 md:grid-cols-3 md:gap-8">
        {t.steps.map((step, index) => (
          <RevealItem key={step.title}>
            <span className="grid size-12 place-items-center rounded-full bg-plum font-heading text-lg font-bold text-paper">
              {index + 1}
            </span>
            <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              {step.text}
            </p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
