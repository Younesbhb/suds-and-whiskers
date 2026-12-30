import type { Metadata } from "next";
import Image from "next/image";
import { Camera, Cat, HeartHandshake } from "lucide-react";
import { CtaSection } from "@/components/home/cta-section";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { getContent } from "@/content";
import { getLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/pages";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/about">): Promise<Metadata> {
  return pageMetadata(await getLang(params), "about");
}

const valueIcons = [HeartHandshake, Cat, Camera];

export default async function AboutPage({
  params,
}: PageProps<"/[lang]/about">) {
  const lang = await getLang(params);
  const { aboutPage: t } = getContent(lang);
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-mist">
            <Image
              src="/images/drying.jpg"
              alt={t.photoAlt}
              fill
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-5 text-[17px] leading-relaxed text-ink/90">
            {t.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section tinted>
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {t.values.map((value, index) => {
            const Icon = valueIcons[index];
            return (
              <div key={value.title}>
                <span className="grid size-12 place-items-center rounded-full bg-plum text-paper">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h2 className="mt-5 text-xl font-bold">{value.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  {value.text}
                </p>
              </div>
            );
          })}
        </div>
        <p className="mt-14 rounded-2xl bg-plum px-6 py-5 text-center text-[15px] font-medium text-paper md:text-base">
          {t.banner}
        </p>
      </Section>

      <CtaSection lang={lang} />
    </>
  );
}
