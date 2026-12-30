import Link from "next/link";
import { BeforeAfterSlider } from "@/components/site/before-after-slider";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { buttonVariants } from "@/components/ui/button";
import { getContent } from "@/content";
import { galleryPairs } from "@/content/business";
import type { Lang } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";

export function GalleryPreview({ lang }: { lang: Lang }) {
  const content = getContent(lang);
  const t = content.home.gallery;
  return (
    <section className="bg-plum py-24 text-paper md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-rose">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-[1.1] text-balance md:text-[40px]">
            {t.title}
          </h2>
          <p className="mt-4 text-lg text-paper/70 text-pretty">{t.lead}</p>
        </Reveal>

        <RevealGroup className="grid gap-10 md:grid-cols-2 md:gap-8">
          {galleryPairs.slice(1).map((pair) => {
            const photo = content.photos[pair.id];
            return (
              <RevealItem key={pair.id}>
                <figure>
                  <BeforeAfterSlider
                    beforeSrc={pair.before}
                    beforeAlt={photo.before}
                    afterSrc={pair.after}
                    afterAlt={photo.after}
                    labels={content.slider}
                    className="aspect-[4/5]"
                    sizes="(min-width: 768px) 34rem, 100vw"
                  />
                  <figcaption className="mt-3 text-center text-sm text-paper/70">
                    {photo.name} · {photo.caption}
                  </figcaption>
                </figure>
              </RevealItem>
            );
          })}
        </RevealGroup>
        <p className="mt-6 text-center text-sm text-paper/70">
          {content.galleryPage.photoNote}
        </p>

        <Reveal className="mt-12 text-center">
          <Link
            href={pageHref(lang, "gallery")}
            className={buttonVariants({ variant: "outline-light", size: "lg" })}
          >
            {t.more}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
