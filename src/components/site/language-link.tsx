"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// Same page, other language: only the first part of the address changes.
export function LanguageLink({
  lang,
  label,
  short,
  className,
}: {
  lang: Lang;
  label: string;
  short: string;
  className?: string;
}) {
  const pathname = usePathname();
  const other: Lang = lang === "en" ? "fr" : "en";
  return (
    <Link
      href={pathname.replace(/^\/[^/]+/, `/${other}`)}
      lang={other}
      hrefLang={other}
      aria-label={`${short} – ${label}`}
      title={label}
      className={cn(
        "grid size-11 place-items-center rounded-full text-[15px] font-semibold text-plum transition-colors hover:bg-mist",
        className
      )}
    >
      {short}
    </Link>
  );
}
