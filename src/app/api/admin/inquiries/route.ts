import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Inquiry } from "@/models";
import { guardApi, NO_STORE } from "@/lib/auth";

export const runtime = "nodejs";
const PAGE_SIZE = 20;

export async function GET(req: NextRequest) {
  const denied = await guardApi(req);
  if (denied) return denied;
  const sp = req.nextUrl.searchParams;
  const filter: Record<string, unknown> = {};
  const type = sp.get("type");
  const status = sp.get("status");
  const q = (sp.get("q") || "").trim().slice(0, 100);
  if (type === "consultation" || type === "contact") filter.type = type;
  if (status === "new" || status === "contacted" || status === "resolved") filter.status = status;
  if (q) {
    const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ name: re }, { email: re }, { phone: re }, { subject: re }, { message: re }];
  }
  const page = Math.max(1, Number(sp.get("page")) || 1);
  await connectDB();
  const [items, total] = await Promise.all([
    Inquiry.find(filter).sort({ createdAt: -1 }).skip((page - 1) * PAGE_SIZE).limit(PAGE_SIZE).select("-__v -fingerprint").lean(),
    Inquiry.countDocuments(filter),
  ]);
  return NextResponse.json({ items, total, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }, { headers: NO_STORE });
}
