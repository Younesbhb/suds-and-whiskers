import { Check, PawPrint } from "lucide-react";
import { BeforeAfterSlider } from "@/components/site/before-after-slider";
import { BookOrCall } from "@/components/site/book-or-call";
import { getContent } from "@/content";
import { galleryPairs } from "@/content/business";
import type { Lang } from "@/lib/i18n";

export function IntroSection({ lang }: { lang: Lang }) {
  const content = getContent(lang);
  const t = content.home.intro;
  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <p className="flex w-fit items-center gap-2 rounded-full bg-mist px-4 py-1.5 text-sm font-semibold text-plum">
          <PawPrint className="size-4 fill-rose text-rose" aria-hidden />
          {t.badge}
        </p>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground text-pretty">
          {t.text}
        </p>
        <BookOrCall lang={lang} align="left" className="mt-8" />
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5">
          {t.points.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2 text-[15px] font-medium text-ink/80"
            >
              <Check className="size-4 shrink-0 text-plum" aria-hidden />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <BeforeAfterSlider
          beforeSrc={galleryPairs[0].before}
          beforeAlt={content.photos.doodle.before}
          afterSrc={galleryPairs[0].after}
          afterAlt={content.photos.doodle.after}
          labels={content.slider}
          className="aspect-square shadow-xl shadow-plum/10 lg:aspect-[4/5]"
        />
        <p className="mt-3 text-center text-sm text-muted-foreground">
          {t.sliderCaption}
        </p>
      </div>
    </div>
  );
}
