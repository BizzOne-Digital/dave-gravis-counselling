import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { StoredUpload } from "@/models";
import { guardApi, NO_STORE } from "@/lib/auth";
import { isReferenced } from "@/lib/uploads";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const denied = await guardApi(req);
  if (denied) return denied;
  const page = Math.max(1, Number(req.nextUrl.searchParams.get("page")) || 1);
  await connectDB();
  const [rows, total] = await Promise.all([
    StoredUpload.find().sort({ createdAt: -1 }).skip((page - 1) * 30).limit(30).select("folder filename mimeType size createdAt").lean(),
    StoredUpload.countDocuments(),
  ]);
  const items = await Promise.all(
    rows.map(async (r) => {
      const url = `/api/uploads/${r.folder}/${r.filename}`;
      return { ...r, url, inUse: await isReferenced(url) };
    }),
  );
  return NextResponse.json({ items, total, page, pages: Math.max(1, Math.ceil(total / 30)) }, { headers: NO_STORE });
}
