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
  console.log("🚀 Updating Neon schema for Cash payments...");

  await sql`
    ALTER TABLE reunion_registrations
    ADD COLUMN IF NOT EXISTS cash_receiver VARCHAR(255);
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS cash_receivers (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      designation VARCHAR(255),
      phone VARCHAR(32),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  const existing = await sql`SELECT count(*)::int AS cnt FROM cash_receivers`;
  if (existing[0].cnt === 0) {
    await sql`
      INSERT INTO cash_receivers (name, designation, phone)
      VALUES
        ('তানভীর আহমেদ', 'প্রধান সমন্বয়ক', '01700-000000'),
        ('সাদমান সাকিব', 'অর্থ সমন্বয়ক', '01800-000000'),
        ('মুবাশির বাপ্পী', 'যুগ্ম সমন্বয়ক', '01900-000000');
    `;
    console.log("✅ Seeded 3 default cash receivers!");
  }

  console.log("✅ Cash payment schema migration complete!");
}

run().catch((err) => {
  console.error("❌ Failed:", err);
  process.exit(1);
});
