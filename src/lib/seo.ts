import type { Metadata } from "next";
import { SITE_URL } from "@/config/site";
import { IMG } from "@/config/defaults";
import type { SettingsDTO, ServiceDTO } from "@/types";

export function pageMeta(opts: { title: string; description: string; path: string; image?: string; s: SettingsDTO; absoluteTitle?: boolean }): Metadata {
  const image = opts.image || opts.s.ogImage || IMG.social;
  const url = `${SITE_URL}${opts.path}`;
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: opts.s.businessName,
      locale: "en_CA",
      title: opts.title,
      description: opts.description,
      images: [{ url: image, width: 1200, height: 630, alt: `${opts.s.businessName} — ${opts.s.tagline}` }],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [image] },
  };
}

export function orgSchema(s: SettingsDTO, services: ServiceDTO[]) {
  const org = {
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: s.businessName,
    alternateName: "2 of Us Coaching",
    description: s.description,
    url: SITE_URL,
    telephone: `+1-${s.phone}`,
    email: s.email,
    foundingDate: s.established,
    areaServed: { "@type": "Country", name: "Canada" },
    parentOrganization: { "@type": "Organization", name: "Dave Gravis Counselling" },
    employee: [
      { "@type": "Person", name: "Dave Gravis", jobTitle: "Spiritual Counsellor & Certified Relationship Coach" },
      { "@type": "Person", name: "Marni Oswald", jobTitle: "Certified Relationship Coach" },
    ],
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      org,
      ...services.map((sv) => ({
        "@type": "Service",
        name: `Online ${sv.title}`,
        serviceType: sv.title,
        description: sv.shortDescription,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Canada" },
        availableChannel: { "@type": "ServiceChannel", name: "Zoom video sessions" },
      })),
    ],
  };
}
