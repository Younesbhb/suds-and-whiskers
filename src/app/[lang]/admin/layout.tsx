import Link from "next/link";
import { Scissors } from "lucide-react";
import { LanguageLink } from "@/components/site/language-link";
import { getContent } from "@/content";
import { business } from "@/content/business";
import { getLang } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";

export default async function AdminLayout({
  children,
  params,
}: LayoutProps<"/[lang]/admin">) {
  const lang = await getLang(params);
  const { nav, admin: t } = getContent(lang);
  return (
    <>
      <header className="border-b border-border/70">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-5 md:px-8">
          <Link
            href={pageHref(lang, "home")}
            title={t.backToSite}
            className="flex min-h-11 items-center gap-2.5"
          >
            <span className="grid size-9 place-items-center rounded-full bg-plum text-paper">
              <Scissors className="size-4" aria-hidden />
            </span>
            <span className="font-heading text-xl font-bold">
              {business.name}
            </span>
          </Link>
          <LanguageLink
            lang={lang}
            label={nav.switchTo}
            short={nav.switchShort}
          />
        </div>
      </header>
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10 md:px-8 md:py-14">
        {children}
      </main>
    </>
  );
}
