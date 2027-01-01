import type { Species } from "@/content/breeds";
import { serviceData, serviceSlugs, type ServiceSlug } from "@/content/business";
import { en, type Content } from "@/content/en";
import { fr } from "@/content/fr";
import { formatPrice } from "@/lib/format";
import type { Lang } from "@/lib/i18n";

const contents: Record<Lang, Content> = { en, fr };

export function getContent(lang: Lang): Content {
  return contents[lang];
}

export type Service = Content["services"][ServiceSlug] & {
  slug: ServiceSlug;
  image: string;
  priceFrom: string;
  species: readonly Species[];
};

export function getServices(lang: Lang): Service[] {
  return serviceSlugs.map((slug) => ({
    slug,
    image: serviceData[slug].image,
    priceFrom: formatPrice(lang, serviceData[slug].priceFrom),
    species: serviceData[slug].species,
    ...contents[lang].services[slug],
  }));
}
