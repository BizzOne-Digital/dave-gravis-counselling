import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { StoredUpload } from "@/models";
import { FILENAME_RE, isFolder } from "@/lib/uploads";

export const runtime = "nodejs";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ folder: string; filename: string }> }) {
  const { folder, filename } = await params;
  // Strict whitelist + pattern match rejects traversal (../, encoded slashes, etc.).
  if (!isFolder(folder) || !FILENAME_RE.test(filename)) {
    return new NextResponse("Not found", { status: 404 });
  }
  try {
    await connectDB();
    const doc = await StoredUpload.findOne({ folder, filename }).select("+data mimeType size").lean();
    if (!doc) return new NextResponse("Not found", { status: 404 });
    const data = Buffer.from(doc.data.buffer ?? doc.data);
    return new NextResponse(new Uint8Array(data), {
      headers: {
        "Content-Type": doc.mimeType,
        "Content-Length": String(data.length),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        "Content-Disposition": `inline; filename="${filename}"`,
      },
    });
  } catch {
    return new NextResponse("Unavailable", { status: 503 });
  }
}
