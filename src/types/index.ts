export type PageValue = string | string[];
export type PageData = Record<string, PageValue>;

export interface SettingsDTO {
  businessName: string;
  subtitle: string;
  tagline: string;
  description: string;
  phone: string;
  email: string;
  serviceArea: string;
  established: string;
  brandMark: string;
  footerText: string;
  contactMethods: string[];
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  privacyText: string;
  disclaimer: string;
}

interface Orderable {
  _id: string;
  slug: string;
  order: number;
  enabled: boolean;
}

export interface ServiceDTO extends Orderable {
  title: string;
  provider: string;
  price: string;
  icon: string;
  shortDescription: string;
  description: string;
  approach: string;
  image: string;
  points: string[];
  ctaLabel: string;
}

export type PackageGroup = "free" | "solo" | "joint";

export interface PackageDTO extends Orderable {
  group: PackageGroup;
  name: string;
  icon: string;
  priceLabel: string;
  priceFrom: number;
  sessions: string;
  sessionDuration: string;
  programDuration: string;
  bestFor: string;
  description: string;
  features: string[];
  ctaLabel: string;
  featured: boolean;
}

export interface CoachDTO extends Orderable {
  name: string;
  role: string;
  photo: string;
  bio: string;
  qualifications: string[];
  certificationUrl: string;
}

export interface FaqDTO extends Orderable {
  question: string;
  answer: string;
}

export interface InquiryDTO {
  _id: string;
  type: "consultation" | "contact";
  status: "new" | "contacted" | "resolved";
  name: string;
  email: string;
  phone?: string;
  interest?: string;
  package?: string;
  sessionType?: string;
  contactMethod?: string;
  timezone?: string;
  subject?: string;
  message?: string;
  emailSent: boolean;
  createdAt: string;
}
