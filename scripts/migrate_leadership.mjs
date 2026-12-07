import { neon } from "@neondatabase/serverless";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config();

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("❌ DATABASE_URL not set.");
  process.exit(1);
}

async function run() {
  const sql = neon(databaseUrl);
  console.log("🚀 Creating 'leadership_members' table in Neon...");

  await sql`
    CREATE TABLE IF NOT EXISTS leadership_members (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      designation VARCHAR(255) NOT NULL,
      panel VARCHAR(32) NOT NULL,
      level INTEGER NOT NULL DEFAULT 2,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  const existing = await sql`SELECT count(*)::int AS cnt FROM leadership_members`;
  if (existing[0].cnt === 0) {
    console.log("🌱 Seeding initial Coordinator & Advisor tree members...");
    await sql`
      INSERT INTO leadership_members (name, designation, panel, level, sort_order) VALUES
      -- Coordinator Panel (Level 1 -> Level 2 -> Level 3)
      ('তানভীর আহমেদ', 'প্রধান সমন্বয়ক (Chief Coordinator)', 'coordinator', 1, 1),
      ('মুবাশির বাপ্পী', 'যুগ্ম সমন্বয়ক ও আইটি লিড', 'coordinator', 2, 1),
      ('সাদমান সাকিব', 'অর্থ ও হিসাব সমন্বয়ক', 'coordinator', 2, 2),
      ('নুসরাত জাহান', 'সাংস্কৃতিক ও অনুষ্ঠান সমন্বয়ক', 'coordinator', 3, 1),
      ('রাফিউল ইসলাম', 'সমাজকল্যাণ ও রক্তদান সমন্বয়ক', 'coordinator', 3, 2),
      ('ফারহানা আক্তার', 'মিডিয়া ও প্রচার সমন্বয়ক', 'coordinator', 3, 3),
      -- Advisor Panel (Level 1 -> Level 2)
      ('মাহমুদুল হাসান', 'প্রধান উপদেষ্টা (Chief Advisor)', 'advisor', 1, 1),
      ('আরিফুল করিম', 'জ্যেষ্ঠ উপদেষ্টা', 'advisor', 2, 1),
      ('তাসনিম তাবাসসুম', 'শিক্ষা ও ক্যারিয়ার উপদেষ্টা', 'advisor', 2, 2),
      ('নাফিস ইকবাল', 'কৌশলগত ও সামাজিক উপদেষ্টা', 'advisor', 2, 3);
    `;
    console.log("✅ Seeded 10 initial members!");
  } else {
    console.log("ℹ️ Table already has data, skipping seed.");
  }
}

run().catch((err) => {
  console.error("❌ Failed:", err);
  process.exit(1);
});

