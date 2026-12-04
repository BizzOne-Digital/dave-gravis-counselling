import Image from "next/image";
import Link from "next/link";
import { Heart, Link2, Users, Sprout, BookOpen, Ear, Award, ExternalLink, Phone, CalendarHeart } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading, Leafy, Ring } from "@/components/shared/Decor";
import { CoachCard } from "@/components/shared/CoachCard";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { Reveal, Stagger, StaggerItem, ImageReveal } from "@/components/animations/Reveal";
import { getCoaches, getPage, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { paragraphs, resolveImage, splitPair, cn } from "@/lib/utils";
import { IMG } from "@/config/defaults";
import { telHref } from "@/config/site";

export const revalidate = 3600;

export async function generateMetadata() {
  const s = await getSettings();
  return pageMeta({
    s,
    path: "/about",
    title: "About Us — Faith-Informed Relationship Coaching in Canada",
    description:
      "Meet Dave Gravis and Marni Oswald, Certified Relationship Coaches offering faith-informed spiritual counselling and relationship coaching online across Canada since 2015.",
  });
}

const VALUE_ICONS = [Heart, Link2, Users, Sprout, BookOpen, Ear];

function Split({ title, text, image, alt, reverse, eyebrow }: { title: string; text: string; image: string; alt: string; reverse?: boolean; eyebrow?: string }) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <ImageReveal className={cn("relative aspect-[5/4] overflow-hidden rounded-[28px] shadow-lift", reverse && "lg:order-2")}>
        <Image src={image} alt={alt} fill sizes="(min-width:1024px) 600px, 92vw" className="object-cover" />
      </ImageReveal>
      <Reveal dir={reverse ? "left" : "right"}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="h-section mt-4">{title}</h2>
        <div className="lead mt-6 space-y-4">{paragraphs(text).map((p) => <p key={p}>{p}</p>)}</div>
      </Reveal>
    </div>
  );
}

export default async function AboutPage() {
  const [s, d, coaches] = await Promise.all([getSettings(), getPage("about"), getCoaches()]);
  const img = (k: string, f: string) => resolveImage(d[k] as string, f);
  const certCoaches = coaches.filter((c) => c.certificationUrl);

  return (
    <>
      <PageHero eyebrow={d.heroEyebrow as string} title={d.heroTitle as string} text={d.heroText as string} image={img("heroImage", IMG.mountainsFog)}>
        <Link href="/get-a-quote?package=free-consultation" className="btn-primary"><CalendarHeart className="h-5 w-5" aria-hidden />Book a Free Consultation</Link>
        <a href={telHref(s.phone)} className="btn-outline"><Phone className="h-4 w-4" aria-hidden />{s.phone}</a>
      </PageHero>

      <section className="section">
        <div className="container-x">
          <Split eyebrow="Who We Are" title={d.introTitle as string} text={d.introText as string} image={img("introImage", IMG.couplesBikes)} alt="A couple holding hands while riding bicycles at sunset" />
        </div>
      </section>

      {/* Parent business + journey */}
      <section className="relative overflow-hidden bg-forest py-20 text-white sm:py-24">
        <Leafy className="right-10 top-8 h-28 w-28 text-sage" />
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal dir="left">
            <p className="eyebrow text-gold">Our Roots</p>
            <h2 className="h-section mt-4 text-white">{d.parentTitle as string}</h2>
            <p className="mt-5 leading-relaxed text-white/80">{d.parentText as string}</p>
          </Reveal>
          <Reveal dir="right" className="relative rounded-[28px] border border-white/15 bg-white/5 p-8 sm:p-10">
            <p className="font-serif text-6xl text-gold">{s.established}</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">{d.journeyTitle as string}</h3>
            <p className="mt-4 leading-relaxed text-white/80">{d.journeyText as string}</p>
          </Reveal>
        </div>
      </section>

      {/* Coaches */}
      <section className="section relative overflow-hidden">
        <Ring className="-right-24 top-10 h-80 w-80" />
        <div className="container-x">
          <Reveal><SectionHeading eyebrow="Meet Your Coaches" title="Dave Gravis & Marni Oswald" text="Both Dave and Marni are Certified Relationship Coaches. Sessions can be with Dave, Marni, or both." center /></Reveal>
          <Stagger className="mx-auto mt-14 grid max-w-4xl gap-8 sm:grid-cols-2">
            {coaches.map((c) => <StaggerItem key={c.slug}><CoachCard c={c} full /></StaggerItem>)}
          </Stagger>
        </div>
      </section>

      {/* Certifications */}
      <section className="pb-20 sm:pb-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-4xl rounded-[28px] border border-gold/50 bg-gradient-to-br from-beige/70 to-cream p-8 sm:p-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-forest text-gold"><Award className="h-8 w-8" aria-hidden /></span>
              <div>
                <h2 className="text-3xl font-semibold">{d.certTitle as string}</h2>
                <p className="mt-3 leading-relaxed text-ink/80">{d.certText as string}</p>
                {certCoaches.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-3">
                    {certCoaches.map((c) => (
                      <li key={c.slug}>
                        <a href={c.certificationUrl} target="_blank" rel="noopener noreferrer" className="btn-outline !min-h-[42px] text-sm">
                          {c.name} — certification <ExternalLink className="h-4 w-4" aria-hidden /><span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-gradient-to-b from-sage-light/70 to-cream">
        <div className="container-x space-y-24">
          <Split eyebrow={d.philosophyEyebrow as string} title={d.philosophyTitle as string} text={d.philosophyText as string} image={img("philosophyImage", IMG.journal)} alt="An open journal for quiet reflection" reverse />
          <Split eyebrow="Our Approach" title={d.approachTitle as string} text={d.approachText as string} image={img("approachImage", IMG.approach)} alt="Two hands reaching toward one another" />
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-x">
          <Reveal><SectionHeading eyebrow="Core Values" title={d.valuesTitle as string} center /></Reveal>
          <Stagger as="ul" className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(d.values as string[]).map((v, i) => {
              const [t, x] = splitPair(v);
              const I = VALUE_ICONS[i % VALUE_ICONS.length];
              return (
                <StaggerItem as="li" key={v} className="card group p-8 transition duration-500 hover:-translate-y-1 hover:shadow-lift">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-sage-light text-forest transition group-hover:bg-terra group-hover:text-white"><I className="h-6 w-6" aria-hidden /></span>
                  <h3 className="mt-5 text-xl font-semibold">{t}</h3>
                  <p className="mt-2 leading-relaxed text-ink/75">{x}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="section bg-beige/50">
        <div className="container-x">
          <Split eyebrow="Online Sessions" title={d.onlineTitle as string} text={d.onlineText as string} image={img("onlineImage", IMG.online)} alt="A laptop on a desk beside a warm mug, ready for an online session" reverse />
        </div>
      </section>

      <CtaBanner title="Ready to Take the First Step?" text="A free consultation is a relaxed conversation about what you’re looking for and how we may be able to help." image={IMG.sunrise} phone={s.phone} />
    </>
  );
}
