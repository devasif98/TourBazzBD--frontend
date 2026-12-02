import {
  SEED_BOOKINGS,
  SEED_REVIEWS,
  SEED_SITE_STATS,
  SEED_TEAM_MEMBERS,
  SEED_TOURS,
} from "@/data/seed";
import { hashPassword, verifyPassword } from "@/lib/server/auth";
import type {
  AuthUser,
  BookingStatus,
  ContactInquiryPayload,
  ContactMessage,
  CreateBookingPayload,
  CreateReviewPayload,
  CreateTourPayload,
  ManualBooking,
  NewsletterSubscribePayload,
  NewsletterSubscription,
  Review,
  SiteOverviewStats,
  TeamMember,
  Tour,
  UpdateTourPayload,
} from "@/types/tourbazz";

interface StoredUser extends AuthUser {
  passwordHash: string;
}

interface TourBazzStore {
  tours: Tour[];
  teamMembers: TeamMember[];
  reviews: Review[];
  bookings: ManualBooking[];
  bookingCounter: number;
  users: StoredUser[];
  contactMessages: ContactMessage[];
  newsletterSubscribers: NewsletterSubscription[];
}

const STORE_VERSION = "tourbazz-gdoc-v10";

const globalForStore = globalThis as unknown as {
  __tourbazzStore?: TourBazzStore;
  __tourbazzStoreVersion?: string;
};

function createInitialUsers(): StoredUser[] {
  return [
    {
      id: "user-tarek",
      name: "তারেক হাসান (Tarek Hasan)",
      email: "tarek@tourbazzbd.com",
      phone: "01911-148928",
      role: "admin",
      createdAt: "2026-01-05T08:00:00Z",
      passwordHash: hashPassword("tourbazz2026"),
    },
    {
      id: "user-shahadat",
      name: "শাহাদাত (Shahadat)",
      email: "shahadat@tourbazzbd.com",
      phone: "01879-995677",
      role: "admin",
      createdAt: "2026-01-06T08:00:00Z",
      passwordHash: hashPassword("tourbazz2026"),
    },
  ];
}

function cloneInitialStore(): TourBazzStore {
  return {
    tours: structuredClone(SEED_TOURS),
    teamMembers: structuredClone(SEED_TEAM_MEMBERS),
    reviews: structuredClone(SEED_REVIEWS),
    bookings: structuredClone(SEED_BOOKINGS),
    bookingCounter: 1045,
    users: createInitialUsers(),
    contactMessages: [],
    newsletterSubscribers: [],
  };
}

export function getStore(): TourBazzStore {
  if (
    !globalForStore.__tourbazzStore ||
    globalForStore.__tourbazzStoreVersion !== STORE_VERSION
  ) {
    globalForStore.__tourbazzStore = cloneInitialStore();
    globalForStore.__tourbazzStoreVersion = STORE_VERSION;
  }
  return globalForStore.__tourbazzStore;
}

function toSafeUser(user: StoredUser): AuthUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    createdAt: user.createdAt,
  };
}

export function signupUserInStore(payload: {
  name: string;
  email: string;
  phone: string;
  password: string;
}): AuthUser {
  const store = getStore();
  const normalizedEmail = payload.email.trim().toLowerCase();
  const existing = store.users.find(
    (u) =>
      u.email.toLowerCase() === normalizedEmail ||
      u.phone.replace(/[^\d]/g, "") === payload.phone.replace(/[^\d]/g, "")
  );
  if (existing) {
    throw new Error("An account with this email or phone already exists.");
  }

  const created: StoredUser = {
    id: `user-${Date.now()}`,
    name: payload.name.trim(),
    email: normalizedEmail,
    phone: payload.phone.trim(),
    role: "organizer",
    createdAt: new Date().toISOString(),
    passwordHash: hashPassword(payload.password),
  };
  store.users.unshift(created);
  return toSafeUser(created);
}

export function authenticateUserInStore(
  identifier: string,
  password: string
): AuthUser | null {
  const store = getStore();
  const norm = identifier.trim().toLowerCase();
  const digits = identifier.replace(/[^\d]/g, "");

  const user = store.users.find(
    (u) =>
      u.email.toLowerCase() === norm ||
      (digits.length >= 8 && u.phone.replace(/[^\d]/g, "") === digits)
  );
  if (!user) return null;
  if (!verifyPassword(password, user.passwordHash)) return null;
  return toSafeUser(user);
}

