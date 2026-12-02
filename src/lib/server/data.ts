import { connection } from "next/server";
import { API_BASE_URL, API_ENDPOINTS } from "@/lib/api/config";
import {
  getOverviewStatsFromStore,
  getTourBySlugFromStore,
  listBookingsFromStore,
  listReviewsFromStore,
  listTeamFromStore,
  listToursFromStore,
} from "@/lib/server/store";
import type {
  ApiResponse,
  ManualBooking,
  Review,
  SiteOverviewStats,
  TeamMember,
  Tour,
} from "@/types/tourbazz";

async function fetchExternal<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    throw new Error(`External API error (${res.status}) for ${path}`);
  }
  const json = (await res.json()) as ApiResponse<T>;
  return json.data;
}

export async function getInitialAppData(): Promise<{
  tours: Tour[];
  teamMembers: TeamMember[];
  reviews: Review[];
  overview: SiteOverviewStats;
}> {
  if (API_BASE_URL) {
    const [tours, teamMembers, reviews, overview] = await Promise.all([
      fetchExternal<Tour[]>(API_ENDPOINTS.tours),
      fetchExternal<TeamMember[]>(API_ENDPOINTS.team),
      fetchExternal<Review[]>(API_ENDPOINTS.reviews),
      fetchExternal<SiteOverviewStats>(API_ENDPOINTS.overview),
    ]);
    return { tours, teamMembers, reviews, overview };
  }

  await connection();
  return {
    tours: listToursFromStore(),
    teamMembers: listTeamFromStore(),
    reviews: listReviewsFromStore(),
    overview: getOverviewStatsFromStore(),
  };
}

export async function getServerTourBySlug(slug: string): Promise<{
  tour: Tour | null;
  teamMembers: TeamMember[];
  reviews: Review[];
}> {
  if (API_BASE_URL) {
    try {
      const [tour, teamMembers, allReviews] = await Promise.all([
        fetchExternal<Tour>(API_ENDPOINTS.tourBySlug(slug)),
        fetchExternal<TeamMember[]>(API_ENDPOINTS.team),
        fetchExternal<Review[]>(API_ENDPOINTS.reviews),
      ]);
      return {
        tour,
        teamMembers,
        reviews: allReviews.filter((r) => r.tourId === tour.id),
      };
    } catch {
      return { tour: null, teamMembers: [], reviews: [] };
    }
  }

  await connection();
  const tour = getTourBySlugFromStore(slug) ?? null;
  const teamMembers = listTeamFromStore();
  const reviews = tour ? listReviewsFromStore({ tourId: tour.id }) : [];
  return { tour, teamMembers, reviews };
}

export async function getServerAdminData(): Promise<{
  bookings: ManualBooking[];
  teamMembers: TeamMember[];
  tours: Tour[];
  reviews: Review[];
}> {
  if (API_BASE_URL) {
    const [bookings, teamMembers, tours, reviews] = await Promise.all([
      fetchExternal<ManualBooking[]>(API_ENDPOINTS.bookings),
      fetchExternal<TeamMember[]>(API_ENDPOINTS.team),
      fetchExternal<Tour[]>(API_ENDPOINTS.tours),
      fetchExternal<Review[]>(API_ENDPOINTS.reviews),
    ]);
    return { bookings, teamMembers, tours, reviews };
  }

  await connection();
  return {
    bookings: listBookingsFromStore(),
    teamMembers: listTeamFromStore(),
    tours: listToursFromStore(),
    reviews: listReviewsFromStore(),
  };
}
