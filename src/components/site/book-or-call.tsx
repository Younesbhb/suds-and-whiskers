import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { getContent } from "@/content";
import { business, type ServiceSlug } from "@/content/business";
import type { Lang } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";
import { cn } from "@/lib/utils";

export function BookOrCall({
  lang,
  label,
  service,
  onDark = false,
  align = "center",
  className,
}: {
  lang: Lang;
  label?: string;
  service?: ServiceSlug;
  onDark?: boolean;
  align?: "center" | "left";
  className?: string;
}) {
  const bookHref = pageHref(lang, "book");
  return (
    <div
      className={cn(
        "flex flex-wrap gap-3",
        align === "center" && "justify-center",
        className
      )}
    >
      <Link
        href={service ? `${bookHref}?service=${service}` : bookHref}
        className={buttonVariants({ variant: "rose", size: "lg" })}
      >
        <CalendarCheck /> {label ?? getContent(lang).actions.bookAppointment}
      </Link>
      <a
        href={business.phoneHref}
        className={buttonVariants({
          variant: onDark ? "outline-light" : "outline",
          size: "lg",
        })}
      >
        <Phone /> {business.phone}
      </a>
    </div>
  );
}
