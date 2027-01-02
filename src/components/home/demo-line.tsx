import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getContent } from "@/content";
import type { Lang } from "@/lib/i18n";

export function DemoLine({ lang }: { lang: Lang }) {
  const { label, link } = getContent(lang).home.demoLine;
  return (
    // Above the video, which grows past the top of its section on phones.
    <Link
      href={`/${lang}/admin/login`}
      className="group relative z-20 flex h-(--demo-line) items-center justify-center gap-1.5 bg-plum px-5 text-center text-sm leading-tight text-paper focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-paper"
    >
      <span>
        {label}{" "}
        <span className="font-semibold underline underline-offset-4">
          {link}
        </span>
      </span>
      <ArrowRight
        className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
        aria-hidden
      />
    </Link>
  );
}
