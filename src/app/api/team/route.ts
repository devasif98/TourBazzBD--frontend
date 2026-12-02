import { connection, NextRequest, NextResponse } from "next/server";
import { listTeamFromStore } from "@/lib/server/store";

export async function GET(request: NextRequest) {
  await connection();
  const role = request.nextUrl.searchParams.get("role") ?? undefined;
  const team = listTeamFromStore(role);

  return NextResponse.json({
    success: true,
    data: team,
    meta: {
      source: "internal-mock-api",
      total: team.length,
    },
  });
}
