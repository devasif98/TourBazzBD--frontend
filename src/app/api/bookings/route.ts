import { connection, NextRequest, NextResponse } from "next/server";
import {
  createManualBookingInStore,
  listBookingsFromStore,
} from "@/lib/server/store";
import type { CreateBookingPayload } from "@/types/tourbazz";

export async function GET(request: NextRequest) {
  await connection();
  const status = request.nextUrl.searchParams.get("status") ?? undefined;
  const bookings = listBookingsFromStore(status);

  return NextResponse.json({
    success: true,
    data: bookings,
    meta: {
      source: "internal-mock-api",
      total: bookings.length,
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<CreateBookingPayload>;

    if (
      !body.guestName?.trim() ||
      !body.phone?.trim() ||
      !body.address?.trim() ||
      !body.bookedThroughName?.trim() ||
      !body.tourId
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Guest name, phone number, address, booking reference (kar maddhome), and tour selection are required.",
        },
        { status: 400 }
      );
    }

    const digitsOnly = body.phone.replace(/[^\d]/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 14) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please enter a valid Bangladeshi phone number (e.g., 017XXXXXXXX).",
        },
        { status: 400 }
      );
    }

    const booking = createManualBookingInStore({
      guestName: body.guestName,
      phone: body.phone,
      address: body.address,
      bookedThroughType: body.bookedThroughType || "moderator",
      bookedThroughId: body.bookedThroughId,
      bookedThroughName: body.bookedThroughName,
      customReferenceNote: body.customReferenceNote,
      tourId: body.tourId,
      batchDate: body.batchDate || "",
      guestsCount: Number(body.guestsCount) || 1,
      pickupPoint: body.pickupPoint || "",
      notes: body.notes,
    });

    return NextResponse.json(
      {
        success: true,
        data: booking,
        message:
          "Manual booking request received! Our admin or moderator will call you shortly to confirm.",
        meta: { source: "internal-mock-api" },
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message:
          err instanceof Error ? err.message : "Failed to save booking request.",
      },
      { status: 400 }
    );
  }
}
