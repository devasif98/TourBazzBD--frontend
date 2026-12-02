"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  BarChart3,
  CalendarCheck2,
  CheckCircle2,
  Clock3,
  Edit3,
  KeyRound,
  LogOut,
  MapPin,
  Package,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  UserCheck,
  UserPlus,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { tourBazzApi } from "@/lib/api/services";
import { formatBdt, formatDigits, formatTourDate } from "@/lib/format";
import { getLocalizedTeamMember, getLocalizedTour } from "@/lib/i18n/localize";
import type {
  AuthUser,
  BookingStatus,
  CreateTourPayload,
  ManualBooking,
  TeamMember,
  Tour,
  TourCategory,
} from "@/types/tourbazz";

interface DashboardClientProps {
  initialUser: AuthUser | null;
  initialBookings: ManualBooking[];
  initialTeam: TeamMember[];
  initialTours: Tour[];
  reviewsCount: number;
}

const COVER_IMAGE_OPTIONS = [
  { label: "Sajek Valley", path: "/images/tour-sajek-valley.jpg" },
  { label: "Cox's Bazar", path: "/images/tour-cox-relax.jpg" },
  { label: "Bandarban Nafakhum", path: "/images/tour-bandarban-nafakhum.jpg" },
  { label: "Rangamati Lake", path: "/images/hero-tourbazz.jpg" },
  { label: "Ratargul / Bholaganj", path: "/images/tour-ratargul.jpg" },
  { label: "Jaflong / Sylhet", path: "/images/tour-sreemangal.jpg" },
  { label: "Sitakunda", path: "/images/tour-sonargaon.jpg" },
  { label: "Sundarbans / Padma", path: "/images/tour-mawa-padma.jpg" },
  { label: "Resort / Camp", path: "/images/tour-gazipur-resort.jpg" },
];

const STATUS_BADGE_MAP: Record<BookingStatus, string> = {
  pending: "bg-amber-50 text-amber-800 border-amber-200",
  confirmed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  completed: "bg-sky-50 text-sky-800 border-sky-200",
  cancelled: "bg-rose-50 text-rose-800 border-rose-200",
};

function emptyFormState(): CreateTourPayload {
  return {
    titleBn: "",
    titleEn: "",
    subtitleBn: "",
    subtitleEn: "",
    category: "day-long",
    destinationBn: "",
    destinationEn: "",
    durationLabelBn: "ডে লং ট্যুর (২ রাত ১ দিন)",
    durationLabelEn: "Day-Long Tour (2N / 1D)",
    departureTimeBn: "বৃহস্পতিবার রাত (সায়েদাবাদ)",
    departureTimeEn: "Thursday Night (Sayedabad)",
    returnTimeBn: "শনিবার সকাল (ঢাকা)",
    returnTimeEn: "Saturday Morning (Dhaka)",
    priceBdt: 999,
    additionalCostBdt: 600,
    additionalCostLabelBn: "অতিরিক্ত খরচ: ৬০০ টাকা (মোট ১,৬০০ টাকা)",
    additionalCostLabelEn: "Extra cost: ৳600 (Total ৳1,600)",
    bookingMoneyNoteBn: "বুকিং মানি: ৭০০ টাকা (অফেরতযোগ্য)",
    seatsAvailable: 12,
    maxGuests: 40,
    nextBatchDate: "2026-12-17",
    coverImage: "/images/tour-cox-relax.jpg",
    highlightsBn: [],
    includesBn: [],
    excludesBn: [],
    isFeatured: false,
  };
}

