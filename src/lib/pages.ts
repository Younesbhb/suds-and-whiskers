import type { Metadata } from "next";
import { getContent } from "@/content";
import type { Content } from "@/content/en";
import type { Lang } from "@/lib/i18n";

type PageKey = keyof Content["meta"];

const paths: Record<PageKey, string> = {
  home: "",
  services: "/services",
  pricing: "/pricing",
  gallery: "/gallery",
  about: "/about",
  contact: "/contact",
  book: "/book",
  dog: "/dog-grooming",
  cat: "/cat-grooming",
};

export const navKeys = [
  "services",
  "pricing",
  "gallery",
  "about",
  "contact",
] as const;

export function pageHref(lang: Lang, page: PageKey): string {
  return `/${lang}${paths[page]}`;
}

export function pageMetadata(lang: Lang, page: PageKey): Metadata {
  const { title, description } = getContent(lang).meta[page];
  return {
    title: page === "home" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: pageHref(lang, page),
      languages: {
        en: pageHref("en", page),
        fr: pageHref("fr", page),
        "x-default": pageHref("en", page),
      },
    },
  };
}
