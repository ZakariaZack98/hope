/**
 * ফাইল: scripts/seed-admin.ts
 * বিবরণ: ডেটাবেসে প্রাথমিক এডমিন ইউজার সিড করার স্ক্রিপ্ট (Idempotent)।
 */
import mongoose from "mongoose";
import { connectMongo } from "../lib/db/mongoose";
import { UserModel } from "../lib/auth/userModel";
import { hashPassword } from "../lib/auth/password";

async function seedAdmin() {
  const mongoUri = process.env.MONGODB_URI;
  const adminEmail = process.env.ADMIN_SEED_EMAIL;
  const adminPassword = process.env.ADMIN_SEED_PASSWORD;

  // নেসেসারি এনভায়রনমেন্ট ভেরিয়েবল চেক
  if (!mongoUri || !adminEmail || !adminPassword) {
    console.error(
      "Missing required environment variables: MONGODB_URI, ADMIN_SEED_EMAIL, and/or ADMIN_SEED_PASSWORD must be defined."
    );
    process.exit(1);
  }

  try {
    await connectMongo();

    // চেক করা এডমিন অলরেডি এক্সিস্ট করে কি না (Idempotent)
    const existing = await UserModel.findOne({
      email: adminEmail.toLowerCase().trim(),
    }).lean();

    if (existing) {
      console.log(
        `Admin user with email ${adminEmail} already exists. Skipping seed (idempotent).`
      );
      process.exit(0);
    }

    // পাসওয়ার্ড হ্যাশ তৈরি করা
    const passwordHash = await hashPassword(adminPassword);

    // এডমিন ইউজার ক্রিয়েট করা
    await UserModel.create({
      email: adminEmail.toLowerCase().trim(),
      fullName: "HOPE Admin",
      role: "ADMIN",
      passwordHash,
      mustChangePassword: false,
      isActive: true,
    });

    console.log(`Successfully seeded admin user: ${adminEmail}`);
  } catch (error) {
    console.error("Error seeding admin user:", error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

seedAdmin();
