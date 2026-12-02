"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarCheck2,
  CheckCircle2,
  Clock3,
  Database,
  MapPin,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { API_BASE_URL, isExternalBackendConfigured } from "@/lib/api/config";
import { tourBazzApi } from "@/lib/api/services";
import {
  formatBdt,
  formatDateTime,
  formatDigits,
  formatTourDate,
} from "@/lib/format";
import { getLocalizedTeamMember } from "@/lib/i18n/localize";
import type {
  BookingStatus,
  ManualBooking,
  TeamMember,
} from "@/types/tourbazz";

interface AdminDashboardClientProps {
  initialBookings: ManualBooking[];
  initialTeam: TeamMember[];
  toursCount: number;
  reviewsCount: number;
}

const STATUS_BADGE_MAP: Record<BookingStatus, string> = {
  pending: "bg-amber-50 text-amber-800 border-amber-200",
  confirmed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  completed: "bg-sky-50 text-sky-800 border-sky-200",
  cancelled: "bg-rose-50 text-rose-800 border-rose-200",
};

export function AdminDashboardClient({
  initialBookings,
  initialTeam,
  toursCount,
  reviewsCount,
}: AdminDashboardClientProps) {
  const [bookings, setBookings] = useState<ManualBooking[]>(initialBookings);
  const [team, setTeam] = useState<TeamMember[]>(initialTeam);
  const [statusFilter, setStatusFilter] = useState<"all" | BookingStatus>(
    "all"
  );
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const { language, t } = useLanguage();

  const isExternal = isExternalBackendConfigured();

  const stats = useMemo(() => {
    const pending = bookings.filter((b) => b.status === "pending").length;
    const confirmed = bookings.filter((b) => b.status === "confirmed").length;
    const totalRevenue = bookings
      .filter((b) => b.status !== "cancelled")
      .reduce((sum, b) => sum + b.totalAmountBdt, 0);
    return { total: bookings.length, pending, confirmed, totalRevenue };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase();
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
  }, [bookings, statusFilter, search]);

  async function handleStatusChange(id: string, nextStatus: BookingStatus) {
    setUpdatingId(id);
    setToast(null);
    try {
      const updated = await tourBazzApi.updateBookingStatus(id, nextStatus);
      setBookings((prev) => prev.map((b) => (b.id === id ? updated : b)));
      setToast(
        `Updated ${updated.bookingCode} (${updated.guestName}) to "${updated.status}".`
      );
    } catch (err) {
      setToast(
        err instanceof Error ? err.message : "Failed to update booking status."
      );
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleRefresh() {
    setRefreshing(true);
    try {
      const [latestBookings, latestTeam] = await Promise.all([
        tourBazzApi.getBookings(),
        tourBazzApi.getTeamMembers(),
      ]);
      setBookings(latestBookings);
      setTeam(latestTeam);
      setToast("Synced live data from API.");
    } finally {
      setRefreshing(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 lg:flex-row lg:items-center">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#115E3B] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t.admin.backHome}
          </Link>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            {t.admin.title}
          </h1>
          <p className="mt-1 text-sm text-gray-600">{t.admin.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-700">
            <Database className="h-3.5 w-3.5 text-[#115E3B]" />
            <span>
              {isExternal ? `Backend: ${API_BASE_URL}` : t.brand.apiInternal}
            </span>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#115E3B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0C472C] disabled:opacity-60"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
            />
            {t.admin.syncBtn}
          </button>
        </div>
      </div>

      {toast && (
        <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-900">
          {toast}
        </div>
      )}

      {/* KPI Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <motion.div
          whileHover={{ y: -3 }}
          className="mui-card rounded-2xl p-4.5"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
            <span>{t.admin.kpiTotal}</span>
            <CalendarCheck2 className="h-4 w-4 text-[#115E3B]" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-gray-900">
            {formatDigits(stats.total, language)}
          </p>
          <p className="mt-0.5 text-xs text-gray-500">
            {formatDigits(toursCount, language)} {t.nav.tours}
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          className="mui-card rounded-2xl p-4.5"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
            <span>{t.admin.kpiPending}</span>
            <Clock3 className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-amber-700">
            {formatDigits(stats.pending, language)}
          </p>
          <p className="mt-0.5 text-xs text-gray-500">
            {t.booking.payAfterCall}
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          className="mui-card rounded-2xl p-4.5"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
            <span>{t.admin.kpiConfirmed}</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-emerald-700">
            {formatDigits(stats.confirmed, language)}
          </p>
          <p className="mt-0.5 text-xs text-gray-500">
            {formatDigits(reviewsCount, language)} {t.nav.reviews}
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -3 }}
          className="mui-card-elevated rounded-2xl bg-[#115E3B] p-4.5 text-white"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-emerald-100">
            <span>{t.admin.kpiVolume}</span>
            <ShieldCheck className="h-4 w-4 text-amber-300" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-white">
            {formatBdt(stats.totalRevenue, language)}
          </p>
          <p className="mt-0.5 text-xs text-emerald-100">BDT</p>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="flex flex-col justify-between gap-3 border-b border-gray-100 pb-4 sm:flex-row sm:items-center">
              <h2 className="text-base font-bold text-gray-900">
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
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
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
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.admin.searchPh}
                className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm focus:border-[#115E3B] focus:outline-none"
              />
            </div>

            <div className="mt-4 space-y-3">
              {filteredBookings.length === 0 ? (
                <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-sm text-gray-500">
                  No manual bookings matched this filter.
                </div>
              ) : (
                filteredBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="rounded-lg border border-gray-200 bg-gray-50/60 p-4 hover:bg-white"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#115E3B]">
                            {booking.bookingCode}
                          </span>
                          <span
                            className={`rounded border px-2 py-0.5 text-[11px] font-bold capitalize ${
                              STATUS_BADGE_MAP[booking.status]
                            }`}
                          >
                            {booking.status}
                          </span>
                          <span className="text-[11px] text-gray-500">
                            {formatDateTime(booking.createdAt, language)}
                          </span>
                        </div>
                        <h3 className="mt-1 text-sm font-bold text-gray-900">
                          {booking.guestName}
                        </h3>
                      </div>

                      <select
                        id={`status-${booking.id}`}
                        value={booking.status}
                        disabled={updatingId === booking.id}
                        onChange={(e) =>
                          handleStatusChange(
                            booking.id,
                            e.target.value as BookingStatus
                          )
                        }
                        className="rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-800 focus:border-[#115E3B] focus:outline-none"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>

                    <div className="mt-2.5 grid gap-1.5 text-xs text-gray-700 sm:grid-cols-2">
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
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-400" />
                        <span>
                          {booking.address} (Pickup: {booking.pickupPoint})
                        </span>
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 pt-2.5 text-xs">
                      <span className="font-semibold text-gray-800">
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

                    {booking.notes && (
                      <p className="mt-2 rounded bg-white px-2.5 py-1.5 text-xs text-gray-600 border border-gray-100">
                        Note: {booking.notes}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="text-base font-bold text-gray-900">
              {t.admin.leaderboardTitle}
            </h2>
            <p className="mt-0.5 text-xs text-gray-500">
              {t.admin.leaderboardSub}
            </p>

            <div className="mt-4 space-y-2.5">
              {team.map((rawMember) => {
                const member = getLocalizedTeamMember(rawMember, language);
                return (
                  <div
                    key={member.id}
                    className="flex items-center justify-between gap-3 rounded-lg bg-gray-50 p-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      {member.avatar ? (
                        <div className="relative h-10 w-10 overflow-hidden rounded-lg border border-gray-200">
                          <Image
                            src={member.avatar}
                            alt={member.name}
                            fill
                            sizes="40px"
                            className="object-cover object-top"
                          />
                        </div>
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#115E3B] text-xs font-bold text-white">
                          {member.name.slice(0, 2)}
                        </div>
                      )}
                      <div>
                        <p className="text-xs font-bold text-gray-900">
                          {member.name}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          {member.awardTitle}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-extrabold text-[#115E3B]">
                        {formatDigits(member.referralBookingsCount, language)}
                      </p>
                      <p className="text-[10px] text-gray-500">
                        {t.admin.bookingsUnit}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
            <h3 className="text-sm font-bold text-gray-900">
              {t.admin.apiTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
              All data reads &amp; writes pass through{" "}
              <code className="font-semibold text-gray-900">
                src/lib/api/services.ts
              </code>
              . Set{" "}
              <code className="font-semibold text-gray-900">
                NEXT_PUBLIC_API_BASE_URL
              </code>{" "}
              when connecting your external backend.
            </p>
            <ul className="mt-3 space-y-1 font-[family-name:var(--font-mono)] text-[11px] text-gray-600">
              <li>GET /tours &amp; /tours/:slug</li>
              <li>GET /team</li>
              <li>GET, POST /reviews</li>
              <li>GET, POST /bookings</li>
              <li>PATCH /bookings/:id</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
