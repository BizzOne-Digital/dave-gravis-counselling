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
            <p className="font-serif text-3xl text-gold">2015</p>
            <p className="text-xs uppercase tracking-widest text-white/80">Established</p>
          </div>
        </div>
        <Reveal dir="right" className="order-1 lg:order-2">
          <p className="eyebrow">{d.welcomeEyebrow as string}</p>
          <h2 className="h-section mt-4">{d.welcomeTitle as string}</h2>
          <p className="mt-5 font-serif text-lg italic text-terra">{d.welcomeSubtitle as string}</p>
          <div className="lead mt-5 space-y-4">{paragraphs(d.welcomeText as string).map((p) => <p key={p}>{p}</p>)}</div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {(d.welcomePoints as string[]).map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-xl border border-beige bg-white px-4 py-3 text-sm font-medium">
                <Check className="h-5 w-5 shrink-0 text-forest" aria-hidden />{p}
              </li>
            ))}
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
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} dir={i % 2 ? "right" : "left"}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[32px] border border-beige bg-white shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-lift">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={s.image} alt={s.title === "Spiritual Counselling" ? "A person meditating peacefully at sunrise" : "Hands forming a heart shape against a sunset"} fill sizes="(min-width:1024px) 600px, 92vw" className="object-cover transition duration-[1.2s] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/50 to-transparent" />
                  <span className="absolute bottom-5 left-6 grid h-14 w-14 place-items-center rounded-2xl bg-cream text-forest shadow-lift"><Icon name={s.icon} className="h-7 w-7" /></span>
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-9">
                  <h3 className="text-3xl font-semibold">{s.title}</h3>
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
