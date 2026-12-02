import { NextResponse } from "next/server";
import { connection } from "next/server";
import { getAuthenticatedUserFromCookies } from "@/lib/server/auth";

export async function GET() {
  await connection();
  const user = await getAuthenticatedUserFromCookies();
  return NextResponse.json({
    success: true,
    data: {
      authenticated: Boolean(user),
      user,
    },
    meta: { source: "internal-mock-api" },
  });
}
