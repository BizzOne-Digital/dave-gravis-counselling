import Link from "next/link";
import { Check, Clock, CalendarRange } from "lucide-react";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";
import type { PackageDTO } from "@/types";

export function PackageCard({ p, detailed = false }: { p: PackageDTO; detailed?: boolean }) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-[28px] border bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift sm:p-8",
        p.featured ? "border-gold shadow-lift ring-1 ring-gold/40" : "border-beige shadow-soft",
      )}
    >
      {p.featured && (
        <span className="absolute -top-3.5 left-8 rounded-full bg-forest px-4 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
          Featured
        </span>
      )}
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sage-light text-forest transition-colors duration-500 group-hover:bg-forest group-hover:text-gold">
          <Icon name={p.icon} className="h-7 w-7" />
        </span>
        <div className="text-right">
          <p className="font-serif text-3xl font-semibold text-forest">{p.priceLabel}</p>
          <p className="text-xs font-semibold tracking-wider text-ink/60">CAD</p>
        </div>
      </div>
      <h3 className="mt-6 text-2xl font-semibold leading-snug">{p.name}</h3>
      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-ink/80"><Clock className="h-4 w-4 text-terra" aria-hidden />{p.sessions} · {p.sessionDuration}</span>
        {p.programDuration && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-ink/80"><CalendarRange className="h-4 w-4 text-terra" aria-hidden />{p.programDuration}</span>
        )}
      </div>
      <p className="mt-5 leading-relaxed text-ink/80">{p.description}</p>
      {detailed && p.bestFor && (
        <p className="mt-4 rounded-2xl bg-sage-light/60 p-4 text-sm leading-relaxed text-ink/85"><strong className="text-forest">Best for:</strong> {p.bestFor}</p>
      )}
      <ul className="mt-6 space-y-2.5 border-t border-beige pt-6">
        {p.features.map((f) => (
          <li key={f} className="flex gap-3 text-[15px] text-ink/85">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden />{f}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        <Link href={`/get-a-quote?package=${encodeURIComponent(p.slug)}`} className={cn("w-full", p.featured ? "btn-primary" : "btn-outline")}>
          {p.ctaLabel || "Request This Package"}<span className="sr-only">: {p.name}</span>
        </Link>
      </div>
    </article>
  );
}