export function getSafeUserById(id: string): AuthUser | null {
  const store = getStore();
  const user = store.users.find((u) => u.id === id);
  return user ? toSafeUser(user) : null;
}

export function listToursFromStore(filters?: {
  category?: string;
  query?: string;
  featuredOnly?: boolean;
}): Tour[] {
  const store = getStore();
  let results = [...store.tours];

  if (filters?.category && filters.category !== "all") {
    results = results.filter((tour) => tour.category === filters.category);
  }

  if (filters?.featuredOnly) {
    results = results.filter((tour) => tour.isFeatured);
  }

  if (filters?.query) {
    const q = filters.query.trim().toLowerCase();
    if (q) {
      results = results.filter(
        (tour) =>
          tour.title.toLowerCase().includes(q) ||
          (tour.banglaTitle?.toLowerCase().includes(q) ?? false) ||
          (tour.bn?.title.toLowerCase().includes(q) ?? false) ||
          (tour.bn?.destination.toLowerCase().includes(q) ?? false) ||
          tour.destination.toLowerCase().includes(q) ||
          tour.subtitle.toLowerCase().includes(q)
      );
    }
  }

  return results;
}

export function getTourBySlugFromStore(slug: string): Tour | undefined {
  const store = getStore();
  return store.tours.find((t) => t.slug === slug || t.id === slug);
}

function slugifyTourTitle(text: string): string {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
  return cleaned || `tour-${Date.now()}`;
}

