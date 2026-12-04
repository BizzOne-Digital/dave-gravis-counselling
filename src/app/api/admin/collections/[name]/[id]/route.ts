import { NextResponse, type NextRequest } from "next/server";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { guardApi, NO_STORE } from "@/lib/auth";
import { collectionSchemas } from "@/lib/validation";
import { refreshPublic } from "@/lib/revalidate";
import { cleanupReplacedImages } from "@/lib/uploads";
import { slugify } from "@/lib/utils";
import { REGISTRY, isCollection } from "../../registry";

export const runtime = "nodejs";
type Ctx = { params: Promise<{ name: string; id: string }> };

async function resolve(req: NextRequest, params: Ctx["params"]) {
  const denied = await guardApi(req);
  if (denied) return { denied };
  const { name, id } = await params;
  if (!isCollection(name) || !isValidObjectId(id)) {
    return { denied: NextResponse.json({ error: "Not found" }, { status: 404 }) };
  }
  await connectDB();
  return { name, id, ...REGISTRY[name] };
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  const r = await resolve(req, params);
  if ("denied" in r && r.denied) return r.denied;
  const { name, id, model, tag } = r as Exclude<typeof r, { denied: unknown }>;
  const body = await req.json().catch(() => ({}));

  // Partial update for quick actions (reorder / enable toggle).
  if (body && body._quick) {
    const set: Record<string, unknown> = {};
    if (typeof body.order === "number") set.order = Math.max(0, Math.min(999, Math.round(body.order)));
    if (typeof body.enabled === "boolean") set.enabled = body.enabled;
    await model.updateOne({ _id: id }, { $set: set });
    refreshPublic(tag);
    return NextResponse.json({ success: true }, { headers: NO_STORE });
  }

  const parsed = collectionSchemas[name].safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the fields.", fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const before = await model.findById(id).lean();
  if (!before) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const data = { ...(parsed.data as Record<string, unknown>) };
  data.slug = slugify(String(data.slug || (before as { slug: string }).slug));
  if (await model.exists({ slug: data.slug, _id: { $ne: id } })) {
    return NextResponse.json({ error: "That slug is already in use." }, { status: 409 });
  }
  const after = await model.findByIdAndUpdate(id, { $set: data }, { new: true }).lean();
  await cleanupReplacedImages(before, after);
  refreshPublic(tag);
  return NextResponse.json({ item: after }, { headers: NO_STORE });
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const r = await resolve(req, params);
  if ("denied" in r && r.denied) return r.denied;
  const { id, model, tag } = r as Exclude<typeof r, { denied: unknown }>;
  const before = await model.findByIdAndDelete(id).lean();
  if (before) await cleanupReplacedImages(before, null);
  refreshPublic(tag);
  return NextResponse.json({ success: true }, { headers: NO_STORE });
}
