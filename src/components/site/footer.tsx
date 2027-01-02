import type { ReactNode } from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Scissors } from "lucide-react";
import { AddressLines } from "@/components/site/address-lines";
import { getContent } from "@/content";
import { business } from "@/content/business";
import type { Lang } from "@/lib/i18n";
import { navKeys, pageHref } from "@/lib/pages";

function FooterTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-paper/60">
      {children}
    </h2>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const { footer: t, nav, actions, hours, hoursTitle, byAppointment } =
    getContent(lang);
  const links = [
    ...navKeys.map((key) => ({ href: pageHref(lang, key), label: nav[key] })),
    { href: pageHref(lang, "book"), label: actions.bookOnline },
    { href: pageHref(lang, "dog"), label: t.dog },
    { href: pageHref(lang, "cat"), label: t.cat },
    { href: `/${lang}/admin/login`, label: t.owner },
  ];

  return (
    <footer className="bg-plum text-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-full bg-paper text-plum">
                <Scissors className="size-4" aria-hidden />
              </span>
              <span className="font-heading text-xl font-bold">
                {business.name}
              </span>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-paper/75">
              {t.text}
            </p>
          </div>

          <div>
            <FooterTitle>{t.contact}</FooterTitle>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li className="flex gap-2.5">
                <MapPin className="mt-1 size-4 shrink-0 text-rose" aria-hidden />
                <span>
                  <AddressLines />
                </span>
              </li>
              <li>
                <a
                  href={business.phoneHref}
                  className="-my-1.5 flex items-center gap-2.5 py-1.5 font-semibold hover:underline"
                >
                  <Phone className="size-4 shrink-0 text-rose" aria-hidden />
                  {business.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  className="-my-1.5 flex items-center gap-2.5 py-1.5 break-all hover:underline"
                >
                  <Mail className="size-4 shrink-0 text-rose" aria-hidden />
                  {business.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <FooterTitle>{hoursTitle}</FooterTitle>
            <ul className="mt-4 space-y-1.5 text-[15px]">
              {hours.map((row) => (
                <li key={row.day} className="flex justify-between gap-6">
                  <span className="text-paper/75">{row.day}</span>
                  <span
                    className={row.closed ? "text-paper/75" : "font-medium"}
                  >
                    {row.value}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-center gap-2 text-sm text-paper/75">
              <Clock className="size-3.5 shrink-0" aria-hidden />
              {byAppointment}
            </p>
          </div>

          <div>
            <FooterTitle>{t.explore}</FooterTitle>
            <ul className="mt-4 space-y-2 text-[15px]">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-1 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-paper/15 pt-6 text-sm text-pretty text-paper/75">
          {t.fictional}
        </p>
      </div>
    </footer>
  );
}
