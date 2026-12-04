import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { CalendarHeart, ArrowRight, Laptop, MapPin, Award, ShieldCheck, Video } from "lucide-react";
import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";
import { Leafy } from "@/components/shared/Decor";
import type { PageData } from "@/types";

const TRUST_ICONS = [Laptop, MapPin, Award, ShieldCheck];

export function Hero({ d, inset }: { d: PageData; inset: string }) {
  const trust = (d.trust as string[]) || [];
  const {
    props: { srcSet: desktopSet },
  } = getImageProps({ alt: "", src: d.heroImage as string, width: 2400, height: 1200, sizes: "100vw", quality: 75 });
  const {
    props: { srcSet: mobileSet, ...imgRest },
  } = getImageProps({ alt: "", src: d.heroImageMobile as string, width: 1080, height: 1600, sizes: "100vw", quality: 70 });
  return (
    <section className="relative isolate overflow-hidden bg-cream" aria-labelledby="hero-title">
      {/* Background: dedicated desktop + mobile crops */}
      <Parallax className="absolute inset-0 -z-20" amount={70}>
        <picture>
          <source media="(min-width: 768px)" srcSet={desktopSet} sizes="100vw" />
          <source media="(max-width: 767px)" srcSet={mobileSet} sizes="100vw" />
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img {...imgRest} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full animate-kenburns object-cover object-[60%_center] md:object-center" />
        </picture>
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cream/95 via-cream/85 to-cream/60 md:bg-gradient-to-r md:from-cream md:via-cream/85 md:to-cream/0" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-cream to-transparent" />
      <Leafy className="-left-6 top-1/3 hidden h-24 w-24 text-sage md:block" />

      <div className="container-x grid items-center gap-12 pb-20 pt-14 sm:pt-20 lg:min-h-[calc(100svh-140px)] lg:grid-cols-[1.25fr_0.75fr] lg:pb-24">
        <div>
          <Reveal>
            <p className="eyebrow">{d.heroLabel as string}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 id="hero-title" className="h-display mt-6 max-w-3xl">{d.heroTitle as string}</h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="lead mt-6 max-w-xl">{d.heroText as string}</p>
          </Reveal>
          <Reveal delay={0.3} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/get-a-quote?package=free-consultation" className="btn-primary"><CalendarHeart className="h-5 w-5" aria-hidden />{d.heroPrimaryCta as string}</Link>
            <Link href="/services" className="btn-outline group">{d.heroSecondaryCta as string}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></Link>
          </Reveal>
          <Reveal delay={0.4}>
            <ul className="mt-10 grid max-w-2xl grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {trust.map((t, i) => {
                const I = TRUST_ICONS[i % TRUST_ICONS.length];
                return (
                  <li key={t} className="flex items-center gap-3 text-sm font-medium text-ink/85">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/80 text-forest shadow-sm"><I className="h-4 w-4" aria-hidden /></span>
                    {t}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        {/* Right: framed illustrative image (stock — not the coaches) */}
        <Reveal dir="right" delay={0.25} className="relative mx-auto hidden w-full max-w-md lg:block">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[160px_160px_28px_28px] border-[10px] border-white/80 shadow-lift">
            <Image src={inset} alt="A couple silhouetted together against a warm sunset sky" fill sizes="420px" className="object-cover object-[18%_center]" />
          </div>
          <div className="absolute -bottom-6 -left-10 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-lift">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-gold"><Video className="h-5 w-5" aria-hidden /></span>
            <span className="text-sm leading-tight"><strong className="block font-serif text-base text-forest">Private Zoom sessions</strong>From anywhere in Canada</span>
          </div>
          <span aria-hidden className="absolute -right-6 -top-6 -z-10 h-40 w-40 rounded-full bg-gold/30 blur-2xl" />
        </Reveal>
      </div>
    </section>
  );
}
