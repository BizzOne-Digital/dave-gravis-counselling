import { Hero } from "@/components/home/Hero";
import { Welcome, CoreServices, HowWeWork, CoCoaching, PricingSummary, Coaches, WhyChooseUs } from "@/components/home/Sections";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { SectionHeading } from "@/components/shared/Decor";
import { Reveal } from "@/components/animations/Reveal";
import { JsonLd } from "@/components/shared/JsonLd";
import { getCoaches, getFaqs, getPackages, getPage, getServices, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { resolveImage } from "@/lib/utils";
import { IMG } from "@/config/defaults";
import type { PageData } from "@/types";

export const revalidate = 3600;

export async function generateMetadata() {
  const s = await getSettings();
  return pageMeta({ s, path: "/", title: s.seoTitle, description: s.seoDescription, absoluteTitle: true });
}

export default async function HomePage() {
  const [s, d, services, packages, coaches, faqs] = await Promise.all([
    getSettings(), getPage("home"), getServices(), getPackages(), getCoaches(), getFaqs(),
  ]);
  const page: PageData = {
    ...d,
    established: s.established,
    heroImage: resolveImage(d.heroImage as string, IMG.heroDesktop),
    heroImageMobile: resolveImage(d.heroImageMobile as string, IMG.heroMobile),
    welcomeImage: resolveImage(d.welcomeImage as string, IMG.welcome),
    welcomeImageAlt: resolveImage(d.welcomeImageAlt as string, IMG.welcomeAlt),
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <JsonLd data={faqLd} />
      <Hero d={page} inset={page.welcomeImage as string} />
      <Welcome d={page} />
      <CoreServices d={page} services={services.map((x) => ({ ...x, image: resolveImage(x.image, x.slug.includes("spirit") ? IMG.spiritual : IMG.relationship) }))} />
      <CoCoaching d={{ ...page, coCoachImage: resolveImage(page.coCoachImage as string, IMG.beach) }} />
      <HowWeWork d={page} />
      <PricingSummary d={page} packages={packages} />
      <Coaches d={page} coaches={coaches} />
      <WhyChooseUs d={page} />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal dir="left"><SectionHeading eyebrow={page.faqEyebrow as string} title={page.faqTitle as string} text={(page.faqText as string) || `Can’t find what you’re looking for? Call or text us at ${s.phone}.`} /></Reveal>
          <Reveal dir="right"><FaqAccordion faqs={faqs} /></Reveal>
        </div>
      </section>
      <CtaBanner title={page.ctaTitle as string} text={page.ctaText as string} image={resolveImage(page.ctaImage as string, IMG.forestLight)} phone={s.phone} />
    </>
  );
}
