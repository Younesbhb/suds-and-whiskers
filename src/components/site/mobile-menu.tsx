"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Phone } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { business } from "@/content/business";
import { cn } from "@/lib/utils";

const barClass =
  "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-500";

export function MobileMenu({
  links,
  bookHref,
  bookLabel,
  labels,
}: {
  links: { href: string; label: string }[];
  bookHref: string;
  bookLabel: string;
  labels: { title: string; nav: string; open: string; close: string };
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="relative lg:hidden"
            aria-label={open ? labels.close : labels.open}
          />
        }
      >
        <span aria-hidden className="relative block size-5">
          <span
            className={cn(barClass, "top-[3px]", open && "top-[9px] rotate-45")}
          />
          <span className={cn(barClass, "top-[9px]", open && "opacity-0")} />
          <span
            className={cn(
              barClass,
              "top-[15px]",
              open && "top-[9px] -rotate-45"
            )}
          />
        </span>
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="top-16! w-[300px] border-plum bg-plum text-paper duration-500 ease-out data-ending-style:ease-in data-[side=right]:h-auto data-ending-style:opacity-100 data-starting-style:opacity-100 data-[side=right]:data-ending-style:translate-x-full data-[side=right]:data-starting-style:translate-x-full md:top-[72px]!"
      >
        <SheetTitle className="sr-only">{labels.title}</SheetTitle>
        <nav className="mt-4 flex flex-col px-3" aria-label={labels.nav}>
          {links.map((link) => {
            const current = pathname === link.href;
            return (
              <SheetClose
                key={link.href}
                nativeButton={false}
                render={
                  <Link
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "rounded-lg px-3 py-3 text-base font-medium text-paper/75 transition-colors duration-100 hover:bg-paper/10 hover:text-paper active:translate-y-px active:bg-paper/20",
                      current && "bg-paper/15 font-semibold text-paper"
                    )}
                  />
                }
              >
                {link.label}
              </SheetClose>
            );
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-3 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <a
            href={business.phoneHref}
            className={buttonVariants({ variant: "outline-light" })}
          >
            <Phone /> {business.phone}
          </a>
          <SheetClose
            nativeButton={false}
            render={
              <Link
                href={bookHref}
                className={buttonVariants({ variant: "rose" })}
              />
            }
          >
            <CalendarCheck /> {bookLabel}
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
