import { z } from "zod";
import { QUOTE_PACKAGES, INTERESTS, TIMEZONES } from "@/config/site";

const phoneRe = /^[+()\d\s.-]{7,20}$/;
const name = z.string().trim().min(2, "Please enter your name").max(100);
const email = z.string().trim().toLowerCase().email("Please enter a valid email address").max(160);
const consent = z.literal(true, { error: "Please confirm your consent to be contacted" });
const spam = { website: z.string().max(500).optional(), startedAt: z.number().optional() };

export const consultationSchema = z.object({
  name,
  email,
  phone: z.string().trim().regex(phoneRe, "Please enter a valid phone number"),
  interest: z.enum(INTERESTS.map((i) => i.value) as [string, ...string[]], { error: "Please choose an option" }),
  package: z.enum(QUOTE_PACKAGES.map((p) => p.value) as [string, ...string[]], { error: "Please choose an option" }),
  sessionType: z.enum(["individual", "couple", "family"], { error: "Please choose who the sessions are for" }),
  contactMethod: z.enum(["phone", "text", "email"], { error: "Please choose a contact method" }),
  timezone: z.enum(TIMEZONES.map((t) => t.value) as [string, ...string[]], { error: "Please choose your time zone" }),
  message: z.string().trim().max(600, "Please keep your message under 600 characters").optional().or(z.literal("")),
  consent,
  ...spam,
});
export type ConsultationInput = z.input<typeof consultationSchema>;

export const contactSchema = z.object({
  name,
  email,
  phone: z.string().trim().regex(phoneRe, "Please enter a valid phone number").optional().or(z.literal("")),
  subject: z.string().trim().min(2, "Please add a subject").max(140),
  message: z.string().trim().min(10, "Please write a short message").max(1500),
  consent,
  ...spam,
});
export type ContactInput = z.input<typeof contactSchema>;

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(160),
  password: z.string().min(1).max(200),
});

/* ---------- Admin content schemas ---------- */
const str = (max = 4000) => z.string().max(max).optional().default("");
const list = z.array(z.string().max(500)).max(40).optional().default([]);
const urlOrEmpty = z
  .string()
  .max(1000)
  .refine((v) => v === "" || v.startsWith("/") || /^https:\/\//.test(v), "Must be an https:// URL or site path")
  .optional()
  .default("");

const base = {
  slug: z.string().trim().max(80).optional(),
  order: z.coerce.number().int().min(0).max(999).optional().default(0),
  enabled: z.boolean().optional().default(true),
};

export const collectionSchemas = {
  services: z.object({
    ...base,
    title: z.string().trim().min(2).max(120),
    provider: str(120),
    price: str(120),
    icon: str(30),
    shortDescription: str(500),
    description: str(3000),
    approach: str(3000),
    image: urlOrEmpty,
    points: list,
    ctaLabel: str(60),
  }),
  packages: z.object({
    ...base,
    group: z.enum(["free", "solo", "joint"]).optional().default("solo"),
    name: z.string().trim().min(2).max(120),
    icon: str(30),
    priceLabel: z.string().trim().min(1).max(40),
    priceFrom: z.coerce.number().min(0).max(100000).optional().default(0),
    sessions: str(60),
    sessionDuration: str(60),
    programDuration: str(60),
    bestFor: str(1000),
    description: str(2000),
    features: list,
    ctaLabel: str(60),
    featured: z.boolean().optional().default(false),
  }),
  coaches: z.object({
    ...base,
    name: z.string().trim().min(2).max(100),
    role: str(120),
    photo: urlOrEmpty,
    bio: str(4000),
    qualifications: list,
    certificationUrl: urlOrEmpty,
  }),
  faqs: z.object({
    ...base,
    question: z.string().trim().min(5).max(300),
    answer: z.string().trim().min(5).max(3000),
  }),
} as const;
export type CollectionName = keyof typeof collectionSchemas;

export const settingsSchema = z.object({
  businessName: z.string().trim().min(2).max(120),
  subtitle: str(200),
  tagline: str(200),
  description: str(600),
  phone: z.string().trim().regex(phoneRe),
  email: z.string().trim().email(),
  serviceArea: str(200),
  established: str(10),
  brandMark: urlOrEmpty,
  footerText: str(600),
  contactMethods: list,
  seoTitle: str(160),
  seoDescription: str(320),
  ogImage: urlOrEmpty,
  privacyText: str(5000),
  disclaimer: str(1500),
});

export const pageDataSchema = z.record(z.string().max(60), z.union([z.string().max(6000), z.array(z.string().max(600)).max(40)]));
