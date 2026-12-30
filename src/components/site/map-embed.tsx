import { getContent } from "@/content";
import { business } from "@/content/business";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function MapEmbed({
  lang,
  className,
}: {
  lang: Lang;
  className?: string;
}) {
  const query = encodeURIComponent(business.mapQuery);
  return (
    <div className="h-full overflow-hidden rounded-2xl bg-mist">
      <iframe
        src={`https://www.google.com/maps?q=${query}&hl=${lang}&output=embed`}
        title={getContent(lang).home.visit.mapTitle}
        loading="lazy"
        className={cn("h-full w-full border-0", className)}
      />
    </div>
  );
}
