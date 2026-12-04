import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { StoredUpload } from "@/models";
import { guardApi, NO_STORE } from "@/lib/auth";
import { ALLOWED_TYPES, isFolder, sniffMime, uniqueFilename } from "@/lib/uploads";
import { MAX_UPLOAD_BYTES, MAX_UPLOAD_LABEL } from "@/config/site";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const denied = await guardApi(req);
  if (denied) return denied;

  const len = Number(req.headers.get("content-length") || 0);
  if (len > MAX_UPLOAD_BYTES + 64 * 1024) {
    return NextResponse.json({ error: `File is too large. Maximum size is ${MAX_UPLOAD_LABEL}.` }, { status: 413 });
  }
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid upload" }, { status: 400 });
  }
  const file = form.get("file");
  const folder = String(form.get("folder") || "");
  if (!isFolder(folder)) return NextResponse.json({ error: "Invalid folder" }, { status: 400 });
  if (!(file instanceof File)) return NextResponse.json({ error: "No file provided" }, { status: 400 });
  if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json({ error: `File must be under ${MAX_UPLOAD_LABEL}.` }, { status: 413 });
  }
  if (!ALLOWED_TYPES[file.type]) {
    return NextResponse.json({ error: "Only JPEG, PNG, WEBP or GIF images are allowed." }, { status: 415 });
  }
  const buf = Buffer.from(await file.arrayBuffer());
  const real = sniffMime(buf);
  if (!real || real !== file.type) {
    return NextResponse.json({ error: "File contents do not match an allowed image type." }, { status: 415 });
  }

  await connectDB();
  const filename = uniqueFilename(real);
  await StoredUpload.create({ folder, filename, mimeType: real, size: buf.length, data: buf });
  return NextResponse.json(
    { success: true, url: `/api/uploads/${folder}/${filename}`, filename, size: buf.length, folder },
    { headers: NO_STORE },
  );
}
