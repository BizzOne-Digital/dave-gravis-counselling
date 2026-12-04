import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { PageContent } from "@/models";
import { guardApi, NO_STORE } from "@/lib/auth";
import { pageDataSchema } from "@/lib/validation";
import { DEFAULT_PAGES } from "@/config/defaults";
import { CACHE_TAGS } from "@/config/site";
import { refreshPublic } from "@/lib/revalidate";
import { cleanupReplacedImages } from "@/lib/uploads";

export const runtime = "nodejs";
type Ctx = { params: Promise<{ key: string }> };

export async function GET(req: NextRequest, { params }: Ctx) {
  const denied = await guardApi(req);
  if (denied) return denied;
  const { key } = await params;
  if (!DEFAULT_PAGES[key]) return NextResponse.json({ error: "Unknown page" }, { status: 404 });
  await connectDB();
  const doc = await PageContent.findOne({ key }).lean();
  return NextResponse.json({ data: { ...DEFAULT_PAGES[key], ...((doc?.data as object) || {}) } }, { headers: NO_STORE });
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  const denied = await guardApi(req);
  if (denied) return denied;
  const { key } = await params;
  if (!DEFAULT_PAGES[key]) return NextResponse.json({ error: "Unknown page" }, { status: 404 });
  const parsed = pageDataSchema.safeParse((await req.json().catch(() => ({}))).data);
  if (!parsed.success) return NextResponse.json({ error: "Invalid content" }, { status: 422 });
  // Only keys known to the page are stored.
  const data = Object.fromEntries(Object.entries(parsed.data).filter(([k]) => k in DEFAULT_PAGES[key]));
  await connectDB();
  const before = await PageContent.findOne({ key }).lean();
  await PageContent.updateOne({ key }, { $set: { data } }, { upsert: true });
  await cleanupReplacedImages(before?.data, data);
  refreshPublic(CACHE_TAGS.pages);
  return NextResponse.json({ success: true }, { headers: NO_STORE });
}
