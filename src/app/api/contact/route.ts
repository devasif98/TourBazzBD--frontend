import { NextRequest, NextResponse } from "next/server";
import { addContactMessageInStore } from "@/lib/server/store";
import type { ContactInquiryPayload } from "@/types/tourbazz";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ContactInquiryPayload>;

    if (
      !body.name?.trim() ||
      !body.phone?.trim() ||
      !body.subject?.trim() ||
      !body.message?.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, phone, subject, and message are required.",
        },
        { status: 400 }
      );
    }

    const saved = addContactMessageInStore({
      name: body.name,
      phone: body.phone,
      email: body.email,
      subject: body.subject,
      message: body.message,
    });

    return NextResponse.json(
      {
        success: true,
        data: saved,
        message:
          "Message received! Tarek Hasan (Main Hotline) or our team will contact you shortly.",
        meta: { source: "internal-mock-api" },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Could not send message." },
      { status: 400 }
    );
  }
}
