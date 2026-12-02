import { NextRequest, NextResponse } from "next/server";
import { attachSessionCookie } from "@/lib/server/auth";
import { authenticateUserInStore } from "@/lib/server/store";
import type { LoginPayload } from "@/types/tourbazz";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<LoginPayload>;

    if (!body.identifier?.trim() || !body.password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email or phone number and password are required.",
        },
        { status: 400 }
      );
    }

    const user = authenticateUserInStore(body.identifier, body.password);
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email/phone or password.",
        },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      success: true,
      data: user,
      message: "Signed in successfully!",
      meta: { source: "internal-mock-api" },
    });
    attachSessionCookie(response, user);
    return response;
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to sign in right now." },
      { status: 400 }
    );
  }
}
