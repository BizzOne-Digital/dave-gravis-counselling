import { NextResponse, type NextRequest } from "next/server";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { StoredUpload } from "@/models";
import { guardApi, NO_STORE } from "@/lib/auth";
import { deleteUploadIfUnused } from "@/lib/uploads";

export const runtime = "nodejs";

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const denied = await guardApi(req);
  if (denied) return denied;
  const { id } = await params;
  if (!isValidObjectId(id)) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  await connectDB();
  const doc = await StoredUpload.findById(id).select("folder filename").lean();
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const ok = await deleteUploadIfUnused(`/api/uploads/${doc.folder}/${doc.filename}`);
  if (!ok) {
    return NextResponse.json({ error: "This image is still used on the website. Replace it there first." }, { status: 409 });
  }
  return NextResponse.json({ success: true }, { headers: NO_STORE });
}
