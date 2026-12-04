import "server-only";
import { connectDB } from "./mongodb";
import { RateLimit } from "@/models";

/**
 * Fixed-window rate limiter stored in MongoDB so it works across serverless
 * instances. Returns true when the request is allowed.
 */
export async function rateLimit(key: string, limit: number, windowSec: number) {
  await connectDB();
  const now = new Date();
  const doc = await RateLimit.findOneAndUpdate(
    { key, expiresAt: { $gt: now } },
    { $inc: { count: 1 } },
    { new: true },
  ).lean();
  if (doc) return doc.count <= limit;
  try {
    await RateLimit.findOneAndUpdate(
      { key },
      { $set: { count: 1, expiresAt: new Date(now.getTime() + windowSec * 1000) } },
      { upsert: true },
    );
  } catch {
    /* concurrent upsert - allow */
  }
  return true;
}

export async function resetRateLimit(key: string) {
  await connectDB();
  await RateLimit.deleteOne({ key });
}
