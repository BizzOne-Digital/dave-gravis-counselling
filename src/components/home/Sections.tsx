import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, CalendarClock, Award, UserRound, HandHeart, Laptop, ShieldCheck, Wifi } from "lucide-react";
import { Reveal, Stagger, StaggerItem, ImageReveal } from "@/components/animations/Reveal";
import { SectionHeading, Leafy, Ring } from "@/components/shared/Decor";
import { Icon } from "@/components/shared/Icon";
import { Process } from "@/components/shared/Process";
import { PackageCard } from "@/components/shared/PackageCard";
import { CoachCard } from "@/components/shared/CoachCard";
import { paragraphs, splitPair } from "@/lib/utils";
import type { PageData, ServiceDTO, PackageDTO, CoachDTO } from "@/types";

export function Welcome({ d }: { d: PageData }) {
  return (
    <section className="section relative overflow-hidden">
      <Ring className="-left-24 top-24 h-72 w-72" />
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-2 lg:order-1">
          <ImageReveal className="relative aspect-[5/4] overflow-hidden rounded-[28px] shadow-lift">
            <Image src={d.welcomeImage as string} alt="A couple sharing a quiet moment together at sunset" fill sizes="(min-width:1024px) 600px, 92vw" className="object-cover" />
          </ImageReveal>
          <Reveal dir="up" delay={0.3} className="absolute -bottom-10 right-4 w-[44%] sm:right-8">
            <div className="relative aspect-square overflow-hidden rounded-[24px] border-8 border-cream shadow-lift">
              <Image src={d.welcomeImageAlt as string} alt="Two hands reaching toward each other" fill sizes="260px" className="object-cover" />
            </div>
          </Reveal>
          <div className="absolute -left-4 -top-4 hidden rounded-2xl bg-forest px-5 py-4 text-white shadow-lift sm:block">
            <p className="font-serif text-3xl text-gold">{(d.established as string) || "2025"}</p>
            <p className="text-xs uppercase tracking-widest text-white/80">Established</p>
          </div>
        </div>
        <Reveal dir="right" className="order-1 lg:order-2">
          <p className="eyebrow">{d.welcomeEyebrow as string}</p>
          <h2 className="h-section mt-4">{d.welcomeTitle as string}</h2>
          <p className="mt-5 font-serif text-lg italic text-terra">{d.welcomeSubtitle as string}</p>
          <div className="lead mt-5 space-y-4">{paragraphs(d.welcomeText as string).map((p) => <p key={p}>{p}</p>)}</div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {(d.welcomePoints as string[]).map((p) => {
              const [t, sub] = splitPair(p);
              return (
                <li key={p} className="flex items-start gap-3 rounded-xl border border-beige bg-white px-4 py-3 text-sm">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden />
                  <span><span className="block font-semibold text-forest">{t}</span>{sub && <span className="text-ink/65">{sub}</span>}</span>
                </li>
              );
            })}
          </ul>
          <Link href="/about" className="btn-primary mt-9">{d.welcomeCta as string}<ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </Reveal>
      </div>
    </section>
  );
}

