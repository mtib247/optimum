import Link from "next/link";
import type { PriceGroup } from "@/content/prices";

export default function PriceTable({ group, linkRows = true }: { group: PriceGroup; linkRows?: boolean }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">{group.title} prices</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Treatment</th>
          <th scope="col">Price</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-bronze/15">
        {group.rows.map((r) => (
          <tr key={r.name + (r.detail ?? "")}>
            <th scope="row" className="py-12 pr-12 font-normal lg:py-9">
              {linkRows && r.href ? (
                <Link href={`${group.service}${r.href}`} className="fs-16 font-medium text-ink underline-offset-4 hover:underline lg:fs-11">
                  {r.name}
                </Link>
              ) : (
                <span className="fs-16 font-medium text-ink lg:fs-11">{r.name}</span>
              )}
              {r.detail && <span className="block fs-14 text-muted lg:fs-9">{r.detail}</span>}
            </th>
            <td className="whitespace-nowrap py-12 text-right align-top font-serif fs-19 font-bold text-ink lg:py-9 lg:fs-14">{r.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
