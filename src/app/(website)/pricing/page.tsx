import Link from "next/link";
import { Phone, CalendarHeart, CreditCard, Clock3, CalendarX } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { PackageCard } from "@/components/shared/PackageCard";
import { SectionHeading } from "@/components/shared/Decor";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { JsonLd } from "@/components/shared/JsonLd";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPackages, getPage, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { resolveImage, splitPair } from "@/lib/utils";
import { IMG } from "@/config/defaults";
import { SITE_URL, telHref } from "@/config/site";

export const revalidate = 3600;

export async function generateMetadata() {
  const s = await getSettings();
  return pageMeta({
    s,
    path: "/pricing",
    title: "Pricing & Packages — Online Counselling & Co-Coaching (CAD)",
    description:
      "Solo spiritual counselling from $75 CAD and joint couples co-coaching from $125 CAD per 60-minute Zoom session, with 4- and 6-session packages. Free 15-minute consultation.",
  });
}

const POLICY_ICONS = [CreditCard, Clock3, CalendarX];

export default async function PricingPage() {
  const [s, d, packages] = await Promise.all([getSettings(), getPage("pricing"), getPackages()]);
  const free = packages.find((p) => p.group === "free");
  const groups = [
    { id: "solo", title: d.soloTitle as string, text: d.soloText as string, items: packages.filter((p) => p.group === "solo") },
    { id: "joint", title: d.jointTitle as string, text: d.jointText as string, items: packages.filter((p) => p.group === "joint") },
  ];
  const offers = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Pricing & Packages",
    url: `${SITE_URL}/pricing`,
    itemListElement: packages.map((p) => ({
      "@type": "Offer",
      name: p.group === "free" ? p.name : `${p.group === "solo" ? "Solo" : "Joint"} — ${p.name}`,
      price: p.priceFrom,
      priceCurrency: "CAD",
      description: p.description,
    })),
  };

  return (
    <>
      <JsonLd data={offers} />
      <PageHero eyebrow={d.heroEyebrow as string} title={d.heroTitle as string} text={d.heroText as string} image={resolveImage(d.heroImage as string, IMG.sunrise)}>
        <Link href="/get-a-quote?package=free-consultation" className="btn-primary"><CalendarHeart className="h-5 w-5" aria-hidden />Book a Free Consultation</Link>
        <a href={telHref(s.phone)} className="btn-outline"><Phone className="h-4 w-4" aria-hidden />{s.phone}</a>
      </PageHero>

      {free && (
        <section className="pt-12">
          <div className="container-x">
            <Reveal className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 rounded-[28px] bg-forest p-8 text-white shadow-lift sm:p-10 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Start here</p>
                <h2 className="mt-2 text-3xl font-semibold text-white">{free.name}</h2>
                <p className="mt-3 max-w-xl leading-relaxed text-white/80">{free.description}</p>
              </div>
              <div className="shrink-0 text-left md:text-right">
                <p className="font-serif text-5xl text-gold">{free.priceLabel}<span className="ml-1 font-sans text-sm text-white/70">CAD</span></p>
                <p className="text-sm text-white/70">{free.sessionDuration} via Zoom</p>
                <Link href="/get-a-quote?package=free-consultation" className="btn-primary mt-4">{free.ctaLabel}</Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {groups.map((g, i) => (
        <section key={g.id} id={g.id} className={`section scroll-mt-32 ${i % 2 ? "bg-sage-light/50" : ""}`}>
          <div className="container-x">
            <Reveal><SectionHeading eyebrow={g.id === "solo" ? "Solo with Dave" : "Joint with Dave & Marni"} title={g.title} text={g.text} center /></Reveal>
            <Stagger className="mt-14 grid items-stretch gap-8 lg:grid-cols-3">
              {g.items.map((p) => <StaggerItem key={p.slug}><PackageCard p={p} detailed /></StaggerItem>)}
            </Stagger>
          </div>
        </section>
      ))}

      <section className="section pt-4">
        <div className="container-x">
          <Reveal><SectionHeading title={d.policiesTitle as string} center /></Reveal>
          <Stagger as="ul" className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {((d.policies as string[]) || []).map((pol, i) => {
              const [t, x] = splitPair(pol);
              const I = POLICY_ICONS[i % POLICY_ICONS.length];
              return (
                <StaggerItem as="li" key={pol} className="card p-7">
                  <I className="h-7 w-7 text-terra" aria-hidden />
                  <h3 className="mt-4 text-xl font-semibold">{t}</h3>
                  <p className="mt-2 leading-relaxed text-ink/75">{x}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
          <p className="mt-8 text-center text-sm text-ink/60">All prices are in Canadian dollars (CAD). Submitting a request does not confirm an appointment — we will contact you to arrange the details.</p>
        </div>
      </section>

      <CtaBanner title="Not Sure Which Option Is Right for You?" text="Start with a free 15-minute consultation. We’ll listen to what you’re looking for and help you choose between solo counselling and co-coaching." image={IMG.forestLight} phone={s.phone} />
    </>
  );
}
