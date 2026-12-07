import { Suspense } from "react";
import Image from "next/image";
import { Phone, Mail, Video, Clock3 } from "lucide-react";
import { QuoteFormWithParams } from "@/components/consultation/QuoteFormWithParams";
import { QuoteForm } from "@/components/consultation/QuoteForm";
import { Reveal } from "@/components/animations/Reveal";
import { Leafy } from "@/components/shared/Decor";
import { getPackages, getPage, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { resolveImage } from "@/lib/utils";
import { IMG } from "@/config/defaults";
import { telHref } from "@/config/site";

export const revalidate = 3600;

export async function generateMetadata() {
  const s = await getSettings();
  return pageMeta({
    s,
    path: "/get-a-quote",
    title: "Book a Free Consultation — Online Counselling & Co-Coaching",
    description:
      "Request a free consultation for online relationship coaching or spiritual counselling. Serving individuals and couples across Canada via private Zoom sessions.",
  });
}

export default async function QuotePage() {
  const [s, d, packages] = await Promise.all([getSettings(), getPage("quote"), getPackages()]);
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cream via-cream to-sage-light/70 pb-24 pt-14 sm:pt-20">
      <Leafy className="right-[6%] top-12 hidden h-28 w-28 text-sage lg:block" />
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{d.heroEyebrow as string}</p>
          <h1 className="h-display mt-5">{d.heroTitle as string}</h1>
          <p className="lead mt-6 max-w-2xl">{d.heroText as string}</p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
          <Reveal className="card p-6 sm:p-10">
            <Suspense fallback={<QuoteForm phone={s.phone} />}>
              <QuoteFormWithParams phone={s.phone} />
            </Suspense>
          </Reveal>

          <Reveal dir="right" className="space-y-6">
            <div className="relative aspect-[6/7] overflow-hidden rounded-[28px] shadow-lift">
              <Image src={resolveImage(d.image as string, IMG.tea)} alt="A calm moment of reflection with a warm cup of tea" fill sizes="(min-width:1024px) 420px, 92vw" className="object-cover" />
            </div>
            <div className="rounded-[28px] bg-forest p-7 text-white">
              <h2 className="text-2xl font-semibold text-white">{d.sideTitle as string}</h2>
              <p className="mt-3 leading-relaxed text-white/80">{d.sideText as string}</p>
              <a href={telHref(s.phone)} className="btn-primary mt-6 w-full"><Phone className="h-4 w-4" aria-hidden />Call {s.phone}</a>
              <a href={`mailto:${s.email}`} className="mt-4 flex items-center justify-center gap-2 break-all text-sm text-white/80 hover:text-gold"><Mail className="h-4 w-4 shrink-0" aria-hidden />{s.email}</a>
            </div>
            <div className="card p-7">
              <h2 className="text-xl font-semibold">Package pricing (CAD)</h2>
              <ul className="mt-4 divide-y divide-beige text-sm">
                {packages.map((p) => (
                  <li key={p.slug} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="text-ink/85">{p.name.replace(/^The /, "")}</span>
                    <span className="shrink-0 font-semibold text-forest">{p.priceLabel}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-5 space-y-2 text-sm text-ink/75">
                <li className="flex gap-2"><Video className="h-4 w-4 shrink-0 text-terra" aria-hidden />Sessions are held privately via Zoom</li>
                <li className="flex gap-2"><Clock3 className="h-4 w-4 shrink-0 text-terra" aria-hidden />A request is not a confirmed appointment</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