export function createTourInStore(payload: CreateTourPayload): Tour {
  const store = getStore();
  const baseSlug = slugifyTourTitle(payload.titleEn || payload.destinationEn);
  let uniqueSlug = baseSlug;
  let suffix = 2;
  while (store.tours.some((t) => t.slug === uniqueSlug)) {
    uniqueSlug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const extraBdt =
    typeof payload.additionalCostBdt === "number" && payload.additionalCostBdt > 0
      ? Math.round(payload.additionalCostBdt)
      : undefined;
  const baseBdt = Math.max(100, Math.round(payload.priceBdt));
  const totalEstimatedBdt = extraBdt ? baseBdt + extraBdt : baseBdt;

  const highlightsBn =
    payload.highlightsBn && payload.highlightsBn.length > 0
      ? payload.highlightsBn
      : [payload.destinationBn, payload.durationLabelBn];
  const includesBn =
    payload.includesBn && payload.includesBn.length > 0
      ? payload.includesBn
      : ["ঢাকা থেকে আপ-ডাউন বাস ভাড়া", "গাইড ও টিম সমন্বয়"];
  const excludesBn =
    payload.excludesBn && payload.excludesBn.length > 0
      ? payload.excludesBn
      : ["ব্যক্তিগত খরচ"];
  const pickupBn =
    payload.pickupPointsBn && payload.pickupPointsBn.length > 0
      ? payload.pickupPointsBn
      : ["সায়েদাবাদ, ঢাকা"];

  const newTour: Tour = {
    id: `tour-${Date.now()}`,
    slug: uniqueSlug,
    title: payload.titleEn.trim(),
    banglaTitle: payload.titleBn.trim(),
    subtitle: payload.subtitleEn.trim(),
    category: payload.category,
    destination: payload.destinationEn.trim(),
    durationLabel: payload.durationLabelEn.trim(),
    departureTime: payload.departureTimeEn.trim(),
    returnTime: payload.returnTimeEn.trim(),
    priceBdt: baseBdt,
    additionalCostBdt: extraBdt,
    totalEstimatedBdt,
    additionalCostLabel: payload.additionalCostLabelEn?.trim() || undefined,
    additionalCostItems: payload.additionalCostItemsBn,
    bookingMoneyNote: payload.bookingMoneyNoteBn?.trim() || undefined,
    importantNotes: payload.importantNotesBn,
    maxGuests: Math.max(1, Math.round(payload.maxGuests || 30)),
    seatsAvailable: Math.max(0, Math.round(payload.seatsAvailable)),
    nextBatchDate: payload.nextBatchDate || "2026-12-17",
    upcomingDates: [payload.nextBatchDate || "2026-12-17"],
    pickupPoints: ["Sayedabad, Dhaka"],
    coverImage: payload.coverImage || "/images/tour-sajek-valley.jpg",
    highlights: highlightsBn,
    includes: includesBn,
    excludes: excludesBn,
    itinerary: [
      {
        time: payload.departureTimeEn.trim(),
        title: `Depart ${payload.destinationEn.trim()}`,
        description: `Group departure from Sayedabad toward ${payload.destinationEn.trim()}.`,
      },
      {
        time: payload.returnTimeEn.trim(),
        title: "Return to Dhaka",
        description: "Arrive safely back in Dhaka.",
      },
    ],
    leadHostId: payload.leadHostId || store.teamMembers[0]?.id || "team-asif",
    rating: 5.0,
    reviewCount: 0,
    isFeatured: Boolean(payload.isFeatured),
    relaxMeter: payload.category === "relax" ? 95 : 88,
    difficulty: payload.category === "adventure" ? "Moderate" : "Easy",
    bn: {
      title: payload.titleBn.trim(),
      subtitle: payload.subtitleBn.trim(),
      destination: payload.destinationBn.trim(),
      durationLabel: payload.durationLabelBn.trim(),
      departureTime: payload.departureTimeBn.trim(),
      returnTime: payload.returnTimeBn.trim(),
      difficulty:
        payload.category === "adventure"
          ? "অ্যাডভেঞ্চার"
          : payload.category === "relax"
          ? "রিলাক্স"
          : "সহজ",
      pickupPoints: pickupBn,
      highlights: highlightsBn,
      includes: includesBn,
      excludes: excludesBn,
      additionalCostLabel: payload.additionalCostLabelBn?.trim() || undefined,
      additionalCostItems: payload.additionalCostItemsBn,
      bookingMoneyNote: payload.bookingMoneyNoteBn?.trim() || undefined,
      importantNotes: payload.importantNotesBn,
      itinerary: [
        {
          time: payload.departureTimeBn.trim(),
          title: `${payload.destinationBn.trim()} যাত্রা`,
          description: `সায়েদাবাদ থেকে ${payload.destinationBn.trim()} উদ্দেশ্যে যাত্রা।`,
        },
        {
          time: payload.returnTimeBn.trim(),
          title: "ঢাকায় ফেরা",
          description: "সফলভাবে ট্যুর শেষে ঢাকায় প্রত্যাবর্তন ইনশাআল্লাহ।",
        },
      ],
    },
  };

  store.tours.unshift(newTour);
  return newTour;
}

export function updateTourInStore(
  slugOrId: string,
  payload: UpdateTourPayload
): Tour | null {
  const store = getStore();
  const tour = store.tours.find((t) => t.slug === slugOrId || t.id === slugOrId);
  if (!tour) return null;

  if (payload.titleEn !== undefined) tour.title = payload.titleEn.trim();
  if (payload.titleBn !== undefined) {
    tour.banglaTitle = payload.titleBn.trim();
    if (tour.bn) tour.bn.title = payload.titleBn.trim();
  }
  if (payload.subtitleEn !== undefined) tour.subtitle = payload.subtitleEn.trim();
  if (payload.subtitleBn !== undefined && tour.bn) {
    tour.bn.subtitle = payload.subtitleBn.trim();
  }
  if (payload.category !== undefined) tour.category = payload.category;
  if (payload.destinationEn !== undefined)
    tour.destination = payload.destinationEn.trim();
  if (payload.destinationBn !== undefined && tour.bn) {
    tour.bn.destination = payload.destinationBn.trim();
  }
  if (payload.durationLabelEn !== undefined)
    tour.durationLabel = payload.durationLabelEn.trim();
  if (payload.durationLabelBn !== undefined && tour.bn) {
    tour.bn.durationLabel = payload.durationLabelBn.trim();
  }
  if (payload.departureTimeEn !== undefined)
    tour.departureTime = payload.departureTimeEn.trim();
  if (payload.departureTimeBn !== undefined && tour.bn) {
    tour.bn.departureTime = payload.departureTimeBn.trim();
  }
  if (payload.returnTimeEn !== undefined)
    tour.returnTime = payload.returnTimeEn.trim();
  if (payload.returnTimeBn !== undefined && tour.bn) {
    tour.bn.returnTime = payload.returnTimeBn.trim();
  }
  if (payload.priceBdt !== undefined) {
    tour.priceBdt = Math.max(0, Math.round(payload.priceBdt));
  }
  if (payload.additionalCostBdt !== undefined) {
    tour.additionalCostBdt =
      payload.additionalCostBdt > 0
        ? Math.round(payload.additionalCostBdt)
        : undefined;
  }
  if (payload.priceBdt !== undefined || payload.additionalCostBdt !== undefined) {
    tour.totalEstimatedBdt = tour.additionalCostBdt
      ? tour.priceBdt + tour.additionalCostBdt
      : tour.priceBdt;
  }
  if (payload.additionalCostLabelEn !== undefined) {
    tour.additionalCostLabel =
      payload.additionalCostLabelEn.trim() || undefined;
  }
  if (payload.additionalCostLabelBn !== undefined && tour.bn) {
    tour.bn.additionalCostLabel =
      payload.additionalCostLabelBn.trim() || undefined;
  }
  if (payload.bookingMoneyNoteBn !== undefined) {
    tour.bookingMoneyNote = payload.bookingMoneyNoteBn.trim() || undefined;
    if (tour.bn) {
      tour.bn.bookingMoneyNote = payload.bookingMoneyNoteBn.trim() || undefined;
    }
  }
  if (payload.seatsAvailable !== undefined) {
    tour.seatsAvailable = Math.max(0, Math.round(payload.seatsAvailable));
  }
  if (payload.maxGuests !== undefined) {
    tour.maxGuests = Math.max(1, Math.round(payload.maxGuests));
  }
  if (payload.nextBatchDate !== undefined) {
    tour.nextBatchDate = payload.nextBatchDate;
    if (!tour.upcomingDates.includes(payload.nextBatchDate)) {
      tour.upcomingDates.unshift(payload.nextBatchDate);
    }
  }
  if (payload.coverImage !== undefined && payload.coverImage.trim()) {
    tour.coverImage = payload.coverImage.trim();
  }
  if (payload.isFeatured !== undefined) {
    tour.isFeatured = Boolean(payload.isFeatured);
  }
  if (payload.highlightsBn && payload.highlightsBn.length > 0 && tour.bn) {
    tour.bn.highlights = payload.highlightsBn;
  }
  if (payload.includesBn && payload.includesBn.length > 0 && tour.bn) {
    tour.bn.includes = payload.includesBn;
  }
  if (payload.excludesBn && payload.excludesBn.length > 0 && tour.bn) {
    tour.bn.excludes = payload.excludesBn;
  }

  return tour;
}

export function deleteTourFromStore(slugOrId: string): boolean {
  const store = getStore();
  const idx = store.tours.findIndex(
    (t) => t.slug === slugOrId || t.id === slugOrId
  );
  if (idx === -1) return false;
  store.tours.splice(idx, 1);
  return true;
}

export function listTeamFromStore(role?: string): TeamMember[] {
  const store = getStore();
  const members =
    role && role !== "all"
      ? store.teamMembers.filter((m) => m.role === role)
      : [...store.teamMembers];

  return members.sort((a, b) => a.rank - b.rank);
}

export function listReviewsFromStore(filters?: {
  tourId?: string;
  category?: string;
}): Review[] {
  const store = getStore();
  let list = [...store.reviews];

  if (filters?.tourId) {
    list = list.filter((r) => r.tourId === filters.tourId);
  }

  if (filters?.category && filters.category !== "all") {
    list = list.filter((r) => r.tourCategory === filters.category);
  }

  return list.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function addReviewToStore(payload: CreateReviewPayload): Review {
  const store = getStore();
  const tour = store.tours.find((t) => t.id === payload.tourId);
  if (!tour) {
    throw new Error("Selected tour not found.");
  }

  const host = payload.hostedById
    ? store.teamMembers.find((m) => m.id === payload.hostedById)
    : store.teamMembers.find((m) => m.id === tour.leadHostId);

  const clampedRating = Math.min(5, Math.max(1, Number(payload.rating) || 5));

  const newReview: Review = {
    id: `rev-${Date.now()}`,
    guestName: payload.guestName.trim(),
    guestLocation: payload.guestLocation.trim() || "Dhaka, Bangladesh",
    tourId: tour.id,
    tourTitle: tour.bn?.title || tour.title,
    tourCategory: tour.category,
    hostedById: host?.id,
    hostedByName: host?.bn?.name || host?.name,
    rating: clampedRating,
    comment: payload.comment.trim(),
    travelDate: payload.travelDate || new Date().toISOString().slice(0, 10),
    createdAt: new Date().toISOString(),
    verified: true,
  };

  store.reviews.unshift(newReview);

  const totalScore = tour.rating * tour.reviewCount + clampedRating;
  tour.reviewCount += 1;
  tour.rating = Number((totalScore / tour.reviewCount).toFixed(2));

  return newReview;
}

export function listBookingsFromStore(status?: string): ManualBooking[] {
  const store = getStore();
  const list =
    status && status !== "all"
      ? store.bookings.filter((b) => b.status === status)
      : [...store.bookings];

  return list.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function createManualBookingInStore(
  payload: CreateBookingPayload
): ManualBooking {
  const store = getStore();
  const tour = store.tours.find((t) => t.id === payload.tourId);
  if (!tour) {
    throw new Error("Selected tour does not exist.");
  }

  const guestsCount = Math.max(1, Math.min(20, Math.floor(payload.guestsCount)));
  store.bookingCounter += 1;

  const bookingCode = `TB-2612-${store.bookingCounter}`;

  const booking: ManualBooking = {
    id: `bk-${Date.now()}`,
    bookingCode,
    guestName: payload.guestName.trim(),
    phone: payload.phone.trim(),
    address: payload.address.trim(),
    bookedThroughType: payload.bookedThroughType,
    bookedThroughId: payload.bookedThroughId,
    bookedThroughName: payload.bookedThroughName.trim(),
    customReferenceNote: payload.customReferenceNote?.trim() || undefined,
    tourId: tour.id,
    tourTitle: tour.bn?.title || tour.title,
    tourSlug: tour.slug,
    tourCategory: tour.category,
    batchDate: payload.batchDate || tour.nextBatchDate,
    guestsCount,
    pickupPoint: payload.pickupPoint.trim() || tour.pickupPoints[0],
    pricePerGuest: tour.priceBdt,
    totalAmountBdt: tour.priceBdt * guestsCount,
    notes: payload.notes?.trim() || undefined,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  store.bookings.unshift(booking);

  if (tour.seatsAvailable >= guestsCount) {
    tour.seatsAvailable -= guestsCount;
  }

  if (payload.bookedThroughId) {
    const teamMember = store.teamMembers.find(
      (m) => m.id === payload.bookedThroughId
    );
    if (teamMember) {
      teamMember.referralBookingsCount += 1;
    }
  }

  return booking;
}

export function updateBookingStatusInStore(
  id: string,
  status: BookingStatus
): ManualBooking | null {
  const store = getStore();
  const booking = store.bookings.find((b) => b.id === id);
  if (!booking) return null;
  booking.status = status;
  return booking;
}

export function deleteBookingFromStore(id: string): boolean {
  const store = getStore();
  const idx = store.bookings.findIndex((b) => b.id === id);
  if (idx === -1) return false;
  store.bookings.splice(idx, 1);
  return true;
}

export function addContactMessageInStore(
  payload: ContactInquiryPayload
): ContactMessage {
  const store = getStore();
  const msg: ContactMessage = {
    id: `msg-${Date.now()}`,
    name: payload.name.trim(),
    phone: payload.phone.trim(),
    email: payload.email?.trim() || undefined,
    subject: payload.subject.trim(),
    message: payload.message.trim(),
    createdAt: new Date().toISOString(),
  };
  store.contactMessages.unshift(msg);
  return msg;
}

export function addNewsletterSubscriberInStore(
  payload: NewsletterSubscribePayload
): { subscriber: NewsletterSubscription; alreadySubscribed: boolean } {
  const store = getStore();
  if (!store.newsletterSubscribers) {
    store.newsletterSubscribers = [];
  }
  const normalizedEmail = payload.email.trim().toLowerCase();
  const existing = store.newsletterSubscribers.find(
    (s) => s.email.toLowerCase() === normalizedEmail
  );
  if (existing) {
    return { subscriber: existing, alreadySubscribed: true };
  }

  const subscriber: NewsletterSubscription = {
    id: `sub-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    email: normalizedEmail,
    name: payload.name?.trim() || undefined,
    subscribedAt: new Date().toISOString(),
  };
  store.newsletterSubscribers.unshift(subscriber);
  return { subscriber, alreadySubscribed: false };
}

export function getOverviewStatsFromStore(): SiteOverviewStats {
  const store = getStore();
  const avg =
    store.reviews.length > 0
      ? Number(
          (
            store.reviews.reduce((sum, r) => sum + r.rating, 0) /
            store.reviews.length
          ).toFixed(2)
        )
      : SEED_SITE_STATS.averageRating;

  return {
    ...SEED_SITE_STATS,
    averageRating: avg,
    activeModeratorsAndAdmins: store.teamMembers.length,
  };
}
