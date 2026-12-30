import Link from "next/link";
import { FaqList } from "@/components/site/faq-list";
import { FaqJsonLd } from "@/components/site/json-ld";
import { Reveal } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { getContent } from "@/content";
import type { Lang } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";

export function FaqSection({ lang }: { lang: Lang }) {
  const content = getContent(lang);
  const t = content.home.faq;
  const faqs = content.faqs.slice(0, 4);
  return (
    <Section tinted id="questions" containerClassName="max-w-3xl">
      <FaqJsonLd items={faqs} />
      <Reveal>
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          className="mb-8 md:mb-10"
        />
      </Reveal>
      <FaqList items={faqs} />
      <p className="mt-8 text-center text-[15px]">
        <Link
          href={`${pageHref(lang, "pricing")}#questions`}
          className="font-semibold text-plum underline-offset-4 hover:underline"
        >
          {t.more}
        </Link>
      </p>
    </Section>
  );
}
