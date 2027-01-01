import { dateLocales, type Lang } from "@/lib/i18n";

export function formatPrice(lang: Lang, amount: number): string {
  return new Intl.NumberFormat(dateLocales[lang], {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(amount);
}

// Client components can't receive functions as props, so translated sentences
// use placeholders: fill("Services for {name}", { name: "Maya" }).
export function fill(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}

export function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}
