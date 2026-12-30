import { IntroSection } from "@/components/home/intro-section";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import { getContent } from "@/content";
import type { Lang } from "@/lib/i18n";

export function ScrollHero({ lang }: { lang: Lang }) {
  const { hero } = getContent(lang).home;
  return (
    <ScrollExpandMedia
      mediaType="video"
      mediaSrc="/videos/hero.mp4"
      mediaSrcMobile="/videos/hero-portrait.mp4"
      posterSrc="/images/hero-poster.jpg"
      posterSrcMobile="/images/hero-poster-portrait.jpg"
      bgImageSrc="/images/gallery-doodle-park.jpg"
      bgAlt={hero.bgAlt}
      title={hero.title}
      subtitle={hero.subtitle}
      scrollToExpand={hero.scroll}
    >
      <IntroSection lang={lang} />
    </ScrollExpandMedia>
  );
}
