import { connection, NextResponse } from "next/server";
import { getOverviewStatsFromStore } from "@/lib/server/store";

export async function GET() {
  await connection();
  const stats = getOverviewStatsFromStore();

  return NextResponse.json({
    success: true,
    data: stats,
    meta: { source: "internal-mock-api" },
  });
}
