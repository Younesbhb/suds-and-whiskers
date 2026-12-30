import type { Content } from "@/content/en";
import { cn } from "@/lib/utils";

export function HoursList({
  rows,
  className,
}: {
  rows: Content["hours"];
  className?: string;
}) {
  return (
    <dl className={cn("space-y-1", className)}>
      {rows.map((row) => (
        <div key={row.day} className="flex justify-between gap-6">
          <dt className="text-muted-foreground">{row.day}</dt>
          <dd
            className={row.closed ? "text-muted-foreground" : "font-semibold"}
          >
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
