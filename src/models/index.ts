import mongoose, { Schema, model, models, type Model, type InferSchemaType } from "mongoose";

/* ---------- Admin & sessions ---------- */
const AdminUserSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, default: "Admin" },
    lastLoginAt: Date,
  },
  { timestamps: true },
);

const SessionSchema = new Schema(
  {
    tokenHash: { type: String, required: true, unique: true },
    userId: { type: Schema.Types.ObjectId, ref: "AdminUser", required: true },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
  },
  { timestamps: true },
);

const RateLimitSchema = new Schema({
  key: { type: String, required: true, unique: true },
  count: { type: Number, default: 0 },
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
});

/* ---------- Content ---------- */
const SiteSettingsSchema = new Schema(
  {
    key: { type: String, default: "main", unique: true },
    businessName: { type: String, required: true },
    subtitle: String,
    tagline: String,
    description: String,
    phone: { type: String, required: true },
    email: { type: String, required: true },
    serviceArea: String,
    established: String,
    brandMark: String,
    footerText: String,
    contactMethods: [String],
    seoTitle: String,
    seoDescription: String,
    ogImage: String,
    privacyText: String,
    disclaimer: String,
  },
  { timestamps: true },
);

const PageContentSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
);

const ServiceSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    provider: String,
    price: String,
    icon: { type: String, default: "sprout" },
    shortDescription: String,
    description: String,
    approach: String,
    image: String,
    points: [String],
    ctaLabel: String,
    order: { type: Number, default: 0, index: true },
    enabled: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const CoachingPackageSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    group: { type: String, enum: ["free", "solo", "joint"], default: "solo", index: true },
    name: { type: String, required: true },
    icon: { type: String, default: "sprout" },
    priceLabel: { type: String, required: true },
    priceFrom: Number,
    sessions: String,
    sessionDuration: String,
    programDuration: String,
    bestFor: String,
    description: String,
    features: [String],
    ctaLabel: String,
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0, index: true },
    enabled: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const CoachSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    role: String,
    photo: String,
    bio: String,
    qualifications: [String],
    certificationUrl: String,
    order: { type: Number, default: 0 },
    enabled: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const FAQSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    question: { type: String, required: true },
    answer: { type: String, required: true },
    order: { type: Number, default: 0 },
    enabled: { type: Boolean, default: true },
  },
  { timestamps: true },
);

/* ---------- Inquiries ---------- */
const InquirySchema = new Schema(
  {
    type: { type: String, enum: ["consultation", "contact"], required: true, index: true },
    status: { type: String, enum: ["new", "contacted", "resolved"], default: "new", index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    phone: String,
    interest: String,
    package: String,
    sessionType: String,
    contactMethod: String,
    timezone: String,
    subject: String,
    message: String,
    emailSent: { type: Boolean, default: false },
    fingerprint: { type: String, index: true },
  },
  { timestamps: true },
);
InquirySchema.index({ createdAt: -1 });
InquirySchema.index({ name: "text", email: "text", message: "text", subject: "text" });

/* ---------- Uploads ---------- */
const StoredUploadSchema = new Schema(
  {
    folder: { type: String, required: true, enum: ["products", "gallery", "pages", "misc"] },
    filename: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    data: { type: Buffer, required: true, select: false },
  },
  { timestamps: true },
);
StoredUploadSchema.index({ folder: 1, filename: 1 }, { unique: true });

function getModel<T extends Schema>(name: string, schema: T) {
  return (models[name] as Model<InferSchemaType<T>>) || model(name, schema);
}

export const AdminUser = getModel("AdminUser", AdminUserSchema);
export const Session = getModel("Session", SessionSchema);
export const RateLimit = getModel("RateLimit", RateLimitSchema);
export const SiteSettings = getModel("SiteSettings", SiteSettingsSchema);
export const PageContent = getModel("PageContent", PageContentSchema);
export const Service = getModel("Service", ServiceSchema);
export const CoachingPackage = getModel("CoachingPackage", CoachingPackageSchema);
export const Coach = getModel("Coach", CoachSchema);
export const FAQ = getModel("FAQ", FAQSchema);
export const Inquiry = getModel("Inquiry", InquirySchema);
export const StoredUpload = getModel("StoredUpload", StoredUploadSchema);

export { mongoose };
