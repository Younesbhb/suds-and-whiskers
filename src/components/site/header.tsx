import Link from "next/link";
import { Phone, Scissors } from "lucide-react";
import { LanguageLink } from "@/components/site/language-link";
import { MobileMenu } from "@/components/site/mobile-menu";
import { buttonVariants } from "@/components/ui/button";
import { getContent } from "@/content";
import { business } from "@/content/business";
import type { Lang } from "@/lib/i18n";
import { navKeys, pageHref } from "@/lib/pages";
import { cn } from "@/lib/utils";

export function Header({ lang }: { lang: Lang }) {
  const { nav, actions } = getContent(lang);
  const links = navKeys.map((key) => ({
    href: pageHref(lang, key),
    label: nav[key],
  }));

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-[72px] md:px-8">
        <Link
          href={pageHref(lang, "home")}
          className="flex items-center gap-2.5"
          title={nav.home}
        >
          <span className="grid size-9 place-items-center rounded-full bg-plum text-paper">
            <Scissors className="size-4" aria-hidden />
          </span>
          <span className="leading-none">
            <span className="block font-heading text-xl font-bold whitespace-nowrap">
              {business.name}
            </span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {nav.tagline}
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label={nav.mainLabel}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-ink/80 transition-colors hover:text-plum"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 md:gap-3">
          <a
            href={business.phoneHref}
            className="hidden items-center gap-2 text-[15px] font-semibold whitespace-nowrap text-plum md:flex"
          >
            <Phone className="size-4" aria-hidden />
            {business.phone}
          </a>
          <LanguageLink
            lang={lang}
            label={nav.switchTo}
            short={nav.switchShort}
          />
          <Link
            href={pageHref(lang, "book")}
            className={cn(
              buttonVariants({ variant: "rose" }),
              "hidden md:inline-flex"
            )}
          >
            {actions.book}
          </Link>
          <MobileMenu
            links={links}
            bookHref={pageHref(lang, "book")}
            bookLabel={actions.book}
            labels={{
              title: nav.menuTitle,
              nav: nav.mobileLabel,
              open: nav.open,
              close: nav.close,
            }}
          />
        </div>
      </div>
    </header>
  );
}
