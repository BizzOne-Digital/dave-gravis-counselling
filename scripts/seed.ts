/**
 * Seeds MongoDB with the real business content.
 * Idempotent: records are upserted by key/slug, so running it again never
 * creates duplicates. Existing records are left untouched (admin edits are
 * preserved) unless you pass --force to overwrite them with the defaults.
 *
 *   npm run seed            # insert missing content only
 *   npm run seed -- --force # reset content to defaults
 */
import mongoose from "mongoose";
import { connectDB } from "../src/lib/mongodb";
import { SiteSettings, PageContent, Service, CoachingPackage, Coach, FAQ } from "../src/models";
import { DEFAULT_SETTINGS, DEFAULT_PAGES, DEFAULT_SERVICES, DEFAULT_PACKAGES, DEFAULT_COACHES, DEFAULT_FAQS } from "../src/config/defaults";

const force = process.argv.includes("--force");
const op = force ? "$set" : "$setOnInsert";

async function upsertMany(model: mongoose.Model<any>, rows: { _id?: string; slug: string }[]) {
  let n = 0;
  for (const { _id, ...row } of rows) {
    void _id;
    const r = await model.updateOne({ slug: row.slug }, { [op]: row }, { upsert: true });
    n += r.upsertedCount + (force ? r.modifiedCount : 0);
  }
  if (force) {
    // Reset mode: remove records that are no longer part of the default content.
    const removed = await model.deleteMany({ slug: { $nin: rows.map((r) => r.slug) } });
    if (removed.deletedCount) console.log(`  removed ${removed.deletedCount} outdated ${model.modelName} record(s)`);
  }
  return n;
}

async function main() {
  await connectDB();
  await Promise.all([SiteSettings, PageContent, Service, CoachingPackage, Coach, FAQ].map((m) => m.syncIndexes()));

  const s = await SiteSettings.updateOne({ key: "main" }, { [op]: { key: "main", ...DEFAULT_SETTINGS } }, { upsert: true });
  console.log(`Settings: ${s.upsertedCount ? "created" : force ? "reset" : "kept existing"}`);

  for (const [key, data] of Object.entries(DEFAULT_PAGES)) {
    // Pages are replaced as a whole on --force so removed fields do not linger.
    const r = await PageContent.updateOne({ key }, { [op]: { key, data } }, { upsert: true });
    console.log(`Page "${key}": ${r.upsertedCount ? "created" : force ? "reset" : "kept existing"}`);
  }
  console.log(`Services written: ${await upsertMany(Service, DEFAULT_SERVICES)}`);
  console.log(`Packages written: ${await upsertMany(CoachingPackage, DEFAULT_PACKAGES)}`);
  console.log(`Coaches written: ${await upsertMany(Coach, DEFAULT_COACHES)}`);
  console.log(`FAQs written: ${await upsertMany(FAQ, DEFAULT_FAQS)}`);
  console.log("Seed complete. Saving any item in the admin dashboard refreshes the live site cache.");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