export function CoreServices({ d, services }: { d: PageData; services: ServiceDTO[] }) {
  return (
    <section className="section relative bg-gradient-to-b from-cream via-beige/50 to-cream">
      <div className="container-x">
        <Reveal><SectionHeading eyebrow={d.servicesEyebrow as string} title={d.servicesTitle as string} text={d.servicesText as string} center /></Reveal>
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} dir={i % 2 ? "right" : "left"}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[32px] border border-beige bg-white shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-lift">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={s.image} alt="" fill sizes="(min-width:1280px) 420px, (min-width:768px) 46vw, 92vw" className="object-cover transition duration-[1.2s] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/50 to-transparent" />
                  <span className="absolute bottom-5 left-6 grid h-14 w-14 place-items-center rounded-2xl bg-cream text-forest shadow-lift"><Icon name={s.icon} className="h-7 w-7" /></span>
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  {s.provider && <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terra">{s.provider}</p>}
                  <h3 className="mt-2 text-2xl font-semibold sm:text-[1.7rem]">{s.title}</h3>
                  {s.price && <p className="mt-2 font-semibold text-forest">{s.price}</p>}
                  <p className="mt-4 leading-relaxed text-ink/80">{s.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.points.map((p) => <li key={p} className="rounded-full bg-sage-light px-3.5 py-1.5 text-sm text-forest">{p}</li>)}
                  </ul>
                  <Link href={`/services#${s.slug}`} className="group/l mt-auto inline-flex items-center gap-2 pt-8 font-semibold text-terra">
                    {s.ctaLabel}<ArrowRight className="h-4 w-4 transition group-hover/l:translate-x-1" aria-hidden />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowWeWork({ d }: { d: PageData }) {
  return (
    <section className="section relative overflow-hidden bg-sage-light">
      <Leafy className="right-6 top-10 h-32 w-32 text-sage" />
      <div className="container-x">
        <Reveal><SectionHeading eyebrow={d.processEyebrow as string} title={d.processTitle as string} text={d.processText as string} center /></Reveal>
        <div className="mt-16"><Process steps={d.steps as string[]} /></div>
        <Reveal className="mx-auto mt-16 flex max-w-2xl items-center gap-4 rounded-2xl bg-white/70 p-5 text-left shadow-soft">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest text-gold"><Wifi className="h-5 w-5" aria-hidden /></span>
          <p className="text-ink/85">{d.processNote as string}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Packages({ eyebrow, title, text, packages, detailed = false, id }: { eyebrow?: string; title: string; text?: string; packages: PackageDTO[]; detailed?: boolean; id?: string }) {
  return (
    <section id={id} className="section scroll-mt-32">
      <div className="container-x">
        <Reveal><SectionHeading eyebrow={eyebrow} title={title} text={text} center /></Reveal>
        <Stagger className="mt-16 grid items-stretch gap-8 lg:grid-cols-3">
          {packages.map((p) => <StaggerItem key={p.slug}><PackageCard p={p} detailed={detailed} /></StaggerItem>)}
        </Stagger>
        <p className="mt-8 text-center text-sm text-ink/60">All prices are in Canadian dollars (CAD). A request is not a confirmed appointment — we will contact you to arrange the details.</p>
      </div>
    </section>
  );
}

export function Coaches({ d, coaches }: { d: PageData; coaches: CoachDTO[] }) {
  return (
    <section className="section relative overflow-hidden bg-gradient-to-br from-beige/60 via-cream to-sage-light/60">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal dir="left">
          <SectionHeading eyebrow={d.coachesEyebrow as string} title={d.coachesTitle as string} text={d.coachesText as string} />
          <Link href="/about" className="btn-outline mt-8">Learn More About Us<ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </Reveal>
        <Stagger className="grid gap-6 sm:grid-cols-2">
          {coaches.map((c) => <StaggerItem key={c.slug}><CoachCard c={c} /></StaggerItem>)}
        </Stagger>
      </div>
    </section>
  );
}

const WHY_ICONS = [CalendarClock, Award, UserRound, HandHeart, Laptop, ShieldCheck];

export function WhyChooseUs({ d }: { d: PageData }) {
  return (
    <section className="section bg-forest text-white">
      <div className="container-x">
        <Reveal><SectionHeading eyebrow={d.whyEyebrow as string} title={d.whyTitle as string} center light /></Reveal>
        <Stagger as="ul" className="mt-16 grid gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {(d.whyItems as string[]).map((w, i) => {
            const [title, text] = splitPair(w);
            const I = WHY_ICONS[i % WHY_ICONS.length];
            return (
              <StaggerItem as="li" key={w} className="group bg-forest p-8 transition duration-500 hover:bg-forest-deep sm:p-10">
                <I className="h-9 w-9 text-gold transition duration-500 group-hover:-translate-y-1" aria-hidden strokeWidth={1.4} />
                <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{text}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

export function CoCoaching({ d }: { d: PageData }) {
  return (
    <section className="section relative overflow-hidden">
      <Ring className="-right-20 top-16 h-72 w-72" />
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-lift sm:aspect-[5/4] lg:aspect-[4/5]">
          <Image src={d.coCoachImage as string} alt="Dave Gravis and Marni Oswald together" fill sizes="(min-width:1024px) 560px, 92vw" className="object-cover object-top" />
        </ImageReveal>
        <Reveal dir="right">
          <p className="eyebrow">{d.coCoachEyebrow as string}</p>
          <h2 className="h-section mt-4">{d.coCoachTitle as string}</h2>
          <div className="lead mt-6 space-y-4">{paragraphs(d.coCoachText as string).map((p) => <p key={p}>{p}</p>)}</div>
          <ul className="mt-8 space-y-3">
            {((d.coCoachPoints as string[]) || []).map((p) => (
              <li key={p} className="flex items-center gap-3 text-ink/85"><Check className="h-5 w-5 shrink-0 text-forest" aria-hidden />{p}</li>
            ))}
          </ul>
          <Link href="/why-co-coaching" className="btn-primary mt-9">{(d.coCoachCta as string) || "Explore How Co-Coaching Works"}<ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </Reveal>
      </div>
    </section>
  );
}

/** Compact two-column price list for the homepage. */
export function PricingSummary({ d, packages }: { d: PageData; packages: PackageDTO[] }) {
  const free = packages.find((p) => p.group === "free");
  const cols = [
    { title: "Dave Gravis Counselling", sub: "Solo · with Dave", items: packages.filter((p) => p.group === "solo") },
    { title: "Two of Us Coaching", sub: "Joint · with Dave & Marni · Individuals & Couples", items: packages.filter((p) => p.group === "joint") },
  ];
  return (
    <section className="section">
      <div className="container-x">
        <Reveal><SectionHeading eyebrow={d.packagesEyebrow as string} title={d.packagesTitle as string} text={d.packagesText as string} center /></Reveal>
        {free && (
          <Reveal className="mx-auto mt-12 flex max-w-4xl flex-col items-center justify-between gap-5 rounded-[28px] bg-forest p-7 text-white sm:flex-row sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Start here</p>
              <h3 className="mt-1 text-2xl font-semibold text-white">{free.name}</h3>
              <p className="mt-1 text-white/80">{free.sessionDuration} via Zoom · {free.priceLabel} CAD</p>
            </div>
            <Link href="/get-a-quote?package=free-consultation" className="btn-primary shrink-0">{free.ctaLabel}</Link>
          </Reveal>
        )}
        <Stagger className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-2">
          {cols.map((c) => (
            <StaggerItem key={c.title} className="card p-7 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terra">{c.sub}</p>
              <h3 className="mt-2 text-2xl font-semibold">{c.title}</h3>
              <ul className="mt-6 divide-y divide-beige">
                {c.items.map((p) => (
                  <li key={p.slug} className="flex items-baseline justify-between gap-4 py-3.5">
                    <span><span className="block font-semibold text-forest">{p.name}</span><span className="text-sm text-ink/60">{p.sessions} · 60 min{p.sessions.startsWith("1 ") ? "" : " each"}{(() => { const sv = p.features.find((f) => f.startsWith("Save")); return sv ? <strong className="ml-2 text-terra">{sv}</strong> : null; })()}</span></span>
                    <span className="shrink-0 font-serif text-2xl font-semibold text-forest">{p.priceLabel}<span className="ml-1 font-sans text-xs text-ink/50">CAD</span></span>
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-10 text-center"><Link href="/pricing" className="btn-outline">See Full Pricing & Policies<ArrowRight className="h-4 w-4" aria-hidden /></Link></div>
      </div>
    </section>
  );
}
