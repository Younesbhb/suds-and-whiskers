import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  lead,
  compact = false,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-3xl px-5 text-center md:px-8",
        compact ? "pt-5 md:pt-8" : "pt-14 md:pt-20"
      )}
    >
      {eyebrow && (
        <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-plum">
          {eyebrow}
        </p>
      )}
      <h1
        className={cn(
          "font-bold leading-[1.08] text-balance",
          eyebrow && "mt-3",
          compact ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl"
        )}
      >
        {title}
      </h1>
      {lead && (
        <p
          className={cn(
            "text-muted-foreground text-pretty",
            compact
              ? "mx-auto mt-3 max-w-md text-[15px]"
              : "mt-5 text-lg"
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
