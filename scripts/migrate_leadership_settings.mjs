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
  console.log("🚀 Creating 'leadership_settings' table in Neon...");

  await sql`
    CREATE TABLE IF NOT EXISTS leadership_settings (
      id VARCHAR(32) PRIMARY KEY,
      term_start VARCHAR(64) NOT NULL,
      term_end VARCHAR(64) NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  await sql`
    INSERT INTO leadership_settings (id, term_start, term_end)
    VALUES ('default', '2024-08-24T00:00:00+06:00', '2027-08-24T00:00:00+06:00')
    ON CONFLICT (id) DO NOTHING;
  `;

  console.log("✅ Table 'leadership_settings' is ready!");
}

run().catch((err) => {
  console.error("❌ Failed:", err);
  process.exit(1);
});
