import Link from "next/link";
import { Check, Minus } from "lucide-react";
import type { PackageDTO } from "@/types";

const ROWS: { label: string; get: (p: PackageDTO) => string }[] = [
  { label: "Price (CAD)", get: (p) => `${p.priceLabel} CAD` },
  { label: "Number of sessions", get: (p) => p.sessions },
  { label: "Session duration", get: (p) => p.sessionDuration },
  { label: "Program duration", get: (p) => p.programDuration },
  { label: "Intake or assessment", get: (p) => p.compareIntake },
  { label: "Personalized exercises & resources", get: (p) => p.compareExercises },
  { label: "Between-session support", get: (p) => p.compareSupport },
  { label: "Progress reviews", get: (p) => p.compareReviews },
  { label: "Priority scheduling", get: (p) => p.comparePriority },
];

function Cell({ v }: { v: string }) {
  if (!v) return <span className="inline-flex items-center gap-1 text-ink/40"><Minus className="h-4 w-4" aria-hidden /><span className="sr-only">Not listed</span></span>;
  return <span className="inline-flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden />{v}</span>;
}

/** Table on desktop, stacked cards on mobile. Only confirmed package details are shown. */
export function Comparison({ packages }: { packages: PackageDTO[] }) {
  return (
    <>
      <div className="hidden overflow-hidden rounded-[28px] border border-beige bg-white shadow-soft md:block">
        <table className="w-full text-left text-[15px]">
          <caption className="sr-only">Comparison of coaching packages</caption>
          <thead>
            <tr className="bg-forest text-white">
              <th scope="col" className="w-[22%] px-6 py-5 font-semibold">Feature</th>
              {packages.map((p) => <th key={p.slug} scope="col" className="px-6 py-5 font-serif text-lg font-semibold">{p.name.replace(/^The /, "")}</th>)}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r, i) => (
              <tr key={r.label} className={i % 2 ? "bg-cream/60" : "bg-white"}>
                <th scope="row" className="px-6 py-4 font-semibold text-forest">{r.label}</th>
                {packages.map((p) => <td key={p.slug} className="px-6 py-4 align-top text-ink/85"><Cell v={r.get(p)} /></td>)}
              </tr>
            ))}
            <tr>
              <td />
              {packages.map((p) => (
                <td key={p.slug} className="px-6 py-6">
                  <Link href={`/get-a-quote?package=${p.slug}`} className="btn-outline !min-h-[42px] w-full text-sm">{p.ctaLabel}</Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="space-y-6 md:hidden">
        {packages.map((p) => (
          <div key={p.slug} className="overflow-hidden rounded-3xl border border-beige bg-white shadow-soft">
            <h3 className="bg-forest px-5 py-4 text-lg font-semibold text-white">{p.name}</h3>
            <dl className="divide-y divide-beige">
              {ROWS.map((r) => (
                <div key={r.label} className="grid grid-cols-[42%_1fr] gap-3 px-5 py-3 text-sm">
                  <dt className="font-semibold text-forest">{r.label}</dt>
                  <dd className="text-ink/85"><Cell v={r.get(p)} /></dd>
                </div>
              ))}
            </dl>
            <div className="p-5"><Link href={`/get-a-quote?package=${p.slug}`} className="btn-primary w-full">{p.ctaLabel}</Link></div>
          </div>
        ))}
      </div>
    </>
  );
}
