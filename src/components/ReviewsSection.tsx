"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeCheck,
  MessageSquarePlus,
  Quote,
  Star,
  UserCheck,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { tourBazzApi } from "@/lib/api/services";
import { formatDigits, formatTourDate } from "@/lib/format";
import {
  getLocalizedReview,
  getLocalizedTeamMember,
  getLocalizedTour,
} from "@/lib/i18n/localize";
import type { Review, TeamMember, Tour, TourCategory } from "@/types/tourbazz";

interface ReviewsSectionProps {
  reviews: Review[];
  tours: Tour[];
  teamMembers: TeamMember[];
  onReviewAdded: (review: Review) => void;
}

export function ReviewsSection({
  reviews,
  tours,
  teamMembers,
  onReviewAdded,
}: ReviewsSectionProps) {
  const { language, t } = useLanguage();
  const [filterCat, setFilterCat] = useState<"all" | TourCategory>("all");
  const [showForm, setShowForm] = useState(false);

  const [guestName, setGuestName] = useState("");
  const [guestLocation, setGuestLocation] = useState("");
  const [tourId, setTourId] = useState(tours[0]?.id ?? "");
  const [hostedById, setHostedById] = useState(teamMembers[0]?.id ?? "");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const filteredReviews = useMemo(() => {
    if (filterCat === "all") return reviews;
    return reviews.filter((r) => r.tourCategory === filterCat);
  }, [reviews, filterCat]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 4.96;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return Number((sum / reviews.length).toFixed(2));
  }, [reviews]);

  async function handleSubmitReview(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    if (!guestName.trim() || !comment.trim() || !tourId) {
      setFeedback({
        type: "error",
        text: "Please enter your name, select a tour, and write a brief review.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const created = await tourBazzApi.createReview({
        guestName,
        guestLocation: guestLocation || "Dhaka, Bangladesh",
        tourId,
        hostedById: hostedById || undefined,
        rating,
        comment,
      });

      onReviewAdded(created);
      setGuestName("");
      setGuestLocation("");
      setComment("");
      setRating(5);
      setShowForm(false);
      setFeedback({
        type: "success",
        text: t.reviews.successMsg,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Could not publish review. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="reviews"
      className="relative border-t border-gray-200/80 bg-[#FAF9F6]/55 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35 }}
          className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#115E3B]">
              {t.reviews.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {t.reviews.title}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              {t.reviews.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="mui-card flex items-center gap-2 rounded-full px-4 py-2 text-xs">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-extrabold text-slate-900">
                {formatDigits(averageRating, language)} /{" "}
                {formatDigits(5, language)}
              </span>
              <span className="text-slate-500">
                • {t.reviews.basedOn} {formatDigits(reviews.length, language)}{" "}
                {t.reviews.liveReviews}
              </span>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setShowForm((prev) => !prev);
                setFeedback(null);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#115E3B] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#0A4128]"
            >
              {showForm ? (
                <>
                  <X className="h-4 w-4" />
                  {t.reviews.closeBtn}
                </>
              ) : (
                <>
                  <MessageSquarePlus className="h-4 w-4" />
                  {t.reviews.shareBtn}
                </>
              )}
            </motion.button>
          </div>
        </motion.div>

        {feedback && !showForm && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-5 rounded-xl border px-4 py-3 text-sm font-medium ${
              feedback.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-red-200 bg-red-50 text-red-900"
            }`}
          >
            {feedback.text}
          </motion.div>
        )}

        {/* Animated Expandable Write Review Form */}
        <AnimatePresence>
          {showForm && (
            <motion.form
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: 24 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onSubmit={handleSubmitReview}
              className="mui-card-elevated overflow-hidden rounded-2xl p-5 sm:p-6"
            >
              <div className="border-b border-gray-100 pb-3">
                <h3 className="text-base font-bold text-slate-900">
                  {t.reviews.formTitle}
                </h3>
                <p className="text-xs text-slate-500">{t.reviews.formSub}</p>
              </div>

              {feedback && (
                <div
                  className={`mt-4 rounded-xl px-3.5 py-2 text-xs font-semibold ${
                    feedback.type === "error"
                      ? "bg-red-50 text-red-800"
                      : "bg-emerald-50 text-emerald-800"
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.reviews.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g., Farhan Sadik"
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.reviews.locationLabel}
                  </label>
                  <input
                    type="text"
                    value={guestLocation}
                    onChange={(e) => setGuestLocation(e.target.value)}
                    placeholder="e.g., Mirpur, Dhaka"
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.reviews.tourLabel}
                  </label>
                  <select
                    value={tourId}
                    onChange={(e) => setTourId(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  >
                    {tours.map((item) => {
                      const locTour = getLocalizedTour(item, language);
                      return (
                        <option key={item.id} value={item.id}>
                          {locTour.title}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.reviews.hostLabel}
                  </label>
                  <select
                    value={hostedById}
                    onChange={(e) => setHostedById(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  >
                    {teamMembers.map((m) => {
                      const locHost = getLocalizedTeamMember(m, language);
                      return (
                        <option key={m.id} value={m.id}>
                          {locHost.name} (
                          {m.role === "admin"
                            ? t.team.roleAdmin
                            : m.role === "volunteer"
                            ? t.team.roleVolunteer
                            : t.team.roleMod}
                          )
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
                <div className="sm:w-48">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.reviews.ratingLabel}
                  </label>
                  <div className="flex items-center gap-1 rounded-xl border border-gray-300 px-3 py-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <motion.button
                        key={star}
                        type="button"
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setRating(star)}
                        className="cursor-pointer p-0.5"
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star
                          className={`h-4 w-4 ${
                            star <= rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-gray-300"
                          }`}
                        />
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="flex-1">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.reviews.commentLabel}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={t.reviews.commentPlaceholder}
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#115E3B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  disabled={submitting}
                  className="cursor-pointer rounded-xl bg-[#E04F26] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#C83E18] disabled:opacity-60"
                >
                  {submitting ? t.reviews.publishingBtn : t.reviews.publishBtn}
                </motion.button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Animated Filter Tabs */}
        <div className="mt-6 inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-2xs">
          {[
            { id: "all" as const, label: t.reviews.filterAll },
            { id: "day-long" as const, label: t.reviews.filterDayLong },
            { id: "relax" as const, label: t.reviews.filterRelax },
            { id: "adventure" as const, label: t.reviews.filterAdventure },
          ].map((tab) => {
            const active = filterCat === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterCat(tab.id)}
                className={`relative cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  active ? "text-white" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="reviewFilterPill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-xl bg-slate-900"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Material Reviews Grid */}
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredReviews.map((rawReview, idx) => {
            const review = getLocalizedReview(rawReview, language);
            const catBadge =
              review.tourCategory === "day-long"
                ? t.card.dayLong
                : review.tourCategory === "adventure"
                ? t.card.adventure
                : t.card.relax;

            return (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.05, 0.25),
                }}
                whileHover={{ y: -4 }}
                className="mui-card flex flex-col justify-between rounded-2xl p-5 transition-shadow duration-300 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`h-3.5 w-3.5 ${
                            starIdx < Math.round(review.rating)
                              ? "fill-amber-400 text-amber-400"
                              : "text-gray-200"
                          }`}
                        />
                      ))}
                      <span className="ml-1.5 text-xs font-bold text-slate-800">
                        {formatDigits(review.rating.toFixed(1), language)}
                      </span>
                    </div>

                    <span className="rounded-full bg-[#EAF3EE] px-2.5 py-0.5 text-[11px] font-bold text-[#115E3B]">
                      {catBadge}
                    </span>
                  </div>

                  <div className="mt-3 flex items-start gap-2">
                    <Quote className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700/35" />
                    <p className="text-sm leading-relaxed text-slate-700">
                      {review.comment}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-gray-100 pt-3.5">
                  <p className="text-xs font-bold text-[#115E3B]">
                    {review.tourTitle}
                  </p>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div>
                      <p className="flex items-center gap-1 text-xs font-bold text-slate-900">
                        {review.guestName}
                        {review.verified && (
                          <BadgeCheck className="h-3.5 w-3.5 text-[#115E3B]" />
                        )}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {review.guestLocation} •{" "}
                        {formatTourDate(review.travelDate, language)}
                      </p>
                    </div>

                    {review.hostedByName && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                        <UserCheck className="h-3 w-3 text-[#115E3B]" />
                        {t.reviews.hostPrefix}{" "}
                        {review.hostedByName.split(" ")[0]}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
