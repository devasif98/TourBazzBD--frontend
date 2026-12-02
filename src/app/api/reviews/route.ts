import { connection, NextRequest, NextResponse } from "next/server";
import { addReviewToStore, listReviewsFromStore } from "@/lib/server/store";
import type { CreateReviewPayload } from "@/types/tourbazz";

export async function GET(request: NextRequest) {
  await connection();
  const { searchParams } = request.nextUrl;
  const tourId = searchParams.get("tourId") ?? undefined;
  const category = searchParams.get("category") ?? undefined;

  const reviews = listReviewsFromStore({ tourId, category });

  return NextResponse.json({
    success: true,
    data: reviews,
    meta: {
      source: "internal-mock-api",
      total: reviews.length,
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<CreateReviewPayload>;

    if (!body.guestName?.trim() || !body.tourId || !body.comment?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Guest name, selected tour, and review comment are required.",
        },
        { status: 400 }
      );
    }

    const review = addReviewToStore({
      guestName: body.guestName,
      guestLocation: body.guestLocation || "Dhaka, Bangladesh",
      tourId: body.tourId,
      hostedById: body.hostedById,
      rating: Number(body.rating) || 5,
      comment: body.comment,
      travelDate: body.travelDate,
    });

    return NextResponse.json(
      {
        success: true,
        data: review,
        message: "Thank you! Your guest review has been published.",
        meta: { source: "internal-mock-api" },
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message:
          err instanceof Error ? err.message : "Failed to submit review.",
      },
      { status: 400 }
    );
  }
}
