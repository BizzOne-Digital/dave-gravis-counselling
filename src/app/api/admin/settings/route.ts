import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { SiteSettings } from "@/models";
import { guardApi, NO_STORE } from "@/lib/auth";
import { settingsSchema } from "@/lib/validation";
import { DEFAULT_SETTINGS } from "@/config/defaults";
import { refreshPublic } from "@/lib/revalidate";
import { cleanupReplacedImages } from "@/lib/uploads";
import { CACHE_TAGS } from "@/config/site";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const denied = await guardApi(req);
  if (denied) return denied;
  await connectDB();
  const doc = await SiteSettings.findOne({ key: "main" }).select("-__v -_id -key").lean();
  return NextResponse.json({ settings: { ...DEFAULT_SETTINGS, ...(doc || {}) } }, { headers: NO_STORE });
}

export async function PUT(req: NextRequest) {
  const denied = await guardApi(req);
  if (denied) return denied;
  const parsed = settingsSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the fields.", fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  await connectDB();
  const before = await SiteSettings.findOne({ key: "main" }).lean();
  await SiteSettings.updateOne({ key: "main" }, { $set: parsed.data }, { upsert: true });
  await cleanupReplacedImages(before, parsed.data);
  refreshPublic(CACHE_TAGS.settings);
  return NextResponse.json({ success: true }, { headers: NO_STORE });
}
