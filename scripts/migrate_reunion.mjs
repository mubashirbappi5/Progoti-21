import { neon } from "@neondatabase/serverless";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config();

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("❌ Error: DATABASE_URL is not set.");
  process.exit(1);
}

async function runMigration() {
  console.log("🚀 Creating 'reunion_registrations' table in Neon PostgreSQL...");
  const sql = neon(databaseUrl);

  await sql`
    CREATE TABLE IF NOT EXISTS reunion_registrations (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      registration_code VARCHAR(32) NOT NULL UNIQUE,
      full_name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      mobile_number VARCHAR(32) NOT NULL UNIQUE,
      tshirt_size VARCHAR(16) NOT NULL,
      photo_data_url TEXT NOT NULL,
      payment_provider VARCHAR(32) NOT NULL,
      payment_amount INTEGER NOT NULL DEFAULT 500,
      transaction_id VARCHAR(100) NOT NULL UNIQUE,
      sender_number VARCHAR(32) NOT NULL,
      status VARCHAR(24) NOT NULL DEFAULT 'pending',
      email_sent BOOLEAN NOT NULL DEFAULT false,
      approved_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  console.log("✅ Table 'reunion_registrations' is ready!");
}

runMigration().catch((err) => {
  console.error("❌ Migration error:", err);
  process.exit(1);
});
