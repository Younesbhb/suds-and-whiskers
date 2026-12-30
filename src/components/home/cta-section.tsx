import { BookOrCall } from "@/components/site/book-or-call";
import { Reveal } from "@/components/site/reveal";
import { getContent } from "@/content";
import type { Lang } from "@/lib/i18n";

export function CtaSection({ lang }: { lang: Lang }) {
  const { cta: t } = getContent(lang).home;
  return (
    <section className="bg-plum py-24 text-paper md:py-32">
      <Reveal className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <h2 className="text-3xl font-bold leading-[1.1] text-balance md:text-[44px]">
          {t.title}
        </h2>
        <p className="mt-4 text-lg text-paper/70 text-pretty">{t.text}</p>
        <BookOrCall lang={lang} onDark className="mt-9" />
      </Reveal>
    </section>
  );
}
