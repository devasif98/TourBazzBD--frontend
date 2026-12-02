export type TourCategory = "day-long" | "relax" | "adventure";

export type TeamRole = "admin" | "moderator" | "volunteer";

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export type BookedThroughType =
  | "moderator"
  | "admin"
  | "volunteer"
  | "direct"
  | "reference";

export interface ItineraryStep {
  time: string;
  title: string;
  description: string;
}

export interface TourLocalizedFields {
  title: string;
  subtitle: string;
  destination: string;
  durationLabel: string;
  departureTime: string;
  returnTime: string;
  difficulty: string;
  pickupPoints: string[];
  highlights: string[];
  includes: string[];
  excludes: string[];
  itinerary: ItineraryStep[];
  additionalCostLabel?: string;
  additionalCostItems?: string[];
  bookingMoneyNote?: string;
  importantNotes?: string[];
}

export interface Tour {
  id: string;
  slug: string;
  title: string;
  banglaTitle?: string;
  subtitle: string;
  category: TourCategory;
  destination: string;
  durationLabel: string;
  departureTime: string;
  returnTime: string;
  priceBdt: number;
  originalPriceBdt?: number;
  additionalCostBdt?: number;
  totalEstimatedBdt?: number;
  additionalCostLabel?: string;
  additionalCostItems?: string[];
  bookingMoneyNote?: string;
  importantNotes?: string[];
  maxGuests: number;
  seatsAvailable: number;
  nextBatchDate: string;
  upcomingDates: string[];
  pickupPoints: string[];
  coverImage: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
  itinerary: ItineraryStep[];
  leadHostId: string;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  relaxMeter: number; // 1-100 calm & chill score
  difficulty: "Super Easy" | "Easy" | "Moderate";
  bn?: TourLocalizedFields;
}

export interface TeamMemberLocalizedFields {
  name: string;
  designation: string;
  awardTitle: string;
  bio: string;
  specialty: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: TeamRole;
  designation: string;
  awardTitle: string;
  avatar?: string;
  bio: string;
  specialty: string;
  toursHosted: number;
  happyGuests: number;
  rating: number;
  referralBookingsCount: number;
  phone: string;
  whatsapp: string;
  isFeaturedBest: boolean;
  rank: number;
  languages: string[];
  bn?: TeamMemberLocalizedFields;
}

export interface ReviewLocalizedFields {
  guestName: string;
  guestLocation: string;
  tourTitle: string;
  hostedByName?: string;
  comment: string;
}

export interface Review {
  id: string;
  guestName: string;
  guestLocation: string;
  tourId: string;
  tourTitle: string;
  tourCategory: TourCategory;
  hostedById?: string;
  hostedByName?: string;
  rating: number;
  comment: string;
  travelDate: string;
  createdAt: string;
  verified: boolean;
  bn?: ReviewLocalizedFields;
}

export interface CreateReviewPayload {
  guestName: string;
  guestLocation: string;
  tourId: string;
  hostedById?: string;
  rating: number;
  comment: string;
  travelDate?: string;
}

export interface ManualBooking {
  id: string;
  bookingCode: string;
  guestName: string;
  phone: string;
  address: string;
  bookedThroughType: BookedThroughType;
  bookedThroughId?: string;
  bookedThroughName: string;
  customReferenceNote?: string;
  tourId: string;
  tourTitle: string;
  tourSlug: string;
  tourCategory: TourCategory;
  batchDate: string;
  guestsCount: number;
  pickupPoint: string;
  pricePerGuest: number;
  totalAmountBdt: number;
  notes?: string;
  status: BookingStatus;
  createdAt: string;
}

export interface CreateBookingPayload {
  guestName: string;
  phone: string;
  address: string;
  bookedThroughType: BookedThroughType;
  bookedThroughId?: string;
  bookedThroughName: string;
  customReferenceNote?: string;
  tourId: string;
  batchDate: string;
  guestsCount: number;
  pickupPoint: string;
  notes?: string;
}

export interface SiteOverviewStats {
  totalHappyGuests: number;
  totalToursCompleted: number;
  averageRating: number;
  activeModeratorsAndAdmins: number;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "organizer";
  createdAt: string;
}

export interface LoginPayload {
  identifier: string;
  password: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface CreateTourPayload {
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  category: TourCategory;
  destinationBn: string;
  destinationEn: string;
  durationLabelBn: string;
  durationLabelEn: string;
  departureTimeBn: string;
  departureTimeEn: string;
  returnTimeBn: string;
  returnTimeEn: string;
  priceBdt: number;
  additionalCostBdt?: number;
  additionalCostLabelBn?: string;
  additionalCostLabelEn?: string;
  additionalCostItemsBn?: string[];
  bookingMoneyNoteBn?: string;
  seatsAvailable: number;
  maxGuests: number;
  nextBatchDate: string;
  pickupPointsBn?: string[];
  coverImage: string;
  highlightsBn?: string[];
  includesBn?: string[];
  excludesBn?: string[];
  importantNotesBn?: string[];
  leadHostId?: string;
  isFeatured?: boolean;
}

export interface UpdateTourPayload extends Partial<CreateTourPayload> {
  slug?: string;
}

export interface ContactInquiryPayload {
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
}

export interface ContactMessage extends ContactInquiryPayload {
  id: string;
  createdAt: string;
}

export interface BlogGalleryImage {
  src: string;
  captionBn: string;
  captionEn: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  titleBn: string;
  titleEn: string;
  locationBn: string;
  locationEn: string;
  bestSeasonBn: string;
  bestSeasonEn: string;
  budgetRangeBn: string;
  budgetRangeEn: string;
  excerptBn: string;
  excerptEn: string;
  contentBn: string[];
  contentEn: string[];
  highlightsBn: string[];
  highlightsEn: string[];
  tipsBn: string[];
  tipsEn: string[];
  categoryBn: string;
  categoryEn: string;
  readTimeBn: string;
  readTimeEn: string;
  publishedAt: string;
  authorBn: string;
  authorEn: string;
  coverImage: string;
  gallery: BlogGalleryImage[];
  relatedTourSlug?: string;
}

export interface NewsletterSubscribePayload {
  email: string;
  name?: string;
}

export interface NewsletterSubscription {
  id: string;
  email: string;
  name?: string;
  subscribedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  meta?: {
    source: "internal-mock-api" | "external-backend";
    total?: number;
  };
}
