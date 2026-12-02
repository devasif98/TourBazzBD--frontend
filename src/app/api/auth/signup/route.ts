import { NextRequest, NextResponse } from "next/server";
import { attachSessionCookie } from "@/lib/server/auth";
import { signupUserInStore } from "@/lib/server/store";
import type { SignupPayload } from "@/types/tourbazz";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<SignupPayload>;

    if (
      !body.name?.trim() ||
      !body.email?.trim() ||
      !body.phone?.trim() ||
      !body.password ||
      body.password.length < 6
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Name, email, valid phone number, and a password (min 6 chars) are required.",
        },
        { status: 400 }
      );
    }

    const user = signupUserInStore({
      name: body.name,
      email: body.email,
      phone: body.phone,
      password: body.password,
    });

    const response = NextResponse.json(
      {
        success: true,
        data: user,
        message: "Account created successfully!",
        meta: { source: "internal-mock-api" },
      },
      { status: 201 }
    );
    attachSessionCookie(response, user);
    return response;
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message: err instanceof Error ? err.message : "Signup failed.",
      },
      { status: 400 }
    );
  }
}
