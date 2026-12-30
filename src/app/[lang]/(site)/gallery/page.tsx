import type { Metadata } from "next";
import Image from "next/image";
import { CtaSection } from "@/components/home/cta-section";
import { BeforeAfterSlider } from "@/components/site/before-after-slider";
import { PageHero } from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { getContent } from "@/content";
import { galleryPairs, snapshots } from "@/content/business";
import { getLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/pages";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/gallery">): Promise<Metadata> {
  return pageMetadata(await getLang(params), "gallery");
}

export default async function GalleryPage({
  params,
}: PageProps<"/[lang]/gallery">) {
  const lang = await getLang(params);
  const content = getContent(lang);
  const t = content.galleryPage;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />

      <Section containerClassName="space-y-14">
        {galleryPairs.map((pair) => {
          const photo = content.photos[pair.id];
          return (
            <figure key={pair.id}>
              <BeforeAfterSlider
                beforeSrc={pair.before}
                beforeAlt={photo.before}
                afterSrc={pair.after}
                afterAlt={photo.after}
                labels={content.slider}
                className="mx-auto aspect-[4/3] max-w-3xl md:aspect-[16/10]"
                sizes="(min-width: 768px) 48rem, 100vw"
              />
              <figcaption className="mt-3 text-center text-sm text-muted-foreground">
                <span className="font-semibold text-ink">{photo.name}</span>
                {" · "}
                {photo.caption}
              </figcaption>
            </figure>
          );
        })}
        <p className="text-center text-sm text-muted-foreground">
          {t.photoNote}
        </p>
      </Section>

      <Section tinted>
        <SectionHeading title={t.snapshotsTitle} lead={t.snapshotsLead} />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
          {snapshots.map((photo) => (
            <div
              key={photo.id}
              className="relative aspect-square overflow-hidden rounded-2xl bg-mist"
            >
              <Image
                src={photo.src}
                alt={content.snapshots[photo.id]}
                fill
                sizes="(min-width: 768px) 22rem, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </Section>

      <CtaSection lang={lang} />
    </>
  );
}
