import Image from "next/image";
import Link from "next/link";
import { Check, Phone, CalendarHeart, Wifi, Mail, Laptop, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/Decor";
import { Icon } from "@/components/shared/Icon";
import { Packages } from "@/components/home/Sections";
import { Comparison } from "@/components/services/Comparison";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { Reveal, ImageReveal } from "@/components/animations/Reveal";
import { getPackages, getPage, getServices, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { cn, paragraphs, resolveImage } from "@/lib/utils";
import { IMG } from "@/config/defaults";
import { telHref } from "@/config/site";

export const revalidate = 3600;

export async function generateMetadata() {
  const s = await getSettings();
  return pageMeta({
    s,
    path: "/services",
    title: "Spiritual Counselling & Online Couples Coaching Packages",
    description:
      "Online spiritual counselling and relationship communication coaching for individuals and couples across Canada. Compare coaching packages from $100 CAD.",
  });
}

export default async function ServicesPage() {
  const [s, d, services, packages] = await Promise.all([getSettings(), getPage("services"), getServices(), getPackages()]);

  return (
    <>
      <PageHero eyebrow={d.heroEyebrow as string} title={d.heroTitle as string} text={d.heroText as string} image={resolveImage(d.heroImage as string, IMG.lake)}>
        <Link href="#packages" className="btn-primary">View Packages<ArrowRight className="h-4 w-4" aria-hidden /></Link>
        <a href={telHref(s.phone)} className="btn-outline"><Phone className="h-4 w-4" aria-hidden />{s.phone}</a>
      </PageHero>

      {services.map((sv, i) => {
        const reverse = i % 2 === 1;
        const interest = sv.slug.includes("spirit") ? "spiritual" : sv.slug.includes("relation") ? "relationship" : "not-sure";
        return (
          <section key={sv.slug} id={sv.slug} className={cn("section scroll-mt-32", reverse && "bg-sage-light/60")}>
            <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <ImageReveal className={cn("relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-lift", reverse && "lg:order-2")}>
                <Image src={resolveImage(sv.image, interest === "spiritual" ? IMG.spiritual : IMG.relationship)} alt={interest === "spiritual" ? "A person meditating peacefully at sunrise" : "Hands forming a heart shape against a sunset"} fill sizes="(min-width:1024px) 600px, 92vw" className="object-cover" />
              </ImageReveal>
              <Reveal dir={reverse ? "left" : "right"}>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-forest text-gold"><Icon name={sv.icon} className="h-7 w-7" /></span>
                <h2 className="h-section mt-6">{sv.title}</h2>
                <p className="lead mt-5">{sv.description}</p>
                {paragraphs(sv.approach).map((p) => <p key={p} className="mt-4 leading-relaxed text-ink/75">{p}</p>)}
                <h3 className="mt-8 font-sans text-sm font-semibold uppercase tracking-widest text-terra">Areas of support</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {sv.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-ink/85"><Check className="h-5 w-5 shrink-0 text-forest" aria-hidden />{p}</li>
                  ))}
                </ul>
                <Link href={`/get-a-quote?interest=${interest}`} className="btn-primary mt-9">Request a Consultation<span className="sr-only"> for {sv.title}</span></Link>
              </Reveal>
            </div>
          </section>
        );
      })}

      <div className="bg-gradient-to-b from-cream to-beige/40">
        <Packages id="packages" eyebrow="Sessions & Packages" title={d.packagesTitle as string} text={d.packagesText as string} packages={packages} detailed />
      </div>

      <section className="section pt-0">
        <div className="container-x">
          <Reveal><SectionHeading title={d.comparisonTitle as string} text="Only the details confirmed for each package are listed." center /></Reveal>
          <Reveal className="mt-12"><Comparison packages={packages} /></Reveal>
        </div>
      </section>

      <section className="section bg-forest text-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal dir="left">
            <p className="eyebrow text-gold">Online Sessions</p>
            <h2 className="h-section mt-4 text-white">{d.onlineTitle as string}</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-white/80">{paragraphs(d.onlineText as string).map((p) => <p key={p}>{p}</p>)}</div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { I: Wifi, t: "Internet connection" },
                { I: Laptop, t: "Phone, tablet or computer" },
                { I: Mail, t: "Private Zoom link by email" },
              ].map(({ I, t }) => (
                <li key={t} className="rounded-2xl bg-white/5 p-5 text-sm"><I className="mb-3 h-6 w-6 text-gold" aria-hidden />{t}</li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/get-a-quote?package=free-consultation" className="btn-primary"><CalendarHeart className="h-5 w-5" aria-hidden />Book a Free Consultation</Link>
              <a href={telHref(s.phone)} className="btn-ghost-light"><Phone className="h-4 w-4" aria-hidden />Call {s.phone}</a>
            </div>
          </Reveal>
          <ImageReveal className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image src={resolveImage(d.onlineImage as string, IMG.online)} alt="A laptop on a desk beside a warm mug, ready for an online session" fill sizes="(min-width:1024px) 600px, 92vw" className="object-cover" />
          </ImageReveal>
        </div>
      </section>

      <CtaBanner title="Not Sure Which Option Is Right for You?" text="Start with a free consultation. We’ll listen to what you’re looking for and talk through the options together." image={IMG.forestLight} phone={s.phone} />
    </>
  );
}
