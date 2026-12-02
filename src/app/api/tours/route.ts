import { connection, NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUserFromCookies } from "@/lib/server/auth";
import { createTourInStore, listToursFromStore } from "@/lib/server/store";
import type { CreateTourPayload } from "@/types/tourbazz";

export async function GET(request: NextRequest) {
  await connection();
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category") ?? undefined;
  const query = searchParams.get("query") ?? undefined;
  const featuredOnly = searchParams.get("featuredOnly") === "true";

  const tours = listToursFromStore({ category, query, featuredOnly });

  return NextResponse.json({
    success: true,
    data: tours,
    meta: {
      source: "internal-mock-api",
      total: tours.length,
    },
  });
}

export async function POST(request: NextRequest) {
  const user = await getAuthenticatedUserFromCookies();
  if (!user) {
    return NextResponse.json(
      { success: false, message: "Authentication required to add packages." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as Partial<CreateTourPayload>;

    if (
      !body.titleBn?.trim() ||
      !body.titleEn?.trim() ||
      !body.category ||
      !body.destinationBn?.trim() ||
      !body.destinationEn?.trim() ||
      typeof body.priceBdt !== "number"
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Bangla & English titles, category, destination, and event fee are required.",
        },
        { status: 400 }
      );
    }

    const created = createTourInStore({
      titleBn: body.titleBn,
      titleEn: body.titleEn,
      subtitleBn: body.subtitleBn || body.titleBn,
      subtitleEn: body.subtitleEn || body.titleEn,
      category: body.category,
      destinationBn: body.destinationBn,
      destinationEn: body.destinationEn,
      durationLabelBn: body.durationLabelBn || "ডে লং / রিলাক্স ট্যুর",
      durationLabelEn: body.durationLabelEn || "Day-Long / Relax Tour",
      departureTimeBn: body.departureTimeBn || "বৃহস্পতিবার রাত (সায়েদাবাদ)",
      departureTimeEn: body.departureTimeEn || "Thursday Night (Sayedabad)",
      returnTimeBn: body.returnTimeBn || "শনিবার সকাল (ঢাকা)",
      returnTimeEn: body.returnTimeEn || "Saturday Morning (Dhaka)",
      priceBdt: body.priceBdt,
      additionalCostBdt: body.additionalCostBdt,
      additionalCostLabelBn: body.additionalCostLabelBn,
      additionalCostLabelEn: body.additionalCostLabelEn,
      additionalCostItemsBn: body.additionalCostItemsBn,
      bookingMoneyNoteBn: body.bookingMoneyNoteBn,
      seatsAvailable: body.seatsAvailable ?? 12,
      maxGuests: body.maxGuests ?? 35,
      nextBatchDate: body.nextBatchDate || "2026-12-17",
      pickupPointsBn: body.pickupPointsBn,
      coverImage: body.coverImage || "/images/tour-sajek-valley.jpg",
      highlightsBn: body.highlightsBn,
      includesBn: body.includesBn,
      excludesBn: body.excludesBn,
      importantNotesBn: body.importantNotesBn,
      leadHostId: body.leadHostId,
      isFeatured: body.isFeatured,
    });

    return NextResponse.json(
      {
        success: true,
        data: created,
        message: "New tour package added successfully!",
        meta: { source: "internal-mock-api" },
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message:
          err instanceof Error ? err.message : "Failed to create tour package.",
      },
      { status: 400 }
    );
  }
}
