import Image from "next/image";
import Link from "next/link";
import { MessagesSquare, HeartCrack, Milestone, UserRound, Mic, Eye, Repeat, Check, Phone, CalendarHeart } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading, Ring } from "@/components/shared/Decor";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { Reveal, Stagger, StaggerItem, ImageReveal } from "@/components/animations/Reveal";
import { getPage, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { resolveImage, splitPair } from "@/lib/utils";
import { IMG } from "@/config/defaults";
import { telHref } from "@/config/site";

export const revalidate = 3600;

export async function generateMetadata() {
  const s = await getSettings();
  return pageMeta({
    s,
    path: "/why-co-coaching",
    title: "Why Two Coaches Are Better Than One | Two of Us Co-Coaching Canada",
    absoluteTitle: true,
    description:
      "Discover the 4 main reasons individuals and couples seek relationship coaching and how Dave & Marni's Narrator & Chorus co-coaching method works.",
  });
}

const REASON_ICONS = [MessagesSquare, HeartCrack, Milestone, UserRound];
const PILLAR_ICONS = [Mic, Eye, Repeat];

export default async function WhyCoCoachingPage() {
  const [s, d] = await Promise.all([getSettings(), getPage("why")]);

  return (
    <>
      <PageHero eyebrow={d.heroEyebrow as string} title={d.heroTitle as string} text={d.heroText as string} image={resolveImage(d.heroImage as string, IMG.welcome)}>
        <Link href="/get-a-quote?package=free-consultation&interest=relationship" className="btn-primary"><CalendarHeart className="h-5 w-5" aria-hidden />Book a Free Consultation</Link>
        <a href={telHref(s.phone)} className="btn-outline"><Phone className="h-4 w-4" aria-hidden />Call or Text {s.phone}</a>
      </PageHero>

      {/* 4 reasons */}
      <section className="section">
        <div className="container-x">
          <Reveal><SectionHeading title={d.reasonsTitle as string} center /></Reveal>
          <Stagger as="ol" className="mt-14 grid gap-6 md:grid-cols-2">
            {((d.reasons as string[]) || []).map((r, i) => {
              const [t, x] = splitPair(r);
              const I = REASON_ICONS[i % REASON_ICONS.length];
              return (
                <StaggerItem as="li" key={r} className="card relative p-8 sm:p-10">
                  <span className="absolute right-7 top-6 font-serif text-6xl text-beige" aria-hidden>{i + 1}</span>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sage-light text-forest"><I className="h-6 w-6" aria-hidden /></span>
                  <h3 className="mt-5 pr-10 text-2xl font-semibold">{t}</h3>
                  <p className="mt-3 leading-relaxed text-ink/80">{x}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Narrator & Chorus */}
      <section className="section relative overflow-hidden bg-forest text-white">
        <Ring className="-left-24 bottom-10 h-80 w-80 border-gold/20" />
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal dir="left">
            <p className="eyebrow text-gold">The Co-Coaching Method</p>
            <h2 className="h-section mt-4 text-white">{d.methodTitle as string}</h2>
            <p className="mt-6 text-lg leading-relaxed text-white/80">{d.methodText as string}</p>
          </Reveal>
          <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image src={resolveImage(d.methodImage as string, IMG.rocks)} alt="Dave Gravis and Marni Oswald together" fill sizes="(min-width:1024px) 460px, 92vw" className="object-cover" />
          </ImageReveal>
        </div>
        <div className="container-x mt-16">
          <Stagger as="ol" className="grid gap-6 lg:grid-cols-3">
            {((d.pillars as string[]) || []).map((p, i) => {
              const [t, x] = splitPair(p);
              const I = PILLAR_ICONS[i % PILLAR_ICONS.length];
              return (
                <StaggerItem as="li" key={p} className="rounded-[24px] border border-white/15 bg-white/5 p-8">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-forest-deep"><I className="h-5 w-5" aria-hidden /></span>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Pillar {i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{t}</h3>
                  <p className="mt-3 leading-relaxed text-white/75">{x}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Benefits */}
      <section className="section">
        <div className="container-x">
          <Reveal><SectionHeading title={d.benefitsTitle as string} center /></Reveal>
          <Stagger as="ul" className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {((d.benefits as string[]) || []).map((b) => {
              const [t, x] = splitPair(b);
              return (
                <StaggerItem as="li" key={b} className="rounded-[24px] bg-sage-light/70 p-8">
                  <Check className="h-7 w-7 text-terra" aria-hidden />
                  <h3 className="mt-4 text-xl font-semibold">{t}</h3>
                  <p className="mt-2 leading-relaxed text-ink/80">{x}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <CtaBanner title={d.ctaTitle as string} text={d.ctaText as string} image={IMG.forestLight} phone={s.phone} />
    </>
  );
}
