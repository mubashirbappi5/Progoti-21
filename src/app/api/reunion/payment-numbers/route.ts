import { NextResponse } from "next/server";
import { getDb, schema } from "@/db";

export const dynamic = "force-dynamic";

const DEFAULT_NUMBERS: Record<
  string,
  { accountNumber: string; accountType: string }
> = {
  bKash: { accountNumber: "01700-000000", accountType: "Send Money" },
  Nagad: { accountNumber: "01800-000000", accountType: "Send Money" },
  Rocket: { accountNumber: "01900-000000", accountType: "Send Money" },
};

export async function GET() {
  try {
    const db = getDb();
    const rows = await db.select().from(schema.paymentSettings);

    const numbers = { ...DEFAULT_NUMBERS };
    for (const row of rows) {
      numbers[row.provider] = {
        accountNumber: row.accountNumber,
        accountType: row.accountType,
      };
    }

    return NextResponse.json({ success: true, numbers });
  } catch (err) {
    console.error("Failed loading payment numbers:", err);
    return NextResponse.json({ success: true, numbers: DEFAULT_NUMBERS });
  }
}
