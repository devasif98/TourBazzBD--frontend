"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  MessageCircle,
  Minus,
  PhoneCall,
  Plus,
  Search,
  Star,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { BANK_ACCOUNT_DETAILS, COMPLAINT_DESK } from "@/data/seed";
import { tourBazzApi } from "@/lib/api/services";
import { formatBdt, formatDigits, formatTourDate } from "@/lib/format";
import { getLocalizedTeamMember, getLocalizedTour } from "@/lib/i18n/localize";
import type {
  ManualBooking,
  Review,
  TeamMember,
  Tour,
} from "@/types/tourbazz";

interface ManualBookingSectionProps {
  tours: Tour[];
  teamMembers: TeamMember[];
  selectedTourId?: string;
  selectedHostId?: string;
  selectionVersion?: number;
  onSelectedTourChange?: (tourId: string) => void;
  onBookingCreated?: (booking: ManualBooking) => void;
  onReviewCreated?: (review: Review) => void;
  compactHeader?: boolean;
}

export function ManualBookingSection({
  tours,
  teamMembers,
  selectedTourId,
  selectedHostId,
  selectionVersion = 0,
  onSelectedTourChange,
  onBookingCreated,
  onReviewCreated,
  compactHeader = false,
}: ManualBookingSectionProps) {
  const { language, t } = useLanguage();

  const [internalTourId, setInternalTourId] = useState<string>(
    selectedTourId || tours[0]?.id || ""
  );
  const tourId = onSelectedTourChange
    ? selectedTourId || tours[0]?.id || ""
    : internalTourId;

  const selectedTour = useMemo(
    () => tours.find((item) => item.id === tourId) || tours[0],
    [tours, tourId]
  );
  const localizedSelectedTour = useMemo(
    () => (selectedTour ? getLocalizedTour(selectedTour, language) : undefined),
    [selectedTour, language]
  );

  const [customBatch, setCustomBatch] = useState<{
    tourId: string;
    date: string;
  } | null>(null);
  const batchDate =
    customBatch?.tourId === tourId
      ? customBatch.date
      : selectedTour?.nextBatchDate || "";

  const [customPickup, setCustomPickup] = useState<{
    tourId: string;
    point: string;
  } | null>(null);
  const pickupPoint =
    customPickup?.tourId === tourId
      ? customPickup.point
      : localizedSelectedTour?.pickupPoints[0] || "";

  const [guestsCount, setGuestsCount] = useState<number>(2);
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [bookedThroughKey, setBookedThroughKey] = useState<string>(
    selectedHostId || teamMembers[0]?.id || ""
  );
  const [refDropdownOpen, setRefDropdownOpen] = useState(false);
  const [refSearchQuery, setRefSearchQuery] = useState("");
  const refContainerRef = useRef<HTMLDivElement>(null);
  const refSearchInputRef = useRef<HTMLInputElement>(null);

  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedState, setConfirmedState] = useState<{
    booking: ManualBooking;
    version: number;
  } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Post-booking Review Popup State
  const [reviewPopupOpen, setReviewPopupOpen] = useState(false);
  const [popupRating, setPopupRating] = useState(5);
  const [popupComment, setPopupComment] = useState("");
  const [popupLocation, setPopupLocation] = useState("");
  const [popupSubmitting, setPopupSubmitting] = useState(false);
  const [popupSuccess, setPopupSuccess] = useState(false);
  const [popupError, setPopupError] = useState<string | null>(null);

  const confirmedBooking =
    confirmedState && confirmedState.version === selectionVersion
      ? confirmedState.booking
      : null;

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        refContainerRef.current &&
        !refContainerRef.current.contains(e.target as Node)
      ) {
        setRefDropdownOpen(false);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setRefDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (refDropdownOpen) {
      const id = requestAnimationFrame(() => {
        refSearchInputRef.current?.focus();
      });
      return () => cancelAnimationFrame(id);
    }
  }, [refDropdownOpen]);

  function handleTourChange(nextId: string) {
    if (onSelectedTourChange) {
      onSelectedTourChange(nextId);
    } else {
      setInternalTourId(nextId);
    }
    setCustomBatch(null);
    setCustomPickup(null);
  }

  function getRoleDisplayLabel(role: TeamMember["role"]): string {
    if (role === "admin") return t.team.roleAdmin;
    if (role === "volunteer") return t.team.roleVolunteer;
    return t.team.roleMod;
  }

  const chosenTeamMember = useMemo(
    () =>
      teamMembers.find((m) => m.id === bookedThroughKey) || teamMembers[0],
    [teamMembers, bookedThroughKey]
  );

  const filteredTeamOptions = useMemo(() => {
    const q = refSearchQuery.trim().toLowerCase();
    if (!q) return teamMembers;
    return teamMembers.filter((m) => {
      const hay = [
        m.name,
        m.designation,
        m.phone,
        m.role,
        m.bn?.name ?? "",
        m.bn?.designation ?? "",
        m.role === "admin"
          ? "এডমিন অ্যাডমিন"
          : m.role === "volunteer"
          ? "ভলান্টিয়ার"
          : "মডারেটর",
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [teamMembers, refSearchQuery]);

  const selectedRefDisplayLabel = chosenTeamMember
    ? `${getLocalizedTeamMember(chosenTeamMember, language).name} — ${getRoleDisplayLabel(
        chosenTeamMember.role
      )}`
    : t.booking.bookedThroughPh;

  const totalAmount = (selectedTour?.priceBdt ?? 0) * guestsCount;
  const extraTotalAmount = (selectedTour?.additionalCostBdt ?? 0) * guestsCount;
  const grandTotalAmount =
    (selectedTour?.totalEstimatedBdt ??
      (selectedTour?.priceBdt ?? 0) + (selectedTour?.additionalCostBdt ?? 0)) *
    guestsCount;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!selectedTour) {
      setError("Please select a tour package first.");
      return;
    }

    if (!guestName.trim() || !phone.trim() || !address.trim()) {
      setError(
        language === "bn"
          ? "ম্যানুয়াল কনফার্মেশনের জন্য অনুগ্রহ করে পূর্ণ নাম, মোবাইল নম্বর ও ঠিকানা লিখুন।"
          : "Please fill in your full name, phone number, and address for manual confirmation."
      );
      return;
    }

    if (!chosenTeamMember) {
      setError(
        language === "bn"
          ? "কার মাধ্যমে বুক করছেন তা তালিকা থেকে সিলেক্ট করুন।"
          : "Please select who you are booking through."
      );
      return;
    }

    const roleEnglish =
      chosenTeamMember.role === "admin"
        ? "Admin"
        : chosenTeamMember.role === "volunteer"
        ? "Volunteer"
        : "Moderator";

    setSubmitting(true);
    try {
      const booking = await tourBazzApi.createManualBooking({
        guestName: guestName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        bookedThroughType: chosenTeamMember.role,
        bookedThroughId: chosenTeamMember.id,
        bookedThroughName: `${chosenTeamMember.name} (${roleEnglish})`,
        tourId: selectedTour.id,
        batchDate: batchDate || selectedTour.nextBatchDate,
        guestsCount,
        pickupPoint:
          pickupPoint ||
          localizedSelectedTour?.pickupPoints[0] ||
          "Sayedabad, Dhaka",
        notes: notes.trim() || undefined,
      });

      setConfirmedState({ booking, version: selectionVersion });
      onBookingCreated?.(booking);
      setPopupRating(5);
      setPopupComment("");
      setPopupLocation(address.trim());
      setPopupSuccess(false);
      setPopupError(null);
      setReviewPopupOpen(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit your manual booking right now."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyCode(code: string) {
    navigator.clipboard?.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  }

  async function handleSubmitPopupReview(e: React.FormEvent) {
    e.preventDefault();
    if (!confirmedBooking) return;
    setPopupError(null);
    if (!popupComment.trim()) {
      setPopupError(
        language === "bn"
          ? "অনুগ্রহ করে সংক্ষেপে আপনার মতামত লিখুন।"
          : "Please write a brief comment first."
      );
      return;
    }

    setPopupSubmitting(true);
    try {
      const created = await tourBazzApi.createReview({
        guestName: confirmedBooking.guestName,
        guestLocation:
          popupLocation.trim() ||
          confirmedBooking.address ||
          "Dhaka, Bangladesh",
        tourId: confirmedBooking.tourId,
        hostedById: confirmedBooking.bookedThroughId,
        rating: popupRating,
        comment: popupComment.trim(),
      });
      onReviewCreated?.(created);
      setPopupSuccess(true);
    } catch (err) {
      setPopupError(
        err instanceof Error ? err.message : "Could not submit review."
      );
    } finally {
      setPopupSubmitting(false);
    }
  }

  const whatsappTargetPhone =
    chosenTeamMember?.whatsapp || "8801911148928";

  const selectedTourCatText = selectedTour
    ? selectedTour.category === "day-long"
      ? t.card.dayLong
      : selectedTour.category === "adventure"
      ? t.card.adventure
      : t.card.relax
    : "";

  return (
    <section id="manual-booking" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!compactHeader && (
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#115E3B]">
              {t.booking.badge}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              {t.booking.title}
            </h2>
            <p className="mt-1.5 text-sm text-gray-600">{t.booking.subtitle}</p>
          </div>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left Form or Confirmation Slip */}
          <div className="lg:col-span-7">
            {confirmedBooking ? (
              <div className="rounded-xl border border-emerald-200 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gray-200 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white p-0.5">
                      <Image
                        src="/images/tourbazz-logo.jpg"
                        alt="TourBazz BD Logo"
                        fill
                        sizes="44px"
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#115E3B]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t.booking.slipTag}
                      </span>
                      <h3 className="text-xl font-extrabold text-gray-900">
                        {t.booking.slipThanks} {confirmedBooking.guestName}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyCode(confirmedBooking.bookingCode)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-300 bg-gray-50 px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-bold text-gray-900 hover:bg-gray-100"
                  >
                    <span>{confirmedBooking.bookingCode}</span>
                    <Copy className="h-3.5 w-3.5" />
                    {copiedCode && (
                      <span className="text-emerald-700">
                        {t.booking.slipCopied}
                      </span>
                    )}
                  </button>
                </div>

                <div className="mt-5 grid gap-4 rounded-lg bg-gray-50 p-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-gray-500">
                      {t.booking.slipTour}
                    </p>
                    <p className="mt-0.5 font-bold text-gray-900">
                      {confirmedBooking.tourTitle}
                    </p>
                    <p className="text-xs text-gray-600">
                      {formatTourDate(confirmedBooking.batchDate, language)} •{" "}
                      {formatDigits(confirmedBooking.guestsCount, language)}{" "}
                      {confirmedBooking.guestsCount === 1
                        ? t.booking.guestSingle
                        : t.booking.guestPlural}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{t.booking.slipRef}</p>
                    <p className="mt-0.5 font-bold text-[#115E3B]">
                      {confirmedBooking.bookedThroughName}
                    </p>
                    <p className="text-xs font-semibold uppercase text-amber-700">
                      {confirmedBooking.status}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">
                      {t.booking.slipNumber}
                    </p>
                    <p className="mt-0.5 font-semibold text-gray-900">
                      {confirmedBooking.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">
                      {t.booking.slipPickup}
                    </p>
                    <p className="mt-0.5 font-semibold text-gray-900">
                      {confirmedBooking.pickupPoint} —{" "}
                      {confirmedBooking.address}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-[#115E3B] px-5 py-4 text-white">
                  <div>
                    <p className="text-xs text-emerald-100">
                      {t.booking.slipPayable}
                    </p>
                    <p className="text-2xl font-extrabold text-white">
                      {formatBdt(confirmedBooking.totalAmountBdt, language)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`https://wa.me/${whatsappTargetPhone}?text=${encodeURIComponent(
                        `Assalamu Alaikum! Manual Booking Request (${confirmedBooking.bookingCode})\nName: ${confirmedBooking.guestName}\nPhone: ${confirmedBooking.phone}\nAddress: ${confirmedBooking.address}\nTour: ${confirmedBooking.tourTitle}\nBatch: ${confirmedBooking.batchDate}\nGuests: ${confirmedBooking.guestsCount}\nBooked Through: ${confirmedBooking.bookedThroughName}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#E04F26] px-4 py-2 text-xs font-bold text-white hover:bg-[#C83E18]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t.booking.slipWhatsapp}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setPopupSuccess(false);
                        setReviewPopupOpen(true);
                      }}
                      className="cursor-pointer rounded-lg border border-amber-300 bg-amber-400/20 px-3.5 py-2 text-xs font-bold text-amber-200 hover:bg-amber-400/30"
                    >
                      {language === "bn" ? "রিভিউ দিন ★" : "Leave Review ★"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedState(null);
                        setGuestName("");
                        setPhone("");
                        setAddress("");
                        setNotes("");
                      }}
                      className="cursor-pointer rounded-lg border border-white/30 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      {t.booking.slipAnother}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mui-card-elevated rounded-2xl p-5 sm:p-6"
              >
                <div className="flex items-center justify-between border-b border-gray-100 pb-3.5">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {t.booking.formTitle}
                    </h3>
                    <p className="text-xs text-slate-500">{t.booking.formSub}</p>
                  </div>
                  <span className="rounded-full bg-[#EAF3EE] px-3 py-1 text-[11px] font-bold text-[#115E3B]">
                    {t.booking.payAfterCall}
                  </span>
                </div>

                {error && (
                  <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-800">
                    {error}
                  </div>
                )}

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-tour"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      {t.booking.selectTour}
                    </label>
                    <select
                      id="booking-tour"
                      value={tourId}
                      onChange={(e) => handleTourChange(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:border-[#115E3B] focus:outline-none"
                    >
                      {tours.map((item) => {
                        const loc = getLocalizedTour(item, language);
                        return (
                          <option key={item.id} value={item.id}>
                            {loc.title} — {formatBdt(item.priceBdt, language)}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      {t.booking.batchDate}
                    </label>
                    <select
                      id="booking-date"
                      value={batchDate}
                      onChange={(e) =>
                        setCustomBatch({ tourId, date: e.target.value })
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#115E3B] focus:outline-none"
                    >
                      {(selectedTour?.upcomingDates ?? []).map((date) => (
                        <option key={date} value={date}>
                          {formatTourDate(date, language)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      {t.booking.guestsCount}
                    </label>
                    <div className="flex items-center justify-between rounded-lg border border-gray-300 bg-white px-2.5 py-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setGuestsCount((c) => Math.max(1, c - 1))
                        }
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded bg-gray-100 text-gray-800 hover:bg-gray-200"
                        aria-label="Decrease guests"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-sm font-bold text-gray-900">
                        {formatDigits(guestsCount, language)}{" "}
                        {guestsCount === 1
                          ? t.booking.guestSingle
                          : t.booking.guestPlural}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setGuestsCount((c) => Math.min(15, c + 1))
                        }
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded bg-gray-100 text-gray-800 hover:bg-gray-200"
                        aria-label="Increase guests"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="guest-name"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      {t.booking.guestName}
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder={t.booking.guestNamePh}
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#115E3B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guest-phone"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      {t.booking.guestPhone}
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.booking.guestPhonePh}
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#115E3B] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="guest-address"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      {t.booking.guestAddress}
                    </label>
                    <input
                      id="guest-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.booking.guestAddressPh}
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#115E3B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pickup-point"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      {t.booking.pickupPoint}
                    </label>
                    <select
                      id="pickup-point"
                      value={pickupPoint}
                      onChange={(e) =>
                        setCustomPickup({ tourId, point: e.target.value })
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-[#115E3B] focus:outline-none"
                    >
                      {(
                        localizedSelectedTour?.pickupPoints ?? [
                          language === "bn"
                            ? "সায়েদাবাদ, ঢাকা"
                            : "Sayedabad, Dhaka",
                        ]
                      ).map((point) => (
                        <option key={point} value={point}>
                          {point}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div ref={refContainerRef} className="relative">
                    <label
                      htmlFor="booked-through"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      {t.booking.bookedThrough}
                    </label>
                    <button
                      id="booked-through"
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={refDropdownOpen}
                      onClick={() => setRefDropdownOpen((open) => !open)}
                      className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-left text-sm font-medium text-gray-900 transition-colors hover:border-gray-400 focus:border-[#115E3B] focus:outline-none"
                    >
                      <span className="truncate">{selectedRefDisplayLabel}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-gray-500 transition-transform ${
                          refDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {refDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -4, scale: 0.98 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className="mui-card-elevated absolute right-0 left-0 z-30 mt-1.5 overflow-hidden rounded-2xl"
                        >
                        {/* Sticky Search Input */}
                        <div className="border-b border-gray-100 bg-gray-50 p-2">
                          <div className="relative flex items-center">
                            <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-gray-400" />
                            <input
                              ref={refSearchInputRef}
                              type="text"
                              value={refSearchQuery}
                              onChange={(e) =>
                                setRefSearchQuery(e.target.value)
                              }
                              placeholder={t.booking.refSearchPh}
                              className="w-full rounded-lg border border-gray-200 bg-white py-1.5 pr-7 pl-8 text-xs text-gray-900 placeholder:text-gray-400 focus:border-[#115E3B] focus:outline-none"
                            />
                            {refSearchQuery && (
                              <button
                                type="button"
                                aria-label="Clear search"
                                onClick={() => setRefSearchQuery("")}
                                className="absolute right-2 cursor-pointer text-gray-400 hover:text-gray-700"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Searchable Options List */}
                        <div
                          role="listbox"
                          className="max-h-60 overflow-y-auto py-1 text-xs"
                        >
                          {filteredTeamOptions.length > 0 ? (
                            <div>
                              <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                                {t.booking.groupTeam}
                              </p>
                              {filteredTeamOptions.map((member) => {
                                const locMember = getLocalizedTeamMember(
                                  member,
                                  language
                                );
                                const isSelected =
                                  chosenTeamMember?.id === member.id;
                                return (
                                  <button
                                    key={member.id}
                                    type="button"
                                    role="option"
                                    aria-selected={isSelected}
                                    onClick={() => {
                                      setBookedThroughKey(member.id);
                                      setRefDropdownOpen(false);
                                      setRefSearchQuery("");
                                    }}
                                    className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left transition-colors ${
                                      isSelected
                                        ? "bg-emerald-50 font-semibold text-[#115E3B]"
                                        : "text-gray-800 hover:bg-gray-50"
                                    }`}
                                  >
                                    <div className="min-w-0">
                                      <p className="truncate font-semibold">
                                        {locMember.name} —{" "}
                                        {getRoleDisplayLabel(member.role)}
                                      </p>
                                      <p className="truncate text-[11px] text-gray-500">
                                        {member.phone} • {locMember.designation}
                                      </p>
                                    </div>
                                    {isSelected && (
                                      <Check className="h-4 w-4 shrink-0 text-[#115E3B]" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          ) : (
                            <p className="px-3 py-3 text-center text-gray-500">
                              {language === "bn"
                                ? `"${refSearchQuery}" নামে তালিকায় কেউ নেই`
                                : `No match found for "${refSearchQuery}"`}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                    </AnimatePresence>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-notes"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      {t.booking.notesLabel}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.booking.notesPh}
                      className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-[#115E3B] focus:outline-none"
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  disabled={submitting}
                  className="mt-5 w-full cursor-pointer rounded-xl bg-[#E04F26] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#C83E18] disabled:opacity-60"
                >
                  {submitting
                    ? t.booking.submittingBtn
                    : `${t.booking.submitBtn} (${formatBdt(
                        totalAmount,
                        language
                      )})`}
                </motion.button>
              </form>
            )}
          </div>

          {/* Right Summary & Direct Contact */}
          <div className="space-y-5 lg:col-span-5">
            {selectedTour && localizedSelectedTour && (
              <div className="mui-card overflow-hidden rounded-2xl bg-[#FAF9F6]">
                <div className="relative h-44 w-full">
                  <Image
                    src={selectedTour.coverImage}
                    alt={localizedSelectedTour.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-5">
                  <span className="inline-block rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-[#115E3B]">
                    {selectedTourCatText}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-gray-900">
                    {localizedSelectedTour.title}
                  </h3>

                  <div className="mt-4 space-y-2.5 border-t border-gray-200 pt-3.5 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">
                        {t.booking.perGuestFee}
                      </span>
                      <span className="font-semibold text-gray-900">
                        {formatBdt(selectedTour.priceBdt, language)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">
                        {t.booking.selectedGuests}
                      </span>
                      <span className="font-semibold text-gray-900">
                        × {formatDigits(guestsCount, language)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">
                        {t.booking.referenceHost}
                      </span>
                      <span className="font-semibold text-[#115E3B]">
                        {chosenTeamMember
                          ? getLocalizedTeamMember(chosenTeamMember, language)
                              .name
                          : t.booking.bookedThroughPh}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-200 pt-3">
                      <span className="font-semibold text-gray-700">
                        {selectedTour.additionalCostBdt
                          ? language === "bn"
                            ? `মূল ইভেন্ট ফি (× ${formatDigits(guestsCount, language)})`
                            : `Base Event Fee (× ${guestsCount})`
                          : t.booking.estimatedTotal}
                      </span>
                      <span
                        className={
                          selectedTour.additionalCostBdt
                            ? "text-base font-bold text-gray-900"
                            : "text-xl font-extrabold text-[#115E3B]"
                        }
                      >
                        {formatBdt(totalAmount, language)}
                      </span>
                    </div>

                    {selectedTour.additionalCostBdt && (
                      <>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-600">
                            {language === "bn"
                              ? `অতিরিক্ত খরচ (+${formatBdt(selectedTour.additionalCostBdt, language)} × ${formatDigits(guestsCount, language)})`
                              : `Extra Cost (+${formatBdt(selectedTour.additionalCostBdt, language)} × ${guestsCount})`}
                          </span>
                          <span className="font-bold text-[#E04F26]">
                            +{formatBdt(extraTotalAmount, language)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between border-t border-dashed border-gray-300 pt-2.5">
                          <span className="font-bold text-gray-900">
                            {language === "bn"
                              ? "এক্সট্রাসহ সর্বমোট"
                              : "Grand Total w/ Extra"}
                          </span>
                          <span className="text-xl font-extrabold text-[#115E3B]">
                            {formatBdt(grandTotalAmount, language)}
                          </span>
                        </div>
                      </>
                    )}

                    {localizedSelectedTour.additionalCostLabel && (
                      <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs">
                        <p className="font-bold text-[#C81E1E]">
                          {localizedSelectedTour.additionalCostLabel}
                        </p>
                        {localizedSelectedTour.additionalCostItems &&
                          localizedSelectedTour.additionalCostItems.length >
                            0 && (
                            <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[11px] font-medium text-gray-700">
                              {localizedSelectedTour.additionalCostItems.map(
                                (item) => (
                                  <li key={item}>{item}</li>
                                )
                              )}
                            </ul>
                          )}
                      </div>
                    )}

                    {localizedSelectedTour.bookingMoneyNote && (
                      <p className="rounded bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-800 border border-gray-200">
                        {localizedSelectedTour.bookingMoneyNote}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Simple Manual Confirmation Steps & Bank Info */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h4 className="text-sm font-bold text-gray-900">
                {t.booking.howTitle}
              </h4>
              <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-gray-600">
                <li className="flex gap-2.5">
                  <span className="font-bold text-[#115E3B]">1.</span>
                  <span>{t.booking.step1}</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-[#115E3B]">2.</span>
                  <span>{t.booking.step2}</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-[#115E3B]">3.</span>
                  <span>{t.booking.step3}</span>
                </li>
              </ol>

              <div className="mt-4 rounded-lg bg-gray-50 p-3 text-xs text-gray-700">
                <p className="font-bold text-gray-900">
                  {language === "bn"
                    ? "ব্যাংক একাউন্ট (BRAC Bank PLC)"
                    : "Bank Account (BRAC Bank PLC)"}
                </p>
                <p className="mt-1">
                  {BANK_ACCOUNT_DETAILS.accountName} •{" "}
                  <span className="font-[family-name:var(--font-mono)] font-bold">
                    {BANK_ACCOUNT_DETAILS.accountNumber}
                  </span>
                </p>
                <p>
                  {BANK_ACCOUNT_DETAILS.branchName} • Routing:{" "}
                  {BANK_ACCOUNT_DETAILS.routingNumber}
                </p>
                <p className="mt-1 text-[11px] font-medium text-[#115E3B]">
                  {language === "bn"
                    ? BANK_ACCOUNT_DETAILS.bkashNoteBn
                    : BANK_ACCOUNT_DETAILS.bkashNoteEn}
                </p>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3 text-xs">
                <span className="font-semibold text-gray-700">
                  {language === "bn"
                    ? `মেইন হটলাইন ও পরামর্শ (${COMPLAINT_DESK.nameBn}):`
                    : `Main Hotline (${COMPLAINT_DESK.nameEn}):`}
                </span>
                <a
                  href="tel:+8801911148928"
                  className="inline-flex items-center gap-1 font-bold text-[#115E3B] hover:underline"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  {COMPLAINT_DESK.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Post-Booking Animated Review Pop-Up Modal */}
      <AnimatePresence>
        {reviewPopupOpen && confirmedBooking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReviewPopupOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="review-popup-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-[#115E3B]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {confirmedBooking.bookingCode}
                  </span>
                  <h3
                    id="review-popup-title"
                    className="mt-2.5 text-lg font-extrabold text-slate-900"
                  >
                    {language === "bn"
                      ? "বুকিং রিকোয়েস্ট সম্পন্ন হয়েছে! আপনার অভিজ্ঞতা জানান"
                      : "Booking Received! Share Your Experience"}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    {confirmedBooking.tourTitle} •{" "}
                    {confirmedBooking.bookedThroughName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setReviewPopupOpen(false)}
                  aria-label="Close review popup"
                  className="cursor-pointer rounded-full border border-gray-200 p-1.5 text-slate-400 hover:bg-gray-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {popupSuccess ? (
                <div className="mt-5 rounded-2xl border border-emerald-200 bg-[#F1F6F3] p-5 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-[#115E3B]" />
                  <p className="mt-2 text-sm font-extrabold text-slate-900">
                    {language === "bn"
                      ? "ধন্যবাদ! আপনার রিভিউটি সফলভাবে প্রকাশিত হয়েছে।"
                      : "Thank you! Your review has been published live."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setReviewPopupOpen(false)}
                    className="mt-4 cursor-pointer rounded-xl bg-[#115E3B] px-5 py-2 text-xs font-bold text-white hover:bg-[#0A4128]"
                  >
                    {language === "bn" ? "ঠিক আছে" : "Done"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitPopupReview} className="mt-5 space-y-4">
                  {popupError && (
                    <div className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-800">
                      {popupError}
                    </div>
                  )}

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      {language === "bn"
                        ? "আমাদের বুকিং ও সেবার মান রেটিং দিন"
                        : "Rate our booking experience"}
                    </label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <motion.button
                          key={star}
                          type="button"
                          whileHover={{ scale: 1.15 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setPopupRating(star)}
                          className="cursor-pointer rounded-lg border border-gray-200 bg-[#FAF9F6] p-2"
                          aria-label={`Rate ${star} out of 5`}
                        >
                          <Star
                            className={`h-5 w-5 ${
                              star <= popupRating
                                ? "fill-amber-400 text-amber-400"
                                : "text-gray-300"
                            }`}
                          />
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {language === "bn"
                        ? "আপনার এলাকা / শহর"
                        : "Your City / Area"}
                    </label>
                    <input
                      type="text"
                      value={popupLocation}
                      onChange={(e) => setPopupLocation(e.target.value)}
                      placeholder={
                        language === "bn" ? "যেমন: উত্তরা, ঢাকা" : "e.g., Uttara, Dhaka"
                      }
                      className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {language === "bn"
                        ? "আপনার মতামত / রিভিউ লিখুন *"
                        : "Write your review *"}
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={popupComment}
                      onChange={(e) => setPopupComment(e.target.value)}
                      placeholder={
                        language === "bn"
                          ? "বুকিং প্রক্রিয়া ও হোস্টদের ব্যবহার কেমন লাগলো তা লিখুন..."
                          : "Share how smooth the booking & organizer assistance felt..."
                      }
                      className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setReviewPopupOpen(false)}
                      className="cursor-pointer rounded-xl border border-gray-300 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-gray-50"
                    >
                      {language === "bn" ? "পরে দেব" : "Later"}
                    </button>
                    <button
                      type="submit"
                      disabled={popupSubmitting}
                      className="cursor-pointer rounded-xl bg-[#E04F26] px-5 py-2 text-xs font-bold text-white hover:bg-[#C83E18] disabled:opacity-60"
                    >
                      {popupSubmitting
                        ? language === "bn"
                          ? "জমা হচ্ছে..."
                          : "Submitting..."
                        : language === "bn"
                        ? "রিভিউ জমা দিন"
                        : "Submit Review"}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
