import Image from "next/image";
import Link from "next/link";
import { BookOpen, HeartHandshake, Compass, Award, Phone, CalendarHeart } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading, Leafy, Ring } from "@/components/shared/Decor";
import { CoachCard } from "@/components/shared/CoachCard";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { Reveal, Stagger, StaggerItem, ImageReveal } from "@/components/animations/Reveal";
import { getCoaches, getPage, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { paragraphs, resolveImage, splitPair } from "@/lib/utils";
import { IMG } from "@/config/defaults";
import { telHref } from "@/config/site";

export const revalidate = 3600;

export async function generateMetadata() {
  const s = await getSettings();
  return pageMeta({
    s,
    path: "/about",
    title: "About Dave Gravis & Marni Oswald | Two of Us Coaching Canada",
    absoluteTitle: true,
    description:
      "Married over 27 years with decades of volunteer ministry and certified coaching experience, Dave Gravis and Marni Oswald offer faith-based spiritual counselling and relationship co-coaching online across Canada.",
  });
}

const PILLAR_ICONS = [BookOpen, HeartHandshake, Compass];

const CERTS = [
  { src: IMG.certRelationship, alt: "Certificate of Good Standing: David Edward Gravis, Certified Relationship Coach" },
  { src: IMG.certSpirit, alt: "Certificate of Good Standing: David Edward Gravis, Master SPIRIT LIFE Coach" },
  { src: IMG.certMarni, alt: "Certificate of Good Standing: Marni Oswald, Certified Relationship Coach" },
];

const GALLERY = [
  { src: IMG.wedding, alt: "Dave and Marni cutting their wedding cake" },
  { src: IMG.beach, alt: "Dave and Marni together on the beach" },
  { src: IMG.rocks, alt: "Dave and Marni sharing a quiet moment outdoors" },
];

export default async function AboutPage() {
  const [s, d, coaches] = await Promise.all([getSettings(), getPage("about"), getCoaches()]);
  const img = (k: string, f: string) => resolveImage(d[k] as string, f);

  return (
    <>
      <PageHero eyebrow={d.heroEyebrow as string} title={d.heroTitle as string} text={d.heroText as string} image={img("heroImage", IMG.mountainsFog)}>
        <Link href="/get-a-quote?package=free-consultation" className="btn-primary"><CalendarHeart className="h-5 w-5" aria-hidden />Book a Free Consultation</Link>
        <a href={telHref(s.phone)} className="btn-outline"><Phone className="h-4 w-4" aria-hidden />Call or Text {s.phone}</a>
      </PageHero>

      {/* Our story */}
      <section className="section">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-lift lg:sticky lg:top-40">
            <Image src={img("storyImage", IMG.wedding)} alt="Dave Gravis and Marni Oswald on their wedding day" fill sizes="(min-width:1024px) 520px, 92vw" className="object-cover" />
          </ImageReveal>
          <Reveal dir="right">
            <p className="eyebrow">{d.storyEyebrow as string}</p>
            <h2 className="h-section mt-4">{d.storyTitle as string}</h2>
            <div className="lead mt-6 space-y-5">{paragraphs(d.storyText as string).map((p) => <p key={p}>{p}</p>)}</div>
          </Reveal>
        </div>
      </section>

      {/* At a glance */}
      <section className="relative overflow-hidden bg-forest py-20 text-white sm:py-24">
        <Leafy className="right-10 top-8 h-28 w-28 text-sage" />
        <div className="container-x">
          <Reveal><SectionHeading eyebrow="At a Glance" title="Experience You Can Trust" center light /></Reveal>
          <Stagger as="ul" className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {((d.stats as string[]) || []).map((st) => {
              const [num, label, text] = st.split("|").map((x) => x.trim());
              return (
                <StaggerItem as="li" key={st} className="bg-forest p-8">
                  <p className="font-serif text-5xl text-gold">{num}</p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{text}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Coaches */}
      <section className="section relative overflow-hidden">
        <Ring className="-right-24 top-10 h-80 w-80" />
        <div className="container-x">
          <Reveal><SectionHeading eyebrow={d.coachesEyebrow as string} title={d.coachesTitle as string} center /></Reveal>
          <Stagger className="mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-2">
            {coaches.map((c) => <StaggerItem key={c.slug}><CoachCard c={c} full /></StaggerItem>)}
          </Stagger>
        </div>
      </section>

      {/* Certifications */}
      <section className="pb-20 sm:pb-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-6xl rounded-[28px] border border-gold/50 bg-gradient-to-br from-beige/70 to-cream p-8 sm:p-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-forest text-gold"><Award className="h-8 w-8" aria-hidden /></span>
              <div>
                <h2 className="text-3xl font-semibold">{d.certTitle as string}</h2>
                <p className="mt-3 leading-relaxed text-ink/80">{d.certText as string}</p>
              </div>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CERTS.map((c) => (
                <a key={c.src} href={c.src} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-2xl border border-beige bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                  <Image src={c.src} alt={c.alt} width={1179} height={820} sizes="(min-width:1024px) 340px, (min-width:640px) 45vw, 90vw" className="h-auto w-full" />
                  <span className="sr-only">(opens full size in a new tab)</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-20 sm:pb-24">
        <div className="container-x">
          <Reveal><SectionHeading eyebrow="Married 27+ Years" title={d.galleryTitle as string} text={d.galleryText as string} center /></Reveal>
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-3">
            {GALLERY.map((p) => (
              <StaggerItem key={p.src} className="relative aspect-[4/5] overflow-hidden rounded-[24px] shadow-soft">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width:640px) 33vw, 92vw" className="object-cover transition duration-700 hover:scale-105" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Faith & philosophy */}
      <section className="section bg-sage-light/60">
        <div className="container-x">
          <Reveal><SectionHeading eyebrow={d.philosophyEyebrow as string} title={d.philosophyTitle as string} center /></Reveal>
          <Stagger as="ul" className="mt-14 grid gap-6 md:grid-cols-3">
            {((d.pillars as string[]) || []).map((v, i) => {
              const [t, x] = splitPair(v);
              const I = PILLAR_ICONS[i % PILLAR_ICONS.length];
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

      <CtaBanner title={d.ctaTitle as string} text={d.ctaText as string} image={IMG.sunrise} phone={s.phone} />
    </>
  );
}
