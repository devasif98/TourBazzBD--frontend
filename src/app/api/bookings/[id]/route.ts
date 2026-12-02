import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUserFromCookies } from "@/lib/server/auth";
import {
  deleteBookingFromStore,
  updateBookingStatusInStore,
} from "@/lib/server/store";
import type { BookingStatus } from "@/types/tourbazz";

const ALLOWED_STATUSES: BookingStatus[] = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
];

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as { status?: BookingStatus };

    if (!body.status || !ALLOWED_STATUSES.includes(body.status)) {
      return NextResponse.json(
        { success: false, message: "Invalid booking status provided." },
        { status: 400 }
      );
    }

    const updated = updateBookingStatusInStore(id, body.status);
    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Booking not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updated,
      message: `Booking ${updated.bookingCode} updated to ${updated.status}.`,
      meta: { source: "internal-mock-api" },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to update booking status." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getAuthenticatedUserFromCookies();
  if (!user) {
    return NextResponse.json(
      { success: false, message: "Authentication required to delete orders." },
      { status: 401 }
    );
  }

  const { id } = await context.params;
  const deleted = deleteBookingFromStore(id);
  if (!deleted) {
    return NextResponse.json(
      { success: false, message: "Booking not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: { deleted: true },
    message: "Order removed.",
    meta: { source: "internal-mock-api" },
  });
}
