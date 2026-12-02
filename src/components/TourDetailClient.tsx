"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  Check,
  Clock,
  MapPin,
  Star,
  Users,
  X,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { ManualBookingSection } from "@/components/ManualBookingSection";
import { Navbar } from "@/components/Navbar";
import { BANK_ACCOUNT_DETAILS, COMPLAINT_DESK } from "@/data/seed";
import { formatBdt, formatDigits, formatTourDate } from "@/lib/format";
import {
  getLocalizedReview,
  getLocalizedTour,
} from "@/lib/i18n/localize";
import type { Review, TeamMember, Tour } from "@/types/tourbazz";

interface TourDetailClientProps {
  tour: Tour;
  allTours: Tour[];
  teamMembers: TeamMember[];
  reviews: Review[];
  initialHostId?: string;
}

export function TourDetailClient({
  tour,
  allTours,
  teamMembers,
  reviews,
  initialHostId,
}: TourDetailClientProps) {
  const { language, t } = useLanguage();
  const [tourReviews, setTourReviews] = useState<Review[]>(reviews);
  const locTour = getLocalizedTour(tour, language);
  const resolvedHostId =
    initialHostId && teamMembers.some((m) => m.id === initialHostId)
      ? initialHostId
      : undefined;

  const catLabel =
    tour.category === "day-long"
      ? t.card.dayLong
      : tour.category === "adventure"
      ? t.card.adventure
      : t.card.relax;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar activePath="/tours" />

      <main className="flex-1">
        {/* Material Editorial Header */}
        <section className="hero-route-grid relative border-b border-gray-200/80 bg-gradient-to-b from-[#F1F6F3]/65 via-[#FAF9F6]/55 to-white/60 py-8 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/#tours"
              className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-600 shadow-2xs transition-colors hover:border-[#115E3B] hover:text-[#115E3B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {language === "bn"
                ? "সকল ট্যুর প্যাকেজে ফিরুন"
                : "Back to all tours"}
            </Link>

            <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="lg:col-span-7"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-[#115E3B] px-3 py-1 font-bold text-white shadow-2xs">
                    {catLabel}
                  </span>
                  <span className="rounded-full border border-gray-200 bg-white px-3 py-1 font-semibold text-slate-700">
                    {locTour.difficultyLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 font-bold text-slate-800">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {formatDigits(tour.rating.toFixed(2), language)} (
                    {formatDigits(tour.reviewCount, language)})
                  </span>
                </div>

                <h1 className="mt-3.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  {locTour.title}
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {locTour.subtitle}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="mui-card rounded-2xl p-3.5">
                    <p className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-[#E04F26]" />
                      {language === "bn" ? "গন্তব্য" : "Destination"}
                    </p>
                    <p className="mt-1 text-xs font-bold text-slate-900">
                      {locTour.destination}
                    </p>
                  </div>
                  <div className="mui-card rounded-2xl p-3.5">
                    <p className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-[#115E3B]" />
                      {language === "bn" ? "সময়কাল" : "Timing"}
                    </p>
                    <p className="mt-1 text-xs font-bold text-slate-900">
                      {locTour.departureTime}
                    </p>
                  </div>
                  <div className="mui-card rounded-2xl p-3.5">
                    <p className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                      <CalendarDays className="h-3.5 w-3.5 text-[#115E3B]" />
                      {language === "bn" ? "পরবর্তী যাত্রা" : "Next Batch"}
                    </p>
                    <p className="mt-1 text-xs font-bold text-slate-900">
                      {formatTourDate(tour.nextBatchDate, language)}
                    </p>
                  </div>
                  <div className="mui-card rounded-2xl border-emerald-200 bg-[#EAF3EE] p-3.5">
                    <p className="flex items-center gap-1 text-[11px] font-semibold text-[#115E3B]">
                      <Users className="h-3.5 w-3.5 text-[#115E3B]" />
                      {language === "bn" ? "ইভেন্ট ফি ও মোট" : "Fee & Total"}
                    </p>
                    <p className="mt-1 text-sm font-extrabold text-[#115E3B]">
                      {formatBdt(tour.priceBdt, language)}
                      {tour.additionalCostBdt ? (
                        <span className="text-xs font-bold text-[#E04F26]">
                          {" "}
                          +{formatBdt(tour.additionalCostBdt, language)}
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-0.5 text-[11px] font-bold text-slate-700">
                      {tour.totalEstimatedBdt
                        ? language === "bn"
                          ? `মোট ${formatBdt(tour.totalEstimatedBdt, language)}`
                          : `Total ${formatBdt(tour.totalEstimatedBdt, language)}`
                        : locTour.additionalCostItems?.length
                          ? language === "bn"
                            ? "+লোকাল/খাবার আলাদা"
                            : "+Local/meals separate"
                          : t.card.perGuest}
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="lg:col-span-5"
              >
                <div className="mui-card-elevated relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-slate-100 p-2">
                  <div className="relative h-full w-full overflow-hidden rounded-2xl">
                    <Image
                      src={tour.coverImage}
                      alt={locTour.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Main Details */}
        <section className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              {/* Complete Cost Breakdown, Extra Cost & Booking Money Box (First) */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35 }}
                className="mui-card-elevated rounded-2xl border-amber-200 bg-amber-50/70 p-6"
              >
                <h2 className="text-lg font-bold text-gray-900">
                  {language === "bn"
                    ? "পূর্ণাঙ্গ খরচ, অতিরিক্ত খরচ ও বুকিং তথ্য"
                    : "Complete Cost Breakdown, Extra Expenses & Booking Terms"}
                </h2>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-lg border border-amber-200/80 bg-white p-3">
                    <p className="text-[11px] font-medium text-gray-500">
                      {language === "bn" ? "মূল ইভেন্ট ফি" : "Base Event Fee"}
                    </p>
                    <p className="mt-1 text-base font-extrabold text-gray-900">
                      {formatBdt(tour.priceBdt, language)}
                    </p>
                  </div>
                  <div className="rounded-lg border border-amber-200/80 bg-white p-3">
                    <p className="text-[11px] font-medium text-gray-500">
                      {language === "bn"
                        ? "অতিরিক্ত / লোকাল খরচ"
                        : "Extra / Add-on Cost"}
                    </p>
                    <p className="mt-1 text-base font-extrabold text-[#E04F26]">
                      {tour.additionalCostBdt
                        ? `+${formatBdt(tour.additionalCostBdt, language)}`
                        : tour.totalEstimatedBdt
                          ? language === "bn"
                            ? "৳০ (হিডেন খরচ নেই)"
                            : "৳0 (No hidden fees)"
                          : language === "bn"
                            ? "লোকাল / খাবার আলাদা"
                            : "Meals / local separate"}
                    </p>
                  </div>
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3">
                    <p className="text-[11px] font-medium text-emerald-800">
                      {language === "bn"
                        ? "সম্ভাব্য সর্বমোট (জনপ্রতি)"
                        : "Estimated Total (Per Guest)"}
                    </p>
                    <p className="mt-1 text-base font-extrabold text-[#115E3B]">
                      {tour.totalEstimatedBdt
                        ? formatBdt(tour.totalEstimatedBdt, language)
                        : language === "bn"
                          ? `${formatBdt(tour.priceBdt, language)} + লোকাল`
                          : `${formatBdt(tour.priceBdt, language)} + local`}
                    </p>
                  </div>
                </div>

                {locTour.additionalCostLabel && (
                  <p className="mt-4 text-sm font-bold text-[#C81E1E]">
                    {locTour.additionalCostLabel}
                  </p>
                )}

                {locTour.additionalCostItems &&
                  locTour.additionalCostItems.length > 0 && (
                    <ul className="mt-3 grid gap-2 text-sm text-gray-800 sm:grid-cols-2">
                      {locTour.additionalCostItems.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#115E3B]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                {locTour.bookingMoneyNote && (
                  <p className="mt-4 rounded-lg border border-amber-300 bg-white px-3.5 py-2.5 text-xs font-bold text-gray-900">
                    {locTour.bookingMoneyNote}
                  </p>
                )}
              </motion.div>

              {/* Highlights */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.3 }}
                className="mui-card rounded-2xl p-6"
              >
                <h2 className="text-lg font-bold text-gray-900">
                  {language === "bn"
                    ? "ট্যুরের বিশেষ আকর্ষণসমূহ"
                    : "Experience Highlights"}
                </h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {locTour.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-gray-700"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#115E3B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Includes & Excludes */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.3 }}
                className="grid gap-5 sm:grid-cols-2"
              >
                <div className="mui-card rounded-2xl p-5">
                  <h3 className="text-base font-bold text-slate-900">
                    {language === "bn" ? "প্যাকেজে যা থাকছে" : "What's Included"}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {locTour.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#115E3B]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mui-card rounded-2xl p-5">
                  <h3 className="text-base font-bold text-slate-900">
                    {language === "bn" ? "যা থাকছে না" : "What's Excluded"}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {locTour.excludes.map((exc) => (
                      <li key={exc} className="flex items-start gap-2">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Itinerary */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.3 }}
                className="mui-card rounded-2xl p-6"
              >
                <h2 className="text-lg font-bold text-slate-900">
                  {language === "bn"
                    ? "ভ্রমণ পরিকল্পনা ও সময়সূচি"
                    : "Tour Flow & Schedule"}
                </h2>
                <div className="mt-5 space-y-4 border-l-2 border-emerald-200 pl-4">
                  {locTour.itinerary.map((step) => (
                    <div key={step.title} className="relative">
                      <span className="absolute -left-[23px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#115E3B] ring-4 ring-white" />
                      <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#E04F26]">
                        {step.time}
                      </span>
                      <h3 className="mt-0.5 text-sm font-bold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Important Terms */}
              {locTour.importantNotes && locTour.importantNotes.length > 0 && (
                <div className="mui-card rounded-2xl p-6">
                  <h3 className="text-base font-bold text-slate-900">
                    {language === "bn"
                      ? "গুরুত্বপূর্ণ নির্দেশনা ও শর্তাবলী"
                      : "Important Tour Terms & Notes"}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {locTour.importantNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#115E3B]" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Reviews */}
              <div className="mui-card rounded-2xl p-6">
                <h2 className="text-lg font-bold text-gray-900">
                  {language === "bn"
                    ? `এই ট্যুরের গেস্ট রিভিউ (${formatDigits(tourReviews.length, "bn")})`
                    : `Guest Reviews (${tourReviews.length})`}
                </h2>
                {tourReviews.length === 0 ? (
                  <p className="mt-2 text-sm text-gray-500">
                    {language === "bn"
                      ? "ভ্রমণ শেষে প্রথম রিভিউটি আপনিই দিন!"
                      : "Be the first traveler to share a review after your trip!"}
                  </p>
                ) : (
                  <div className="mt-4 space-y-3">
                    {tourReviews.map((rawRev) => {
                      const rev = getLocalizedReview(rawRev, language);
                      return (
                        <div
                          key={rev.id}
                          className="rounded-lg border border-gray-100 bg-gray-50 p-4"
                        >
                          <div className="flex items-center justify-between">
                            <p className="flex items-center gap-1.5 text-sm font-bold text-gray-900">
                              {rev.guestName}
                              <BadgeCheck className="h-4 w-4 text-[#115E3B]" />
                            </p>
                            <span className="text-xs font-bold text-amber-600">
                              {formatDigits(rev.rating.toFixed(1), language)} ★
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm text-gray-700">
                            {rev.comment}
                          </p>
                          <p className="mt-1.5 text-xs text-gray-500">
                            {rev.guestLocation} •{" "}
                            {formatTourDate(rev.travelDate, language)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="space-y-5 lg:col-span-4">
              <div className="mui-card rounded-2xl p-5">
                <h3 className="text-sm font-bold text-slate-900">
                  {language === "bn"
                    ? "যাত্রাস্থান ও পিকআপ পয়েন্ট"
                    : "Pickup Points"}
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-slate-700">
                  {locTour.pickupPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2 rounded-xl bg-[#FAF9F6] px-3 py-2.5"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#115E3B]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <motion.a
                  whileTap={{ scale: 0.97 }}
                  href="#manual-booking"
                  className="mt-4 block rounded-xl bg-[#E04F26] py-3 text-center text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#C83E18]"
                >
                  {language === "bn" ? "ম্যানুয়াল বুকিং করুন" : "Book Manually Now"}
                </motion.a>
              </div>

              {/* Bank Account & Main Hotline */}
              <div className="mui-card rounded-2xl bg-[#F1F6F3] p-5 text-xs">
                <h3 className="text-sm font-bold text-gray-900">
                  {language === "bn"
                    ? "ব্যাংক একাউন্ট তথ্য (বুকিং পেমেন্ট)"
                    : "Bank Account Details"}
                </h3>
                <div className="mt-2.5 space-y-1 text-gray-700">
                  <p>
                    <strong>Account:</strong> {BANK_ACCOUNT_DETAILS.accountName}
                  </p>
                  <p>
                    <strong>A/C No:</strong>{" "}
                    <span className="font-[family-name:var(--font-mono)] font-bold">
                      {BANK_ACCOUNT_DETAILS.accountNumber}
                    </span>
                  </p>
                  <p>
                    <strong>Bank:</strong> {BANK_ACCOUNT_DETAILS.bankName} (
                    {BANK_ACCOUNT_DETAILS.branchName})
                  </p>
                  <p>
                    <strong>Routing:</strong> {BANK_ACCOUNT_DETAILS.routingNumber}
                  </p>
                  <p className="pt-1 text-[11px] font-semibold text-[#115E3B]">
                    {language === "bn"
                      ? BANK_ACCOUNT_DETAILS.bkashNoteBn
                      : BANK_ACCOUNT_DETAILS.bkashNoteEn}
                  </p>
                </div>
                <div className="mt-3 border-t border-gray-200 pt-2.5 text-gray-700">
                  <p className="font-semibold">
                    {language === "bn"
                      ? `মেইন হটলাইন ও পরামর্শ: ${COMPLAINT_DESK.phone} (${COMPLAINT_DESK.nameBn})`
                      : `Main Hotline & Support: ${COMPLAINT_DESK.phone} (${COMPLAINT_DESK.nameEn})`}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Pre-selected Manual Booking Section */}
        <div className="relative border-t border-gray-200/80">
          <ManualBookingSection
            tours={allTours}
            teamMembers={teamMembers}
            selectedTourId={tour.id}
            selectedHostId={resolvedHostId}
            onReviewCreated={(rev) => setTourReviews((prev) => [rev, ...prev])}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
