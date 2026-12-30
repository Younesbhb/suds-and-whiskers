import { cn } from "@/lib/utils";

export function Section({
  id,
  tinted = false,
  className,
  containerClassName,
  children,
}: {
  id?: string;
  tinted?: boolean;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("py-24 md:py-32", tinted && "bg-mist/60", className)}
    >
      <div className={cn("mx-auto max-w-6xl px-5 md:px-8", containerClassName)}>
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-12 max-w-2xl md:mb-16",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-plum">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-3xl font-bold leading-[1.1] text-balance md:text-[40px]">
        {title}
      </h2>
      {lead && (
        <p className="mt-4 text-lg text-muted-foreground text-pretty">{lead}</p>
      )}
    </div>
  );
}
