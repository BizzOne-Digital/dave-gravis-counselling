export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://twoofuscoaching.ca").replace(/\/$/, "");

export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

export const NAV: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/services",
    label: "Services",
    children: [
      { href: "/services#spiritual-counselling", label: "Individual Spiritual Counselling" },
      { href: "/services#premarital-co-coaching", label: "Premarital Co-Coaching" },
      { href: "/services#relationship-co-coaching", label: "Marital & Relationship Co-Coaching" },
    ],
  },
  { href: "/why-co-coaching", label: "Why Co-Coaching?" },
  { href: "/about", label: "About Us" },
  { href: "/pricing", label: "Pricing & Packages" },
  { href: "/faq", label: "FAQ" },
];

export const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/why-co-coaching", label: "Why Co-Coaching?" },
  { href: "/pricing", label: "Pricing & Packages" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const QUOTE_PACKAGES = [
  { value: "free-consultation", label: "Free 15-Minute Consultation" },
  { value: "solo-single", label: "Solo — Single Session ($75)" },
  { value: "solo-4", label: "Solo — 4-Session Renewal Package ($280)" },
  { value: "solo-6", label: "Solo — 6-Session Transformation Package ($400)" },
  { value: "joint-single", label: "Joint — Single Session ($125)" },
  { value: "joint-4", label: "Joint — 4-Session Alignment Package ($460)" },
  { value: "joint-6", label: "Joint — 6-Session Foundation Package ($675)" },
  { value: "not-sure", label: "Not Sure Yet" },
] as const;

export const INTERESTS = [
  { value: "spiritual", label: "Individual Spiritual Counselling (Dave — Solo)" },
  { value: "premarital", label: "Premarital Co-Coaching (Dave & Marni — Joint)" },
  { value: "relationship", label: "Marital & Relationship Co-Coaching (Dave & Marni — Joint)" },
  { value: "not-sure", label: "Not Sure Yet" },
] as const;

export const TIMEZONES = [
  { value: "pacific", label: "Pacific (BC)" },
  { value: "mountain", label: "Mountain (AB)" },
  { value: "central", label: "Central (SK, MB)" },
  { value: "eastern", label: "Eastern (ON, QC)" },
  { value: "atlantic", label: "Atlantic (NB, NS, PEI)" },
  { value: "newfoundland", label: "Newfoundland" },
] as const;

export const UPLOAD_FOLDERS = ["products", "gallery", "pages", "misc"] as const;
export type UploadFolder = (typeof UPLOAD_FOLDERS)[number];

/**
 * Vercel serverless functions reject request bodies over 4.5 MB, so the
 * deployable upload limit is 4 MB (multipart overhead included).
 */
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
export const MAX_UPLOAD_LABEL = "4 MB";

export const CACHE_TAGS = {
  settings: "settings",
  pages: "pages",
  services: "services",
  packages: "packages",
  coaches: "coaches",
  faqs: "faqs",
} as const;

export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "")}`;
