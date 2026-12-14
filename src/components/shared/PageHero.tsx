import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { Leafy } from "./Decor";

/** Inner-page hero with nature imagery and a cream-to-transparent gradient. */
export function PageHero({ eyebrow, title, text, image, children, hideImageOnMobile = false }: { eyebrow?: string; title: string; text?: string; image: string; children?: React.ReactNode; hideImageOnMobile?: boolean }) {
  return (
    <section className="relative isolate overflow-hidden bg-cream">
      <Image src={image} alt="" fill priority sizes="100vw" className={`-z-20 animate-kenburns object-cover ${hideImageOnMobile ? "hidden md:block" : ""}`} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cream via-cream/90 to-cream/20 md:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-cream to-transparent" />
      <Leafy className="right-[8%] top-10 hidden h-28 w-28 text-sage lg:block" />
      <div className="container-x py-20 sm:py-24 lg:py-32">
        <Reveal className="max-w-2xl">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="h-display mt-5">{title}</h1>
          {text && <p className="lead mt-6 max-w-xl">{text}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
