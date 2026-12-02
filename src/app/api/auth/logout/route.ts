import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/server/auth";

export async function POST() {
  const response = NextResponse.json({
    success: true,
    data: { loggedOut: true },
    meta: { source: "internal-mock-api" },
  });
  clearSessionCookie(response);
  return response;
}
