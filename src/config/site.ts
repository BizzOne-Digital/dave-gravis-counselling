export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://twoofuscoaching.ca").replace(/\/$/, "");

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/get-a-quote", label: "Get a Quote" },
  { href: "/contact", label: "Contact" },
] as const;

export const QUOTE_PACKAGES = [
  { value: "clarity-reset", label: "Clarity & Reset" },
  { value: "foundation-alignment", label: "Foundation & Alignment" },
  { value: "deep-renewal", label: "Deep Renewal & Transformation" },
  { value: "free-consultation", label: "Free Consultation" },
  { value: "not-sure", label: "Not Sure Yet" },
] as const;

export const INTERESTS = [
  { value: "relationship", label: "Couples & Relationship Coaching" },
  { value: "spiritual", label: "Individual Spiritual Counselling" },
  { value: "family", label: "Family Dynamics Coaching" },
  { value: "both", label: "More than one" },
  { value: "not-sure", label: "Not Sure Yet" },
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
