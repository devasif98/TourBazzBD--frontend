import { apiRequest } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/config";
import type {
  AuthUser,
  BookingStatus,
  ContactInquiryPayload,
  ContactMessage,
  CreateBookingPayload,
  CreateReviewPayload,
  CreateTourPayload,
  LoginPayload,
  ManualBooking,
  NewsletterSubscribePayload,
  NewsletterSubscription,
  Review,
  SignupPayload,
  SiteOverviewStats,
  TeamMember,
  Tour,
  UpdateTourPayload,
} from "@/types/tourbazz";

export interface ToursQueryParams {
  category?: string;
  query?: string;
  featuredOnly?: boolean;
}

function buildQueryString(params: Record<string, string | boolean | undefined>) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "" && value !== false) {
      search.set(key, String(value));
    }
  });
  const str = search.toString();
  return str ? `?${str}` : "";
}

export const tourBazzApi = {
  async getTours(params?: ToursQueryParams): Promise<Tour[]> {
    const qs = buildQueryString({
      category: params?.category,
      query: params?.query,
      featuredOnly: params?.featuredOnly,
    });
    const res = await apiRequest<Tour[]>(`${API_ENDPOINTS.tours}${qs}`);
    return res.data;
  },

  async getTourBySlug(slug: string): Promise<Tour> {
    const res = await apiRequest<Tour>(API_ENDPOINTS.tourBySlug(slug));
    return res.data;
  },

  async getTeamMembers(role?: string): Promise<TeamMember[]> {
    const qs = buildQueryString({ role });
    const res = await apiRequest<TeamMember[]>(`${API_ENDPOINTS.team}${qs}`);
    return res.data;
  },

  async getReviews(params?: {
    tourId?: string;
    category?: string;
  }): Promise<Review[]> {
    const qs = buildQueryString({
      tourId: params?.tourId,
      category: params?.category,
    });
    const res = await apiRequest<Review[]>(`${API_ENDPOINTS.reviews}${qs}`);
    return res.data;
  },

  async createReview(payload: CreateReviewPayload): Promise<Review> {
    const res = await apiRequest<Review>(API_ENDPOINTS.reviews, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async getBookings(status?: string): Promise<ManualBooking[]> {
    const qs = buildQueryString({ status });
    const res = await apiRequest<ManualBooking[]>(
      `${API_ENDPOINTS.bookings}${qs}`
    );
    return res.data;
  },

  async createManualBooking(
    payload: CreateBookingPayload
  ): Promise<ManualBooking> {
    const res = await apiRequest<ManualBooking>(API_ENDPOINTS.bookings, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async updateBookingStatus(
    id: string,
    status: BookingStatus
  ): Promise<ManualBooking> {
    const res = await apiRequest<ManualBooking>(
      API_ENDPOINTS.bookingById(id),
      {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }
    );
    return res.data;
  },

  async getOverviewStats(): Promise<SiteOverviewStats> {
    const res = await apiRequest<SiteOverviewStats>(API_ENDPOINTS.overview);
    return res.data;
  },

  async createTour(payload: CreateTourPayload): Promise<Tour> {
    const res = await apiRequest<Tour>(API_ENDPOINTS.tours, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async updateTour(slugOrId: string, payload: UpdateTourPayload): Promise<Tour> {
    const res = await apiRequest<Tour>(API_ENDPOINTS.tourBySlug(slugOrId), {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async deleteTour(slugOrId: string): Promise<{ deleted: boolean }> {
    const res = await apiRequest<{ deleted: boolean }>(
      API_ENDPOINTS.tourBySlug(slugOrId),
      { method: "DELETE" }
    );
    return res.data;
  },

  async deleteBooking(id: string): Promise<{ deleted: boolean }> {
    const res = await apiRequest<{ deleted: boolean }>(
      API_ENDPOINTS.bookingById(id),
      { method: "DELETE" }
    );
    return res.data;
  },

  async submitContact(payload: ContactInquiryPayload): Promise<ContactMessage> {
    const res = await apiRequest<ContactMessage>(API_ENDPOINTS.contact, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async subscribeNewsletter(
    payload: NewsletterSubscribePayload
  ): Promise<{ subscriber: NewsletterSubscription; alreadySubscribed: boolean }> {
    const res = await apiRequest<{
      subscriber: NewsletterSubscription;
      alreadySubscribed: boolean;
    }>(API_ENDPOINTS.newsletter, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async login(payload: LoginPayload): Promise<AuthUser> {
    const res = await apiRequest<AuthUser>(API_ENDPOINTS.authLogin, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async signup(payload: SignupPayload): Promise<AuthUser> {
    const res = await apiRequest<AuthUser>(API_ENDPOINTS.authSignup, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  async logout(): Promise<{ loggedOut: boolean }> {
    const res = await apiRequest<{ loggedOut: boolean }>(
      API_ENDPOINTS.authLogout,
      { method: "POST" }
    );
    return res.data;
  },

  async getMe(): Promise<{ authenticated: boolean; user: AuthUser | null }> {
    const res = await apiRequest<{
      authenticated: boolean;
      user: AuthUser | null;
    }>(API_ENDPOINTS.authMe);
    return res.data;
  },
};