export function DashboardClient({
  initialUser,
  initialBookings,
  initialTeam,
  initialTours,
  reviewsCount,
}: DashboardClientProps) {
  const router = useRouter();
  const { language, t } = useLanguage();
  const isBn = language === "bn";

  const [user, setUser] = useState<AuthUser | null>(initialUser);
  const [bookings, setBookings] = useState<ManualBooking[]>(initialBookings);
  const [team, setTeam] = useState<TeamMember[]>(initialTeam);
  const [tours, setTours] = useState<Tour[]>(initialTours);

  const [activeTab, setActiveTab] = useState<"analytics" | "orders" | "packages">(
    "analytics"
  );
  const [statusFilter, setStatusFilter] = useState<"all" | BookingStatus>("all");
  const [orderSearch, setOrderSearch] = useState("");
  const [pkgSearch, setPkgSearch] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Add / Edit Package modal state
  const [pkgFormOpen, setPkgFormOpen] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [pkgForm, setPkgForm] = useState<CreateTourPayload>(emptyFormState);
  const [highlightsText, setHighlightsText] = useState("");
  const [includesText, setIncludesText] = useState("");
  const [pkgSaving, setPkgSaving] = useState(false);
  const [pkgError, setPkgError] = useState<string | null>(null);

  const stats = useMemo(() => {
    const pending = bookings.filter((b) => b.status === "pending").length;
    const confirmed = bookings.filter((b) => b.status === "confirmed").length;
    const completed = bookings.filter((b) => b.status === "completed").length;
    const totalSeats = bookings
      .filter((b) => b.status !== "cancelled")
      .reduce((sum, b) => sum + b.guestsCount, 0);
    const totalRevenue = bookings
      .filter((b) => b.status !== "cancelled")
      .reduce((sum, b) => sum + b.totalAmountBdt, 0);

    const catBreakdown = (["day-long", "relax", "adventure"] as TourCategory[]).map(
      (cat) => {
        const list = bookings.filter(
          (b) => b.tourCategory === cat && b.status !== "cancelled"
        );
        const rev = list.reduce((s, b) => s + b.totalAmountBdt, 0);
        return {
          cat,
          count: list.length,
          revenue: rev,
          share: totalRevenue > 0 ? Math.round((rev / totalRevenue) * 100) : 0,
        };
      }
    );

    return {
      total: bookings.length,
      pending,
      confirmed,
      completed,
      totalSeats,
      totalRevenue,
      catBreakdown,
    };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchStatus = statusFilter === "all" || b.status === statusFilter;
      const matchQuery =
        !q ||
        b.guestName.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q) ||
        b.bookingCode.toLowerCase().includes(q) ||
        b.bookedThroughName.toLowerCase().includes(q) ||
        b.tourTitle.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [bookings, statusFilter, orderSearch]);

  const filteredTours = useMemo(() => {
    const q = pkgSearch.trim().toLowerCase();
    if (!q) return tours;
    return tours.filter((item) => {
      const loc = getLocalizedTour(item, language);
      return (
        loc.title.toLowerCase().includes(q) ||
        loc.destination.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q)
      );
    });
  }, [tours, pkgSearch, language]);

  async function handleDemoLogin() {
    setAuthSubmitting(true);
    try {
      const authed = await tourBazzApi.login({
        identifier: "tarek@tourbazzbd.com",
        password: "tourbazz2026",
      });
      setUser(authed);
      await handleSyncAll();
    } finally {
      setAuthSubmitting(false);
    }
  }

  async function handleLogout() {
    await tourBazzApi.logout();
    setUser(null);
    router.refresh();
  }

  async function handleSyncAll() {
    setRefreshing(true);
    try {
      const [freshBookings, freshTeam, freshTours] = await Promise.all([
        tourBazzApi.getBookings(),
        tourBazzApi.getTeamMembers(),
        tourBazzApi.getTours(),
      ]);
      setBookings(freshBookings);
      setTeam(freshTeam);
      setTours(freshTours);
      setToast(
        isBn ? "লাইভ ডাটা সিঙ্ক সম্পন্ন হয়েছে।" : "Synced live data from store."
      );
    } finally {
      setRefreshing(false);
    }
  }

  async function handleStatusChange(id: string, nextStatus: BookingStatus) {
    setUpdatingId(id);
    setToast(null);
    try {
      const updated = await tourBazzApi.updateBookingStatus(id, nextStatus);
      setBookings((prev) => prev.map((b) => (b.id === id ? updated : b)));
      setToast(
        `${updated.bookingCode} (${updated.guestName}) → "${updated.status}"`
      );
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleDeleteBooking(booking: ManualBooking) {
    if (
      !window.confirm(
        isBn
          ? `${booking.bookingCode} অর্ডারটি মুছে ফেলবেন?`
          : `Delete order ${booking.bookingCode}?`
      )
    ) {
      return;
    }
    await tourBazzApi.deleteBooking(booking.id);
    setBookings((prev) => prev.filter((b) => b.id !== booking.id));
    setToast(
      isBn
        ? `${booking.bookingCode} অর্ডারটি মুছে ফেলা হয়েছে।`
        : `Deleted order ${booking.bookingCode}.`
    );
  }

  function openAddPackage() {
    setEditingSlug(null);
    setPkgError(null);
    setPkgForm(emptyFormState());
    setHighlightsText("সায়েদাবাদ রিজার্ভ বাস, অভিজ্ঞ গাইড");
    setIncludesText("আপ-ডাউন বাস ভাড়া, গাইড সমন্বয়");
    setPkgFormOpen(true);
  }

  function openEditPackage(tour: Tour) {
    setEditingSlug(tour.slug);
    setPkgError(null);
    setPkgForm({
      titleBn: tour.bn?.title || tour.banglaTitle || tour.title,
      titleEn: tour.title,
      subtitleBn: tour.bn?.subtitle || tour.subtitle,
      subtitleEn: tour.subtitle,
      category: tour.category,
      destinationBn: tour.bn?.destination || tour.destination,
      destinationEn: tour.destination,
      durationLabelBn: tour.bn?.durationLabel || tour.durationLabel,
      durationLabelEn: tour.durationLabel,
      departureTimeBn: tour.bn?.departureTime || tour.departureTime,
      departureTimeEn: tour.departureTime,
      returnTimeBn: tour.bn?.returnTime || tour.returnTime,
      returnTimeEn: tour.returnTime,
      priceBdt: tour.priceBdt,
      additionalCostBdt: tour.additionalCostBdt ?? 0,
      additionalCostLabelBn: tour.bn?.additionalCostLabel || "",
      additionalCostLabelEn: tour.additionalCostLabel || "",
      bookingMoneyNoteBn:
        tour.bn?.bookingMoneyNote || tour.bookingMoneyNote || "",
      seatsAvailable: tour.seatsAvailable,
      maxGuests: tour.maxGuests,
      nextBatchDate: tour.nextBatchDate,
      coverImage: tour.coverImage,
      isFeatured: tour.isFeatured,
    });
    setHighlightsText((tour.bn?.highlights || tour.highlights).join(", "));
    setIncludesText((tour.bn?.includes || tour.includes).join(", "));
    setPkgFormOpen(true);
  }

  async function handleSavePackage(e: React.FormEvent) {
    e.preventDefault();
    setPkgError(null);
    setPkgSaving(true);

    const parsedHighlights = highlightsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const parsedIncludes = includesText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: CreateTourPayload = {
      ...pkgForm,
      additionalCostBdt:
        pkgForm.additionalCostBdt && pkgForm.additionalCostBdt > 0
          ? Number(pkgForm.additionalCostBdt)
          : 0,
      priceBdt: Number(pkgForm.priceBdt),
      seatsAvailable: Number(pkgForm.seatsAvailable),
      maxGuests: Number(pkgForm.maxGuests),
      highlightsBn: parsedHighlights,
      includesBn: parsedIncludes,
    };

    try {
      if (editingSlug) {
        const updated = await tourBazzApi.updateTour(editingSlug, payload);
        setTours((prev) =>
          prev.map((item) => (item.slug === editingSlug ? updated : item))
        );
        setToast(
          isBn ? "প্যাকেজ সফলভাবে আপডেট হয়েছে!" : "Package updated live!"
        );
      } else {
        const created = await tourBazzApi.createTour(payload);
        setTours((prev) => [created, ...prev]);
        setToast(
          isBn ? "নতুন প্যাকেজ সফলভাবে যুক্ত হয়েছে!" : "New package added live!"
        );
      }
      setPkgFormOpen(false);
    } catch (err) {
      setPkgError(
        err instanceof Error ? err.message : "Failed to save tour package."
      );
    } finally {
      setPkgSaving(false);
    }
  }

  async function handleDeletePackage(tour: Tour) {
    const loc = getLocalizedTour(tour, language);
    if (
      !window.confirm(
        isBn
          ? `"${loc.title}" প্যাকেজটি ডিলিট করতে চান?`
          : `Delete package "${loc.title}"?`
      )
    ) {
      return;
    }
    try {
      await tourBazzApi.deleteTour(tour.slug);
      setTours((prev) => prev.filter((item) => item.slug !== tour.slug));
      setToast(isBn ? "প্যাকেজটি ডিলিট হয়েছে।" : "Package deleted.");
    } catch (err) {
      setToast(err instanceof Error ? err.message : "Failed to delete package.");
    }
  }

  // Protected Auth Gate if not signed in yet
  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="mui-card-elevated rounded-3xl p-7 text-center sm:p-9"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF3EE] text-[#115E3B]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
            {isBn
              ? "ড্যাশবোর্ডে প্রবেশ করতে সাইন ইন করুন"
              : "Sign In to Access Dashboard"}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {isBn
              ? "অ্যানালিটিক্স, ম্যানুয়াল অর্ডার পরিচালনা এবং নতুন প্যাকেজ Add / Edit / Delete করতে আপনার অ্যাকাউন্টে সাইন ইন করুন।"
              : "Sign in or create an organizer account to view analytics, manage orders, and add, edit, or delete tour packages."}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-[#115E3B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0A4128]"
            >
              <KeyRound className="h-4 w-4" />
              {isBn ? "সাইন ইন করুন" : "Sign In"}
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 hover:bg-gray-50"
            >
              <UserPlus className="h-4 w-4" />
              {isBn ? "নতুন একাউন্ট" : "Sign Up"}
            </Link>
          </div>

          <div className="mt-6 rounded-2xl border border-emerald-200 bg-[#F1F6F3] p-4 text-xs">
            <p className="font-bold text-[#115E3B]">
              {isBn ? "১-ক্লিক ডেমো অ্যাডমিন লগইন" : "Instant Demo Admin Access"}
            </p>
            <p className="mt-0.5 text-slate-600">
              tarek@tourbazzbd.com • tourbazz2026
            </p>
            <button
              type="button"
              disabled={authSubmitting}
              onClick={handleDemoLogin}
              className="mt-2.5 cursor-pointer rounded-lg bg-[#E04F26] px-4 py-2 text-xs font-bold text-white hover:bg-[#C83E18] disabled:opacity-60"
            >
              {authSubmitting
                ? isBn
                  ? "লগইন হচ্ছে..."
                  : "Signing in..."
                : isBn
                ? "অ্যাডমিন হিসেবে প্রবেশ করুন"
                : "Sign In as Demo Admin"}
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 md:flex-row md:items-center">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#115E3B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t.admin.backHome}
          </Link>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {isBn ? "TourBazz BD ড্যাশবোর্ড" : "TourBazz BD Control Dashboard"}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.admin.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-[#EAF3EE] px-3.5 py-1.5 text-xs font-bold text-[#115E3B]">
            <UserCheck className="h-3.5 w-3.5" />
            <span>{user.name}</span>
          </div>

          <button
            type="button"
            onClick={handleSyncAll}
            disabled={refreshing}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#115E3B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0A4128] disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
            />
            {t.admin.syncBtn}
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-gray-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            {isBn ? "লগআউট" : "Sign Out"}
          </button>
        </div>
      </div>

      {/* Main Dashboard Navigation Tabs */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl border border-gray-200 bg-white p-1.5 shadow-2xs">
          {[
            {
              id: "analytics" as const,
              icon: BarChart3,
              label: isBn ? "অ্যানালিটিক্স" : "Analytics",
            },
            {
              id: "orders" as const,
              icon: ShoppingBag,
              label: `${isBn ? "অর্ডারসমূহ" : "Orders"} (${formatDigits(
                stats.total,
                language
              )})`,
            },
            {
              id: "packages" as const,
              icon: Package,
              label: `${isBn ? "প্যাকেজ ম্যানেজ" : "Packages"} (${formatDigits(
                tours.length,
                language
              )})`,
            },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                  active ? "text-white" : "text-slate-700 hover:text-[#115E3B]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dashboardMainTab"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#115E3B] shadow-xs"
                  />
                )}
                <tab.icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === "packages" && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={openAddPackage}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#E04F26] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#C83E18]"
          >
            <Plus className="h-4 w-4" />
            {isBn ? "নতুন প্যাকেজ যোগ করুন" : "Add New Package"}
          </motion.button>
        )}
      </div>

      {toast && (
        <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-900">
          {toast}
        </div>
      )}

      {/* TAB 1: ANALYTICS */}
      {activeTab === "analytics" && (
        <div className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <motion.div whileHover={{ y: -3 }} className="mui-card rounded-2xl p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>{t.admin.kpiTotal}</span>
                <CalendarCheck2 className="h-4 w-4 text-[#115E3B]" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-slate-900">
                {formatDigits(stats.total, language)}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {formatDigits(stats.totalSeats, language)}{" "}
                {isBn ? "টি সিট বুকড" : "total seats booked"}
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} className="mui-card rounded-2xl p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>{t.admin.kpiPending}</span>
                <Clock3 className="h-4 w-4 text-amber-600" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-amber-700">
                {formatDigits(stats.pending, language)}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {t.booking.payAfterCall}
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -3 }} className="mui-card rounded-2xl p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>{t.admin.kpiConfirmed}</span>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-emerald-700">
                {formatDigits(stats.confirmed + stats.completed, language)}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {formatDigits(reviewsCount, language)} {t.nav.reviews}
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="mui-card-elevated rounded-2xl bg-[#115E3B] p-5 text-white"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-emerald-100">
                <span>{t.admin.kpiVolume}</span>
                <ShieldCheck className="h-4 w-4 text-amber-300" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-white">
                {formatBdt(stats.totalRevenue, language)}
              </p>
              <p className="mt-0.5 text-xs text-emerald-100">
                {formatDigits(tours.length, language)}{" "}
                {isBn ? "টি সক্রিয় প্যাকেজ" : "active packages"}
              </p>
            </motion.div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Category Breakdown Bar Chart */}
            <div className="mui-card rounded-2xl p-6 lg:col-span-7">
              <h2 className="text-base font-extrabold text-slate-900">
                {isBn
                  ? "ক্যাটাগরি অনুযায়ী অর্ডার ও রেভিনিউ অ্যানালিটিক্স"
                  : "Revenue & Order Share by Tour Category"}
              </h2>
              <div className="mt-5 space-y-5">
                {stats.catBreakdown.map((item) => {
                  const catTitle =
                    item.cat === "day-long"
                      ? t.card.dayLong
                      : item.cat === "adventure"
                      ? t.card.adventure
                      : t.card.relax;
                  return (
                    <div key={item.cat}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-800">
                          {catTitle} ({formatDigits(item.count, language)}{" "}
                          {isBn ? "টি অর্ডার" : "orders"})
                        </span>
                        <span className="font-extrabold text-[#115E3B]">
                          {formatBdt(item.revenue, language)} (
                          {formatDigits(item.share, language)}%)
                        </span>
                      </div>
                      <div className="mt-2 h-3 overflow-hidden rounded-full bg-gray-100">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(4, item.share)}%` }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                          className={`h-full rounded-full ${
                            item.cat === "day-long"
                              ? "bg-[#E04F26]"
                              : item.cat === "adventure"
                              ? "bg-amber-500"
                              : "bg-[#115E3B]"
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Referral Leaderboard */}
            <div className="mui-card rounded-2xl p-6 lg:col-span-5">
              <h2 className="text-base font-extrabold text-slate-900">
                {t.admin.leaderboardTitle}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {t.admin.leaderboardSub}
              </p>

              <div className="mt-4 space-y-2.5">
                {team.map((rawMember) => {
                  const member = getLocalizedTeamMember(rawMember, language);
                  return (
                    <div
                      key={member.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-[#FAF9F6] p-3"
                    >
                      <div className="flex items-center gap-2.5">
                        {member.avatar ? (
                          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-gray-200">
                            <Image
                              src={member.avatar}
                              alt={member.name}
                              fill
                              sizes="40px"
                              className="object-cover object-top"
                            />
                          </div>
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#115E3B] text-xs font-bold text-white">
                            {member.name.slice(0, 2)}
                          </div>
                        )}
                        <div>
                          <p className="text-xs font-bold text-slate-900">
                            {member.name}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {member.designation}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-extrabold text-[#115E3B]">
                          {formatDigits(member.referralBookingsCount, language)}
                        </p>
                        <p className="text-[10px] text-slate-500">
                          {t.admin.bookingsUnit}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ORDERS */}
      {activeTab === "orders" && (
        <div className="mui-card mt-6 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-3 border-b border-gray-100 pb-4 sm:flex-row sm:items-center">
            <h2 className="text-base font-extrabold text-slate-900">
              {t.admin.requestsTitle}
            </h2>

            <div className="flex flex-wrap gap-1.5">
              {(
                ["all", "pending", "confirmed", "completed", "cancelled"] as const
              ).map((st) => {
                const isActive = statusFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`relative cursor-pointer rounded-full px-3 py-1 text-xs font-bold capitalize transition-colors ${
                      isActive
                        ? "text-white"
                        : "bg-gray-100 text-slate-700 hover:bg-gray-200"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="adminStatusPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-slate-900"
                      />
                    )}
                    <span className="relative z-10">{st}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative mt-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={orderSearch}
              onChange={(e) => setOrderSearch(e.target.value)}
              placeholder={t.admin.searchPh}
              className="w-full rounded-xl border border-gray-300 bg-[#FAF9F6] py-2.5 pl-10 pr-3 text-sm focus:border-[#115E3B] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="mt-5 space-y-3">
            {filteredBookings.length === 0 ? (
              <p className="rounded-xl border border-dashed border-gray-300 py-8 text-center text-sm text-slate-500">
                {isBn ? "কোনো অর্ডার পাওয়া যায়নি।" : "No orders match this filter."}
              </p>
            ) : (
              filteredBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="rounded-2xl border border-gray-200 bg-[#FAF9F6] p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#115E3B]">
                          {booking.bookingCode}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${STATUS_BADGE_MAP[booking.status]}`}
                        >
                          {booking.status}
                        </span>
                      </div>
                      <h3 className="mt-1 text-base font-bold text-slate-900">
                        {booking.guestName}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={booking.status}
                        disabled={updatingId === booking.id}
                        onChange={(e) =>
                          handleStatusChange(
                            booking.id,
                            e.target.value as BookingStatus
                          )
                        }
                        aria-label={`Change status for ${booking.guestName}`}
                        className="rounded-xl border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:border-[#115E3B] focus:outline-none"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => handleDeleteBooking(booking)}
                        title="Delete order"
                        className="cursor-pointer rounded-xl border border-rose-200 bg-white p-1.5 text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-2.5 grid gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
                    <p className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-[#E04F26]" />
                      <span className="font-semibold">{booking.phone}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <UserCheck className="h-3.5 w-3.5 text-[#115E3B]" />
                      <span>
                        Via:{" "}
                        <strong className="text-[#115E3B]">
                          {booking.bookedThroughName}
                        </strong>
                      </span>
                    </p>
                    <p className="flex items-start gap-1.5 sm:col-span-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>
                        {booking.address} (Pickup: {booking.pickupPoint})
                      </span>
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 pt-2.5 text-xs">
                    <span className="font-semibold text-slate-800">
                      {booking.tourTitle} •{" "}
                      {formatTourDate(booking.batchDate, language)} •{" "}
                      {formatDigits(booking.guestsCount, language)}{" "}
                      {booking.guestsCount === 1
                        ? t.booking.guestSingle
                        : t.booking.guestPlural}
                    </span>
                    <span className="text-sm font-extrabold text-[#115E3B]">
                      {formatBdt(booking.totalAmountBdt, language)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: PACKAGES CRUD */}
      {activeTab === "packages" && (
        <div className="mt-6 space-y-6">
          <div className="mui-card rounded-2xl p-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={pkgSearch}
                onChange={(e) => setPkgSearch(e.target.value)}
                placeholder={
                  isBn
                    ? "প্যাকেজের নাম বা গন্তব্য লিখে খুঁজুন..."
                    : "Search packages by title or destination..."
                }
                className="w-full rounded-xl border border-gray-200 bg-[#FAF9F6] py-2.5 pl-10 pr-3 text-sm focus:border-[#115E3B] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTours.map((tour) => {
              const loc = getLocalizedTour(tour, language);
              return (
                <div
                  key={tour.id}
                  className="mui-card flex flex-col overflow-hidden rounded-2xl"
                >
                  <div className="relative h-40 w-full bg-slate-100">
                    <Image
                      src={tour.coverImage}
                      alt={loc.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-slate-900/80 px-2.5 py-0.5 text-[10px] font-bold text-white uppercase">
                      {tour.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {loc.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {loc.destination} •{" "}
                      {formatDigits(tour.seatsAvailable, language)} seats left
                    </p>
                    <p className="mt-2 text-sm font-extrabold text-[#115E3B]">
                      {formatBdt(tour.priceBdt, language)}
                      {tour.additionalCostBdt
                        ? ` + ${formatBdt(tour.additionalCostBdt, language)}`
                        : ""}
                    </p>

                    <div className="mt-auto flex items-center gap-2 border-t border-gray-100 pt-3.5">
                      <button
                        type="button"
                        onClick={() => openEditPackage(tour)}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-gray-300 bg-white py-2 text-xs font-bold text-slate-800 hover:border-[#115E3B] hover:text-[#115E3B]"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        {isBn ? "এডিট" : "Edit"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletePackage(tour)}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        {isBn ? "ডিলিট" : "Delete"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ADD / EDIT PACKAGE MODAL */}
      <AnimatePresence>
        {pkgFormOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPkgFormOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSavePackage}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-3.5">
                <h2 className="text-lg font-extrabold text-slate-900">
                  {editingSlug
                    ? isBn
                      ? "প্যাকেজ তথ্য এডিট করুন"
                      : "Edit Tour Package"
                    : isBn
                    ? "নতুন ট্যুর প্যাকেজ যোগ করুন"
                    : "Add New Tour Package"}
                </h2>
                <button
                  type="button"
                  onClick={() => setPkgFormOpen(false)}
                  className="cursor-pointer rounded-full border border-gray-200 p-1.5 text-slate-500 hover:bg-gray-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {pkgError && (
                <div className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-bold text-red-800">
                  {pkgError}
                </div>
              )}

              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isBn ? "বাংলা শিরোনাম *" : "Bangla Title *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={pkgForm.titleBn}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, titleBn: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isBn ? "ইংরেজি শিরোনাম *" : "English Title *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={pkgForm.titleEn}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, titleEn: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isBn ? "গন্তব্য (বাংলা) *" : "Destination (Bangla) *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={pkgForm.destinationBn}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, destinationBn: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isBn ? "গন্তব্য (ইংরেজি) *" : "Destination (English) *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={pkgForm.destinationEn}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, destinationEn: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isBn ? "ক্যাটাগরি *" : "Category *"}
                  </label>
                  <select
                    value={pkgForm.category}
                    onChange={(e) =>
                      setPkgForm({
                        ...pkgForm,
                        category: e.target.value as TourCategory,
                      })
                    }
                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  >
                    <option value="day-long">Day-Long</option>
                    <option value="relax">Relax Tour</option>
                    <option value="adventure">Full Adventure</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isBn ? "কভার ছবি *" : "Cover Photo *"}
                  </label>
                  <select
                    value={pkgForm.coverImage}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, coverImage: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  >
                    {COVER_IMAGE_OPTIONS.map((img) => (
                      <option key={img.path} value={img.path}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isBn ? "মূল ইভেন্ট ফি (৳) *" : "Base Event Fee (BDT) *"}
                  </label>
                  <input
                    type="number"
                    min={100}
                    required
                    value={pkgForm.priceBdt}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, priceBdt: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isBn
                      ? "অতিরিক্ত খরচ (৳, না থাকলে ০)"
                      : "Extra Cost (BDT, 0 if none)"}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={pkgForm.additionalCostBdt ?? 0}
                    onChange={(e) =>
                      setPkgForm({
                        ...pkgForm,
                        additionalCostBdt: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isBn ? "সিট বাকি *" : "Seats Available *"}
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={pkgForm.seatsAvailable}
                    onChange={(e) =>
                      setPkgForm({
                        ...pkgForm,
                        seatsAvailable: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isBn ? "পরবর্তী যাত্রার তারিখ" : "Next Batch Date"}
                  </label>
                  <input
                    type="date"
                    value={pkgForm.nextBatchDate}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, nextBatchDate: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isBn ? "বিস্তারিত বিবরণ (বাংলা)" : "Subtitle (Bangla)"}
                  </label>
                  <textarea
                    rows={2}
                    value={pkgForm.subtitleBn}
                    onChange={(e) =>
                      setPkgForm({ ...pkgForm, subtitleBn: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isBn
                      ? "হাইলাইটস (কমা দিয়ে আলাদা করুন)"
                      : "Highlights (Comma-separated)"}
                  </label>
                  <input
                    type="text"
                    value={highlightsText}
                    onChange={(e) => setHighlightsText(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isBn
                      ? "প্যাকেজে যা থাকছে (কমা দিয়ে আলাদা করুন)"
                      : "Includes (Comma-separated)"}
                  </label>
                  <input
                    type="text"
                    value={includesText}
                    onChange={(e) => setIncludesText(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2.5 border-t border-gray-100 pt-4">
                <button
                  type="button"
                  onClick={() => setPkgFormOpen(false)}
                  className="cursor-pointer rounded-xl border border-gray-300 px-4 py-2 text-xs font-bold text-slate-700"
                >
                  {isBn ? "বাতিল" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={pkgSaving}
                  className="cursor-pointer rounded-xl bg-[#115E3B] px-5 py-2 text-xs font-bold text-white hover:bg-[#0A4128] disabled:opacity-60"
                >
                  {pkgSaving
                    ? isBn
                      ? "সংরক্ষণ হচ্ছে..."
                      : "Saving..."
                    : editingSlug
                    ? isBn
                      ? "আপডেট সেভ করুন"
                      : "Save Changes"
                    : isBn
                    ? "প্যাকেজ তৈরি করুন"
                    : "Create Package"}
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
