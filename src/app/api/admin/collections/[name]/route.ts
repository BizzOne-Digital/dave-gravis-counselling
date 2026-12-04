import { NextResponse, type NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { guardApi, NO_STORE } from "@/lib/auth";
import { collectionSchemas } from "@/lib/validation";
import { refreshPublic } from "@/lib/revalidate";
import { slugify } from "@/lib/utils";
import { REGISTRY, isCollection } from "../registry";

export const runtime = "nodejs";
type Ctx = { params: Promise<{ name: string }> };

export async function GET(req: NextRequest, { params }: Ctx) {
  const denied = await guardApi(req);
  if (denied) return denied;
  const { name } = await params;
  if (!isCollection(name)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await connectDB();
  const items = await REGISTRY[name].model.find().sort({ order: 1, createdAt: 1 }).select("-__v").lean();
  return NextResponse.json({ items }, { headers: NO_STORE });
}

export async function POST(req: NextRequest, { params }: Ctx) {
  const denied = await guardApi(req);
  if (denied) return denied;
  const { name } = await params;
  if (!isCollection(name)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const parsed = collectionSchemas[name].safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the fields.", fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }
  const { model, tag, titleField } = REGISTRY[name];
  await connectDB();
  const data = parsed.data as Record<string, unknown>;
  let slug = slugify((data.slug as string) || String(data[titleField])) || `item-${Date.now()}`;
  if (await model.exists({ slug })) slug = `${slug}-${Date.now().toString(36)}`;
  const doc = await model.create({ ...data, slug });
  refreshPublic(tag);
  return NextResponse.json({ item: doc.toObject() }, { status: 201, headers: NO_STORE });
}
