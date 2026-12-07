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
  console.log("🚀 Creating 'payment_settings' table in Neon...");

  await sql`
    CREATE TABLE IF NOT EXISTS payment_settings (
      provider VARCHAR(32) PRIMARY KEY,
      account_number VARCHAR(64) NOT NULL,
      account_type VARCHAR(64) NOT NULL DEFAULT 'Send Money',
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  await sql`
    INSERT INTO payment_settings (provider, account_number, account_type)
    VALUES
      ('bKash', '01700-000000', 'Send Money'),
      ('Nagad', '01800-000000', 'Send Money'),
      ('Rocket', '01900-000000', 'Send Money')
    ON CONFLICT (provider) DO NOTHING;
  `;

  console.log("✅ Table 'payment_settings' is ready!");
}

run().catch((err) => {
  console.error("❌ Failed:", err);
  process.exit(1);
});
