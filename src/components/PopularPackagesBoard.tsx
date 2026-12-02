"use client";

import Link from "next/link";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { formatBdt, formatDigits, formatTourDate } from "@/lib/format";
import { getLocalizedTour } from "@/lib/i18n/localize";
import type { Tour } from "@/types/tourbazz";

interface PopularPackagesBoardProps {
  tours: Tour[];
  onSelectTourForBooking: (tour: Tour) => void;
}

export function PopularPackagesBoard({
  tours,
  onSelectTourForBooking,
}: PopularPackagesBoardProps) {
  const { language, t } = useLanguage();
  const dayLongTours = tours.filter((tItem) => tItem.category === "day-long");
  const relaxTours = tours.filter((tItem) => tItem.category === "relax");
  const adventureTours = tours.filter(
    (tItem) => tItem.category === "adventure"
  );

  return (
    <div className="mt-6 rounded-xl border border-gray-200 bg-white">
      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-2 border-b border-gray-200 bg-gray-50/70 px-5 py-4 sm:flex-row sm:items-center rounded-t-xl">
        <div>
          <h3 className="text-base font-bold text-gray-900">
            {t.catalog.boardTitle}
          </h3>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-gray-600">
            <MapPin className="h-3.5 w-3.5 text-[#115E3B]" />
            {t.catalog.boardHub}
          </p>
        </div>
        <span className="text-xs font-medium text-gray-500">
          {t.catalog.boardHint}
        </span>
      </div>

      {/* Clean 2-Column Fare Schedule */}
      <div className="grid divide-y divide-gray-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        {/* Left: Day-Long (৳999) */}
        <div className="p-5">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h4 className="text-sm font-bold text-gray-900">
                {t.catalog.boardDayTitle}
              </h4>
              <p className="text-xs text-gray-500">{t.catalog.boardDaySub}</p>
            </div>
            <span className="rounded-md bg-red-50 border border-red-200 px-2.5 py-1 text-xs font-bold text-[#C81E1E]">
              {t.catalog.boardDayBadge}
            </span>
          </div>

          <ul className="mt-2 divide-y divide-gray-100">
            {dayLongTours.map((tour) => {
              const loc = getLocalizedTour(tour, language);
              return (
                <li
                  key={tour.id}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/tours/${tour.slug}`}
                      className="block truncate text-sm font-semibold text-gray-900 hover:text-[#115E3B]"
                    >
                      {loc.title}
                    </Link>
                    <p className="truncate text-xs text-gray-500">
                      {loc.destination} •{" "}
                      {formatDigits(tour.seatsAvailable, language)}{" "}
                      {t.card.seatsLeft}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <div className="text-right">
                      <span className="block font-[family-name:var(--font-mono)] text-sm font-bold text-[#C81E1E]">
                        {formatBdt(tour.priceBdt, language)}
                      </span>
                      {tour.additionalCostBdt ? (
                        <span className="block text-[10px] font-semibold text-[#E04F26]">
                          +{formatBdt(tour.additionalCostBdt, language)}
                          {tour.totalEstimatedBdt
                            ? language === "bn"
                              ? ` = ${formatBdt(tour.totalEstimatedBdt, language)}`
                              : ` = ${formatBdt(tour.totalEstimatedBdt, language)}`
                            : ""}
                        </span>
                      ) : (
                        <span className="block text-[10px] text-gray-500">
                          {language === "bn" ? "+লোকাল খরচ" : "+Local cost"}
                        </span>
                      )}
                    </div>
                    <Link
                      href={`/tours/${tour.slug}`}
                      className="rounded-md border border-gray-300 bg-white px-2 py-1 text-xs font-semibold text-gray-700 transition-colors hover:border-[#115E3B] hover:text-[#115E3B]"
                    >
                      {t.card.details}
                    </Link>
                    <button
                      type="button"
                      onClick={() => onSelectTourForBooking(tour)}
                      className="cursor-pointer rounded-md border border-[#115E3B] bg-[#115E3B] px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#0C472C]"
                    >
                      {t.catalog.boardBookBtn}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Relax Tours (3N / 2D) */}
        <div className="p-5">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h4 className="text-sm font-bold text-gray-900">
                {t.catalog.boardRelaxTitle}
              </h4>
              <p className="text-xs text-gray-500">{t.catalog.boardRelaxSub}</p>
            </div>
            <span className="rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-bold text-[#115E3B]">
              {t.catalog.boardRelaxBadge}
            </span>
          </div>

          <ul className="mt-2 divide-y divide-gray-100">
            {relaxTours.map((tour) => {
              const loc = getLocalizedTour(tour, language);
              return (
                <li
                  key={tour.id}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/tours/${tour.slug}`}
                      className="block truncate text-sm font-semibold text-gray-900 hover:text-[#115E3B]"
                    >
                      {loc.title}
                    </Link>
                    <p className="truncate text-xs text-gray-500">
                      {loc.destination} •{" "}
                      {formatDigits(tour.seatsAvailable, language)}{" "}
                      {t.card.seatsLeft}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <div className="text-right">
                      <span className="block font-[family-name:var(--font-mono)] text-sm font-bold text-[#115E3B]">
                        {formatBdt(tour.priceBdt, language)}
                      </span>
                      {tour.additionalCostBdt ? (
                        <span className="block text-[10px] font-semibold text-[#E04F26]">
                          +{formatBdt(tour.additionalCostBdt, language)}
                          {tour.totalEstimatedBdt
                            ? ` = ${formatBdt(tour.totalEstimatedBdt, language)}`
                            : ""}
                        </span>
                      ) : (
                        <span className="block text-[10px] text-gray-500">
                          {language === "bn" ? "+খাবার/এন্ট্রি" : "+Meals/entry"}
                        </span>
                      )}
                    </div>
                    <Link
                      href={`/tours/${tour.slug}`}
                      className="rounded-md border border-gray-300 bg-white px-2 py-1 text-xs font-semibold text-gray-700 transition-colors hover:border-[#115E3B] hover:text-[#115E3B]"
                    >
                      {t.card.details}
                    </Link>
                    <button
                      type="button"
                      onClick={() => onSelectTourForBooking(tour)}
                      className="cursor-pointer rounded-md border border-[#E04F26] bg-[#E04F26] px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#C83E18]"
                    >
                      {t.catalog.boardBookBtn}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Featured Bandarban Full Adventure Row */}
      {adventureTours.map((tour) => {
        const loc = getLocalizedTour(tour, language);
        return (
          <div
            key={tour.id}
            className="flex flex-col justify-between gap-4 border-t border-gray-200 bg-emerald-50/40 px-5 py-4 sm:flex-row sm:items-center rounded-b-xl"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-600">
                <span className="rounded bg-[#115E3B] px-2 py-0.5 text-[11px] font-bold text-white">
                  {t.catalog.boardAdventureBadge}
                </span>
                <span className="inline-flex items-center gap-1 font-medium">
                  <CalendarDays className="h-3.5 w-3.5 text-[#115E3B]" />
                  {t.catalog.boardDeparturePrefix}{" "}
                  {formatTourDate(tour.nextBatchDate, language)}
                </span>
                <span className="inline-flex items-center gap-1 font-medium">
                  <Users className="h-3.5 w-3.5 text-[#115E3B]" />
                  {t.catalog.boardTeamSize}
                </span>
              </div>
              <Link
                href={`/tours/${tour.slug}`}
                className="mt-1.5 block text-base font-bold text-gray-900 hover:text-[#115E3B]"
              >
                {loc.title}
              </Link>
              <p className="text-xs text-gray-600">{loc.subtitle}</p>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <div className="text-right">
                <p className="text-[11px] text-gray-500">
                  {t.catalog.boardEventFee}
                </p>
                <p className="text-xl font-extrabold text-[#115E3B]">
                  {formatBdt(tour.priceBdt, language)}
                </p>
              </div>
              <Link
                href={`/tours/${tour.slug}`}
                className="rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-xs font-bold text-gray-800 transition-colors hover:border-[#115E3B] hover:text-[#115E3B]"
              >
                {t.card.details}
              </Link>
              <button
                type="button"
                onClick={() => onSelectTourForBooking(tour)}
                className="cursor-pointer rounded-lg bg-[#E04F26] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#C83E18]"
              >
                {t.catalog.boardBookAdvBtn}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
