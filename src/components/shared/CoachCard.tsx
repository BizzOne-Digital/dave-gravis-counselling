import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import { paragraphs } from "@/lib/utils";
import type { CoachDTO } from "@/types";

/** Coach profile. Shows a styled placeholder until a real portrait is uploaded. */
export function CoachCard({ c, full = false }: { c: CoachDTO; full?: boolean }) {
  const initials = c.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-beige bg-white shadow-soft transition duration-500 hover:shadow-lift">
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-sage-light via-beige to-cream">
        {c.photo ? (
          <Image src={c.photo} alt={`Portrait of ${c.name}`} fill sizes="(min-width:1024px) 400px, 90vw" className="object-cover transition duration-700 group-hover:scale-105" />
        ) : (
          <div className="absolute inset-0 grid place-items-center" role="img" aria-label={`Portrait of ${c.name} coming soon`}>
            <div className="text-center">
              <span className="mx-auto grid h-28 w-28 place-items-center rounded-full border-2 border-dashed border-forest/25 bg-white/60 font-serif text-4xl text-forest">{initials}</span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-forest/60">Photo coming soon</p>
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="text-2xl font-semibold">{c.name}</h3>
        <p className="mt-1 text-sm font-semibold text-terra">{c.role}</p>
        {full && c.bio && <div className="mt-4 space-y-3 leading-relaxed text-ink/80">{paragraphs(c.bio).map((p) => <p key={p}>{p}</p>)}</div>}
        {c.qualifications.length > 0 && (
          <ul className="mt-5 space-y-2">
            {c.qualifications.map((q) => (
              <li key={q} className="flex gap-2.5 text-sm text-ink/80"><Award className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />{q}</li>
            ))}
          </ul>
        )}
        <div className="mt-auto pt-6">
          {c.certificationUrl ? (
            <a href={c.certificationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-forest underline-offset-4 hover:underline">
              View certification <ExternalLink className="h-4 w-4" aria-hidden /><span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <p className="text-sm italic text-ink/50">Certification link coming soon</p>
          )}
        </div>
      </div>
    </article>
  );
}
