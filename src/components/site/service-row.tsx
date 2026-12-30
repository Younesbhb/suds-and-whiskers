import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, RevealList, RevealListItem } from "@/components/site/reveal";
import { buttonVariants } from "@/components/ui/button";
import { getContent, type Service } from "@/content";
import { fill } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";

export function ServiceRow({
  lang,
  service,
  index,
}: {
  lang: Lang;
  service: Service;
  index: number;
}) {
  const { serviceRow: t } = getContent(lang);
  const imageOnRight = index % 2 === 1;

  return (
    <div
      id={service.slug}
      className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16"
    >
      <div
        className={`group relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist ${
          imageOnRight ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={service.image}
          alt={service.alt}
          fill
          sizes="(min-width: 1024px) 34rem, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div>
        <h2 className="text-3xl font-bold leading-[1.1] md:text-4xl">
          {service.name}
        </h2>

        <Reveal className="mt-4" distance={32}>
          <p className="text-lg text-muted-foreground text-pretty">
            {service.description}
          </p>
        </Reveal>

        <RevealList className="mt-6 space-y-2.5">
          {service.includes.map((item) => (
            <RevealListItem key={item} className="flex items-start gap-3">
              <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-mist">
                <Check className="size-3.5 text-plum" aria-hidden />
              </span>
              <span className="text-[15px] font-medium text-ink/85">{item}</span>
            </RevealListItem>
          ))}
        </RevealList>

        <p className="mt-8 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-heading text-2xl font-bold text-plum">
            {fill(t.from, { price: service.priceFrom })}
          </span>
          <span className="text-[15px] text-muted-foreground">
            {service.priceNote}
          </span>
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link
            href={`${pageHref(lang, "book")}?service=${service.slug}`}
            className={buttonVariants({ variant: "rose" })}
          >
            {t.book}
          </Link>
          <Link
            href={pageHref(lang, "pricing")}
            className="inline-flex h-11 items-center gap-1 font-semibold text-plum underline-offset-4 hover:underline"
          >
            {t.prices}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
