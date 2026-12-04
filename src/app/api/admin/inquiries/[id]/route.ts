import { NextResponse, type NextRequest } from "next/server";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { Inquiry } from "@/models";
import { guardApi, NO_STORE } from "@/lib/auth";

export const runtime = "nodejs";
type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const denied = await guardApi(req);
  if (denied) return denied;
  const { id } = await params;
  const { status } = await req.json().catch(() => ({}));
  if (!isValidObjectId(id) || !["new", "contacted", "resolved"].includes(status)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  await connectDB();
  await Inquiry.updateOne({ _id: id }, { status });
  return NextResponse.json({ success: true }, { headers: NO_STORE });
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const denied = await guardApi(req);
  if (denied) return denied;
  const { id } = await params;
  if (!isValidObjectId(id)) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  await connectDB();
  await Inquiry.deleteOne({ _id: id });
  return NextResponse.json({ success: true }, { headers: NO_STORE });
}
