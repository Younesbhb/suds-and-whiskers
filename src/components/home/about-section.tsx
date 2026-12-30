import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { buttonVariants } from "@/components/ui/button";
import { getContent } from "@/content";
import type { Lang } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";

export function AboutSection({ lang }: { lang: Lang }) {
  const { about: t } = getContent(lang).home;
  return (
    <Section id="about">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-mist">
            <Image
              src="/images/groomer.jpg"
              alt={t.photoAlt}
              fill
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover"
            />
          </div>
          <Reveal pop delay={0.8} className="absolute bottom-4 left-4">
            <p className="rounded-full bg-paper px-4 py-2 text-sm font-semibold text-plum shadow-md">
              {t.badge}
            </p>
          </Reveal>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-plum">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-[1.1] text-balance md:text-[40px]">
            {t.title}
          </h2>
          <p className="mt-5 text-lg text-muted-foreground text-pretty">
            {t.text}
          </p>
          <ul className="mt-6 space-y-3">
            {t.promises.map((promise) => (
              <li key={promise} className="flex items-start gap-3">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-mist">
                  <Check className="size-3.5 text-plum" aria-hidden />
                </span>
                <span className="text-[15px] font-medium text-ink/85">
                  {promise}
                </span>
              </li>
            ))}
          </ul>
          <Link
            href={pageHref(lang, "about")}
            className={`${buttonVariants({ variant: "outline" })} mt-8`}
          >
            {t.more}
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
