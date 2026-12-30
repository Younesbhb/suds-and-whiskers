import { getContent } from "@/content";
import type { priceRows } from "@/content/business";
import { formatPrice } from "@/lib/format";
import type { Lang } from "@/lib/i18n";

export function PriceTable({
  lang,
  rows,
}: {
  lang: Lang;
  rows: readonly (typeof priceRows)[number][];
}) {
  const { prices: t } = getContent(lang);
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <th scope="col" className="py-3 pr-4">
                {t.size}
              </th>
              {[t.bath, t.full].map((label) => (
                <th key={label} scope="col" className="py-3 pr-4 last:pr-0">
                  {label}
                  <span className="block text-[11px] font-medium normal-case tracking-normal">
                    {t.from}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-border/70">
                <td className="py-4 pr-4">
                  <span className="block font-semibold">
                    {t.rows[row.id].name}
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    {t.rows[row.id].detail}
                  </span>
                </td>
                <td className="py-4 pr-4 font-heading text-lg font-bold whitespace-nowrap text-plum">
                  {formatPrice(lang, row.bath)}
                </td>
                <td className="py-4 font-heading text-lg font-bold whitespace-nowrap text-plum">
                  {formatPrice(lang, row.full)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-5 text-sm text-muted-foreground text-pretty">{t.note}</p>
    </div>
  );
}
