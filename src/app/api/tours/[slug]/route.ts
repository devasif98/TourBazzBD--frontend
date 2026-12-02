import { connection, NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUserFromCookies } from "@/lib/server/auth";
import {
  deleteTourFromStore,
  getTourBySlugFromStore,
  updateTourInStore,
} from "@/lib/server/store";
import type { UpdateTourPayload } from "@/types/tourbazz";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  await connection();
  const { slug } = await context.params;
  const tour = getTourBySlugFromStore(slug);

  if (!tour) {
    return NextResponse.json(
      { success: false, message: "Tour package not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: tour,
    meta: { source: "internal-mock-api" },
  });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const user = await getAuthenticatedUserFromCookies();
  if (!user) {
    return NextResponse.json(
      { success: false, message: "Authentication required to edit packages." },
      { status: 401 }
    );
  }

  try {
    const { slug } = await context.params;
    const body = (await request.json()) as UpdateTourPayload;
    const updated = updateTourInStore(slug, body);

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Tour package not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updated,
      message: "Package updated successfully!",
      meta: { source: "internal-mock-api" },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to update tour package." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const user = await getAuthenticatedUserFromCookies();
  if (!user) {
    return NextResponse.json(
      { success: false, message: "Authentication required to delete packages." },
      { status: 401 }
    );
  }

  const { slug } = await context.params;
  const deleted = deleteTourFromStore(slug);
  if (!deleted) {
    return NextResponse.json(
      { success: false, message: "Tour package not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: { deleted: true },
    message: "Package removed successfully!",
    meta: { source: "internal-mock-api" },
  });
}
