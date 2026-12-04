import "server-only";
import { randomBytes } from "crypto";
import { connectDB } from "./mongodb";
import { StoredUpload, PageContent, SiteSettings, Service, Coach } from "@/models";
import { UPLOAD_FOLDERS, type UploadFolder } from "@/config/site";

export const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export const isFolder = (f: string): f is UploadFolder => (UPLOAD_FOLDERS as readonly string[]).includes(f);
export const FILENAME_RE = /^[a-z0-9-]{8,80}\.(jpg|png|webp|gif)$/;

/** Checks the real file signature (magic bytes), not just the declared MIME type. */
export function sniffMime(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  if (buf.toString("ascii", 0, 6) === "GIF87a" || buf.toString("ascii", 0, 6) === "GIF89a") return "image/gif";
  return null;
}

export function uniqueFilename(mime: string) {
  return `${Date.now().toString(36)}-${randomBytes(8).toString("hex")}.${ALLOWED_TYPES[mime]}`;
}

export function parseUploadUrl(url: string) {
  const m = /^\/(?:api\/)?uploads\/([a-z]+)\/([^/?#]+)$/.exec(url);
  if (!m || !isFolder(m[1]) || !FILENAME_RE.test(m[2])) return null;
  return { folder: m[1], filename: m[2] };
}

/** Collects every upload URL referenced in a value (deep). */
export function collectUploadUrls(value: unknown, out = new Set<string>()) {
  if (typeof value === "string") {
    if (parseUploadUrl(value)) out.add(value.replace(/^\/uploads\//, "/api/uploads/"));
  } else if (Array.isArray(value)) value.forEach((v) => collectUploadUrls(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => collectUploadUrls(v, out));
  return out;
}

async function isReferenced(url: string) {
  const { filename } = parseUploadUrl(url)!;
  const re = new RegExp(filename.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const sources = await Promise.all([
    PageContent.find().select("data").lean(),
    SiteSettings.find().select("brandMark ogImage").lean(),
    Service.find().select("image").lean(),
    Coach.find().select("photo").lean(),
  ]);
  return re.test(JSON.stringify(sources));
}

/** Deletes an uploaded image only if no content document still references it. */
export async function deleteUploadIfUnused(url: string) {
  const parsed = parseUploadUrl(url);
  if (!parsed) return false;
  await connectDB();
  if (await isReferenced(url)) return false;
  const r = await StoredUpload.deleteOne(parsed);
  return r.deletedCount > 0;
}

/** Call after saving a document: removes images that were replaced or removed. */
export async function cleanupReplacedImages(before: unknown, after: unknown) {
  const prev = collectUploadUrls(before);
  const next = collectUploadUrls(after);
  for (const url of prev) if (!next.has(url)) await deleteUploadIfUnused(url).catch(() => false);
}

export { isReferenced };
