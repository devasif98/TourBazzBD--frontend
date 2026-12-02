import { NextRequest, NextResponse } from "next/server";
import { addNewsletterSubscriberInStore } from "@/lib/server/store";
import type { NewsletterSubscribePayload } from "@/types/tourbazz";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<NewsletterSubscribePayload>;
    const email = body.email?.trim() || "";

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    const result = addNewsletterSubscriberInStore({
      email,
      name: body.name,
    });

    return NextResponse.json(
      {
        success: true,
        data: result,
        message: result.alreadySubscribed
          ? "You are already subscribed to TourBazz BD updates!"
          : "Successfully subscribed to TourBazz BD tour alerts!",
        meta: { source: "internal-mock-api" },
      },
      { status: result.alreadySubscribed ? 200 : 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Could not subscribe right now." },
      { status: 400 }
    );
  }
}
