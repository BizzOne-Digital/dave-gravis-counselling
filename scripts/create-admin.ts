/**
 * Creates the first admin account from ADMIN_EMAIL / ADMIN_INITIAL_PASSWORD.
 *
 *   npm run create-admin            # create if it does not exist
 *   npm run create-admin -- --reset # reset the password of an existing admin
 *
 * Remove ADMIN_INITIAL_PASSWORD from your environment after running this.
 */
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "../src/lib/mongodb";
import { AdminUser, Session } from "../src/models";

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_INITIAL_PASSWORD || "";
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) throw new Error("Set a valid ADMIN_EMAIL");
  if (password.length < 12 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    throw new Error("ADMIN_INITIAL_PASSWORD must be at least 12 characters and include letters and numbers");
  }
  await connectDB();
  await AdminUser.syncIndexes();
  const existing = await AdminUser.findOne({ email });
  const passwordHash = await bcrypt.hash(password, 12);
  if (existing) {
    if (!process.argv.includes("--reset")) {
      console.log(`Admin ${email} already exists. Use --reset to change the password.`);
      return;
    }
    existing.passwordHash = passwordHash;
    await existing.save();
    await Session.deleteMany({ userId: existing._id });
    console.log(`Password reset for ${email}. All existing sessions were signed out.`);
    return;
  }
  await AdminUser.create({ email, passwordHash });
  console.log(`Admin created: ${email}. You can now sign in at /admin/login`);
}

main()
  .catch((e) => {
    console.error("create-admin failed:", e.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
