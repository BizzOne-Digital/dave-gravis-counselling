import "server-only";
import { unstable_cache } from "next/cache";
import { connectDB, hasDatabase } from "./mongodb";
import { SiteSettings, PageContent, Service, CoachingPackage, Coach, FAQ } from "@/models";
import { CACHE_TAGS } from "@/config/site";
import { DEFAULT_SETTINGS, DEFAULT_PAGES, DEFAULT_SERVICES, DEFAULT_PACKAGES, DEFAULT_COACHES, DEFAULT_FAQS } from "@/config/defaults";
import type { SettingsDTO, PageData, ServiceDTO, PackageDTO, CoachDTO, FaqDTO } from "@/types";
import { plain } from "./utils";

/**
 * Public content is cached in the Next.js data cache and invalidated by tag
 * whenever an admin saves changes. If the database is unreachable the
 * site falls back to the built-in business content instead of failing.
 */
async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!hasDatabase()) return fallback;
  try {
    return await fn();
  } catch (e) {
    console.error("[data] falling back to defaults:", (e as Error).message);
    return fallback;
  }
}

const opts = (tag: string) => ({ tags: [tag], revalidate: 3600 });

const settingsCached = unstable_cache(
  async () => {
    await connectDB();
    const doc = await SiteSettings.findOne({ key: "main" }).select("-_id -__v -key -createdAt -updatedAt").lean();
    return doc ? { ...DEFAULT_SETTINGS, ...plain<Partial<SettingsDTO>>(doc) } : DEFAULT_SETTINGS;
  },
  ["settings"],
  opts(CACHE_TAGS.settings),
);
export const getSettings = () => safe(settingsCached, DEFAULT_SETTINGS);

const pageCached = unstable_cache(
  async (key: string) => {
    await connectDB();
    const doc = await PageContent.findOne({ key }).select("data").lean();
    return { ...(DEFAULT_PAGES[key] || {}), ...((doc?.data as PageData) || {}) };
  },
  ["page"],
  opts(CACHE_TAGS.pages),
);
export const getPage = (key: string) => safe(() => pageCached(key), DEFAULT_PAGES[key] || {});

function listCached<T>(name: string, tag: string, loader: () => Promise<unknown[]>, fallback: T[]) {
  const cached = unstable_cache(
    async () => {
      await connectDB();
      const rows = await loader();
      return rows.length ? plain<T[]>(rows) : fallback;
    },
    [name],
    opts(tag),
  );
  return () => safe(cached, fallback);
}

export const getServices = listCached<ServiceDTO>(
  "services",
  CACHE_TAGS.services,
  () => Service.find({ enabled: true }).sort({ order: 1 }).select("-__v").lean(),
  DEFAULT_SERVICES,
);
export const getPackages = listCached<PackageDTO>(
  "packages",
  CACHE_TAGS.packages,
  () => CoachingPackage.find({ enabled: true }).sort({ order: 1 }).select("-__v").lean(),
  DEFAULT_PACKAGES,
);
export const getCoaches = listCached<CoachDTO>(
  "coaches",
  CACHE_TAGS.coaches,
  () => Coach.find({ enabled: true }).sort({ order: 1 }).select("-__v").lean(),
  DEFAULT_COACHES,
);
export const getFaqs = listCached<FaqDTO>(
  "faqs",
  CACHE_TAGS.faqs,
  () => FAQ.find({ enabled: true }).sort({ order: 1 }).select("-__v").lean(),
  DEFAULT_FAQS,
);
