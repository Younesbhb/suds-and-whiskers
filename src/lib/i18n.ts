import { notFound } from "next/navigation";

export const langs = ["en", "fr"] as const;

export type Lang = (typeof langs)[number];

export const dateLocales: Record<Lang, string> = { en: "en-CA", fr: "fr-CA" };

export function isLang(value: string): value is Lang {
  return langs.some((lang) => lang === value);
}

export async function getLang(params: Promise<{ lang: string }>): Promise<Lang> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return lang;
}
