"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarDays, Clock, MapPin, Star, Users } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { formatBdt, formatDigits, formatTourDate } from "@/lib/format";
import { getLocalizedTour } from "@/lib/i18n/localize";
import type { Tour } from "@/types/tourbazz";

interface TourCardProps {
  tour: Tour;
  index?: number;
  onSelectForBooking: (tour: Tour) => void;
}

export function TourCard({
  tour,
  index = 0,
  onSelectForBooking,
}: TourCardProps) {
  const { language, t } = useLanguage();
  const locTour = getLocalizedTour(tour, language);

  const badgeStyle =
    tour.category === "relax"
      ? "bg-[#115E3B] text-white"
      : tour.category === "adventure"
      ? "bg-amber-600 text-white"
      : "bg-[#E04F26] text-white";

  const catText =
    tour.category === "day-long"
      ? t.card.dayLong
      : tour.category === "adventure"
      ? t.card.adventure
      : t.card.relax;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      whileHover={{ y: -5 }}
      className="mui-card group flex flex-col overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-xl"
    >
      {/* Clean Editorial Photo Frame */}
      <Link
        href={`/tours/${tour.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100"
      >
        <Image
          src={tour.coverImage}
          alt={locTour.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-106"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/45 to-transparent" />
        <span
          className={`absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[11px] font-bold shadow-sm ${badgeStyle}`}
        >
          {catText}
        </span>
        <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-slate-900 shadow-xs">
          <Users className="h-3 w-3 text-[#115E3B]" />
          {formatDigits(tour.seatsAvailable, language)} {t.card.seatsLeft}
        </span>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 truncate font-medium">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E04F26]" />
            {locTour.destination}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 font-bold text-slate-800">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {formatDigits(tour.rating.toFixed(2), language)}{" "}
            <span className="font-normal text-slate-400">
              ({formatDigits(tour.reviewCount, language)})
            </span>
          </span>
        </div>

        <Link
          href={`/tours/${tour.slug}`}
          className="mt-2.5 block focus:outline-none"
        >
          <h3 className="text-base font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-[#115E3B]">
            {locTour.title}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
          {locTour.subtitle}
        </p>

        {/* Meta Strip */}
        <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            {locTour.durationLabel}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
            {t.card.next} {formatTourDate(tour.nextBatchDate, language)}
          </span>
        </div>

        {/* Extra Cost Clarity Strip */}
        {locTour.additionalCostLabel && (
          <div className="mt-3 rounded-xl border border-orange-200/80 bg-orange-50/75 px-3 py-2 text-[11px] font-semibold text-[#9A3412]">
            <span className="line-clamp-1">{locTour.additionalCostLabel}</span>
          </div>
        )}

        {/* Footer Price & CTA */}
        <div className="mt-auto flex items-end justify-between gap-2 border-t border-gray-100 pt-4">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-extrabold text-slate-900">
                {formatBdt(tour.priceBdt, language)}
              </span>
              {tour.additionalCostBdt && (
                <span className="text-[11px] font-bold text-[#E04F26]">
                  +{formatBdt(tour.additionalCostBdt, language)}
                </span>
              )}
            </div>
            <span className="block text-[11px] font-semibold text-slate-500">
              {tour.totalEstimatedBdt && tour.additionalCostBdt
                ? language === "bn"
                  ? `এক্সট্রাসহ মোট ${formatBdt(tour.totalEstimatedBdt, language)}`
                  : `Total ${formatBdt(tour.totalEstimatedBdt, language)}`
                : tour.totalEstimatedBdt
                  ? language === "bn"
                    ? `সর্বমোট ${formatBdt(tour.totalEstimatedBdt, language)}`
                    : `All-in ${formatBdt(tour.totalEstimatedBdt, language)}`
                  : tour.additionalCostItems?.length
                    ? language === "bn"
                      ? "ইভেন্ট ফি • এক্সট্রা খরচ আলাদা"
                      : "Event fee • Local extra separate"
                    : t.card.perGuest}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <motion.div whileTap={{ scale: 0.96 }}>
              <Link
                href={`/tours/${tour.slug}`}
                className="inline-block rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-[#115E3B] hover:text-[#115E3B]"
              >
                {t.card.details}
              </Link>
            </motion.div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => onSelectForBooking(tour)}
              className="cursor-pointer rounded-xl bg-[#115E3B] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#0A4128]"
            >
              {t.card.bookNow}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
