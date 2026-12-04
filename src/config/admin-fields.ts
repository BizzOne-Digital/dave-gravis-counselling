import type { FieldDef } from "@/components/admin/FieldsForm";
import { DEFAULT_PAGES } from "./defaults";
import { ICON_NAMES } from "./icon-names";

const base: FieldDef[] = [
  { name: "order", label: "Display order", type: "number", help: "Lower numbers show first." },
  { name: "enabled", label: "Visible on website", type: "checkbox" },
  { name: "slug", label: "URL slug / anchor", type: "text", help: "Leave blank to generate automatically." },
];

export const COLLECTION_FIELDS: Record<string, { title: string; titleField: string; fields: FieldDef[]; folder: "products" | "gallery" | "pages" | "misc" }> = {
  services: {
    title: "Services",
    titleField: "title",
    folder: "pages",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "icon", label: "Icon", type: "select", options: ICON_NAMES },
      { name: "shortDescription", label: "Short description (cards & SEO)", type: "textarea", rows: 2 },
      { name: "description", label: "Main description", type: "textarea", rows: 5 },
      { name: "approach", label: "Approach / how it works (Services page)", type: "textarea", rows: 4, help: "Separate paragraphs with a blank line." },
      { name: "points", label: "Areas of support", type: "list" },
      { name: "image", label: "Image (1200 × 900 px)", type: "image", folder: "pages" },
      { name: "ctaLabel", label: "Button label", type: "text" },
      ...base,
    ],
  },
  packages: {
    title: "Coaching Packages",
    titleField: "name",
    folder: "products",
    fields: [
      { name: "name", label: "Package name", type: "text" },
      { name: "icon", label: "Icon", type: "select", options: ICON_NAMES },
      { name: "priceLabel", label: "Price label (CAD shown automatically)", type: "text", help: "e.g. $100 or $400–$600" },
      { name: "priceFrom", label: "Starting price (number)", type: "number" },
      { name: "sessions", label: "Number of sessions", type: "text" },
      { name: "sessionDuration", label: "Session duration", type: "text" },
      { name: "programDuration", label: "Program duration", type: "text" },
      { name: "ctaLabel", label: "Button label", type: "text" },
      { name: "bestFor", label: "Best for", type: "textarea", rows: 3 },
      { name: "description", label: "Description", type: "textarea", rows: 3 },
      { name: "features", label: "Included features", type: "list", rows: 7 },
      { name: "featured", label: "Highlight this package", type: "checkbox" },
      { name: "compareIntake", label: "Comparison: intake / assessment", type: "text", help: "Leave blank if not included." },
      { name: "compareExercises", label: "Comparison: personalized exercises", type: "text" },
      { name: "compareSupport", label: "Comparison: between-session support", type: "text" },
      { name: "compareReviews", label: "Comparison: progress reviews", type: "text" },
      { name: "comparePriority", label: "Comparison: priority scheduling", type: "text" },
      ...base,
    ],
  },
  coaches: {
    title: "Coaches",
    titleField: "name",
    folder: "gallery",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "role", label: "Role / headline", type: "text" },
      { name: "photo", label: "Portrait photo (800 × 1000 px)", type: "image", folder: "gallery" },
      { name: "bio", label: "Biography", type: "textarea", rows: 6, help: "Shown on the About page. Separate paragraphs with a blank line." },
      { name: "qualifications", label: "Qualifications & certifications", type: "list" },
      { name: "certificationUrl", label: "Certification link", type: "url", help: "Full https:// link to the certification." },
      ...base,
    ],
  },
  faqs: {
    title: "FAQs",
    titleField: "question",
    folder: "misc",
    fields: [
      { name: "question", label: "Question", type: "text", full: true },
      { name: "answer", label: "Answer", type: "textarea", rows: 4 },
      ...base,
    ],
  },
};

export const SETTINGS_FIELDS: FieldDef[] = [
  { name: "businessName", label: "Business name", type: "text" },
  { name: "subtitle", label: "Business subtitle", type: "text" },
  { name: "tagline", label: "Tagline (header)", type: "text" },
  { name: "established", label: "Year established", type: "text" },
  { name: "phone", label: "Phone number", type: "text" },
  { name: "email", label: "Email address", type: "text" },
  { name: "serviceArea", label: "Service area", type: "text", full: true },
  { name: "contactMethods", label: "Available contact methods", type: "list", rows: 3 },
  { name: "description", label: "Business description (structured data)", type: "textarea", rows: 3 },
  { name: "footerText", label: "Footer text", type: "textarea", rows: 3 },
  { name: "brandMark", label: "Logo / brand mark (optional — hearts icon used if empty)", type: "image", folder: "misc" },
  { name: "seoTitle", label: "Homepage SEO title", type: "text", full: true },
  { name: "seoDescription", label: "Homepage meta description", type: "textarea", rows: 2 },
  { name: "ogImage", label: "Social sharing image (1200 × 630 px)", type: "image", folder: "misc" },
  { name: "privacyText", label: "Privacy information (draft — requires client approval)", type: "textarea", rows: 7 },
  { name: "disclaimer", label: "Not-an-emergency-service notice", type: "textarea", rows: 3 },
];

export const PAGE_LABELS: Record<string, string> = {
  home: "Home",
  about: "About Us",
  services: "Services",
  quote: "Get a Quote",
  contact: "Contact",
};

const humanize = (k: string) => k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

/** Builds grouped field definitions from the default page content shape. */
export function pageFieldGroups(key: string) {
  const groups: Record<string, FieldDef[]> = {};
  for (const [name, val] of Object.entries(DEFAULT_PAGES[key] || {})) {
    const group = humanize(name.split(/(?=[A-Z])/)[0]);
    const isImage = /image/i.test(name);
    const type: FieldDef["type"] = Array.isArray(val) ? "list" : isImage ? "image" : val.length > 110 || val.includes("\n") ? "textarea" : "text";
    const help = Array.isArray(val) && val.some((x) => x.includes("|")) ? "One per line, formatted as: Title | Description" : type === "textarea" ? "Separate paragraphs with a blank line." : undefined;
    (groups[group] ||= []).push({ name, label: humanize(name), type, help, folder: "pages", rows: type === "textarea" ? Math.min(8, Math.ceil(val.length / 90) + 1) : undefined });
  }
  return groups;
}
