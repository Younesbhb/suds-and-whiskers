import { Star } from "lucide-react";
import { getContent } from "@/content";
import type { reviews } from "@/content/business";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ReviewCard({
  lang,
  review,
  tinted = false,
}: {
  lang: Lang;
  review: (typeof reviews)[number];
  tinted?: boolean;
}) {
  const content = getContent(lang);
  const { text, pet } = content.reviews[review.id];
  return (
    <figure
      className={cn(
        "h-full rounded-2xl p-7",
        tinted
          ? "bg-mist/60"
          : "bg-card shadow-sm transition-all duration-300 hover:shadow-md motion-safe:hover:-translate-y-1"
      )}
    >
      <div
        className="flex gap-1"
        role="img"
        aria-label={content.home.reviews.stars}
      >
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className="size-4 fill-rose text-rose"
            aria-hidden
          />
        ))}
      </div>
      <blockquote className="mt-4 text-[17px] leading-relaxed text-ink/90">
        {lang === "fr" ? `« ${text} »` : `“${text}”`}
      </blockquote>
      <figcaption className="mt-5">
        <span className="block font-semibold">{review.author}</span>
        <span className="block text-sm text-muted-foreground">{pet}</span>
      </figcaption>
    </figure>
  );
}
