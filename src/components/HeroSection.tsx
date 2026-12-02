"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bus,
  CheckCircle2,
  MapPin,
  Search,
  Star,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { formatBdt, formatDigits, formatNumber } from "@/lib/format";
import type { SiteOverviewStats, TourCategory } from "@/types/tourbazz";

interface HeroSectionProps {
  stats: SiteOverviewStats;
  activeCategory: "all" | TourCategory;
  searchQuery: string;
  onCategoryChange: (category: "all" | TourCategory) => void;
  onSearchChange: (value: string) => void;
  onExploreTours: () => void;
  onStartManualBooking: () => void;
}

const HERO_SLIDES = [
  {
    id: "slide-sajek",
    slug: "sajek-valley-khagrachari-relax-tour",
    image: "/images/tour-sajek-valley.jpg",
    titleBn: "সাজেক ভ্যালি ✦ খাগড়াছড়ি (৩ রাত ২ দিন)",
    titleEn: "Sajek Valley ✦ Khagrachari (3N / 2D)",
    tagBn: "রিলাক্স ট্যুর",
    tagEn: "Relax Tour",
    metaBn: "প্রতি বৃহস্পতিবার রাত • সায়েদাবাদ",
    metaEn: "Every Thursday Night • Sayedabad",
    priceBdt: 2700,
    totalNoteBn: "মেঘের দেশে ১ রাত রিসোর্ট ও চান্দের গাড়ি",
    totalNoteEn: "Hill resort stay & Chander Gari transfer",
  },
  {
    id: "slide-coxs",
    slug: "coxs-bazar-day-long-budget-tour",
    image: "/images/tour-cox-relax.jpg",
    titleBn: "কক্সবাজার — ডে লং ট্যুর (২ রাত ১ দিন)",
    titleEn: "Cox's Bazar — Day-Long Budget Tour",
    tagBn: "ডে লং বাজেট",
    tagEn: "Day-Long ৳999",
    metaBn: "ইভেন্ট ফি ৳৯৯৯ + এক্সট্রা ৳৬০০ = মোট ৳১,৬০০",
    metaEn: "Event Fee ৳999 + Extra ৳600 = Total ৳1,600",
    priceBdt: 999,
    totalNoteBn: "আপ-ডাউন রিজার্ভ বাস + সকাল ও দুপুরের খাবার",
    totalNoteEn: "Round-trip reserve coach + 2 meals",
  },
  {
    id: "slide-bandarban",
    slug: "bandarban-full-adventure-thanchi-nafakhum",
    image: "/images/tour-bandarban-nafakhum.jpg",
    titleBn: "বান্দরবান ফুল অ্যাডভেঞ্চার (নাফাকুম)",
    titleEn: "Bandarban Full Adventure (Nafakhum)",
    tagBn: "ফুল অ্যাডভেঞ্চার",
    tagEn: "Full Adventure",
    metaBn: "টিম সাইজ: ১০/১২ জন • সায়েদাবাদ টার্মিনাল",
    metaEn: "10–12 Member Squad • Sayedabad Terminal",
    priceBdt: 6500,
    totalNoteBn: "থানচি • সাঙ্গু নদী • রেমাক্রি • নাফাকুম",
    totalNoteEn: "Thanchi • Sangu River • Remakri • Nafakhum",
  },
];

export function HeroSection({
  stats,
  activeCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onExploreTours,
  onStartManualBooking,
}: HeroSectionProps) {
  const { language, t } = useLanguage();
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <section className="hero-route-grid relative overflow-hidden border-b border-gray-200/80 bg-gradient-to-b from-[#F1F6F3]/65 via-[#FAF9F6]/55 to-white/60">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Architectural Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            {/* Live Departure Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#115E3B] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#115E3B]" />
              <MapPin className="h-3.5 w-3.5 text-[#E04F26]" />
              <span>{t.hero.pill}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[46px] lg:leading-[1.15]">
              {t.hero.titleStart}{" "}
              <span className="relative inline-block text-[#115E3B]">
                {t.hero.titleHighlight}
                <svg
                  viewBox="0 0 280 12"
                  fill="none"
                  aria-hidden="true"
                  className="mt-0.5 h-2.5 w-full text-[#E04F26]"
                >
                  <motion.path
                    d="M2 9C75 2 195 2 278 8"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.75, delay: 0.2, ease: "easeOut" }}
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {t.hero.subtitleStart}{" "}
              <strong className="font-semibold text-slate-900">
                {t.hero.subtitleBold1}
              </strong>
              {t.hero.subtitleMid}{" "}
              <strong className="font-semibold text-slate-900">
                {t.hero.subtitleBold2}
              </strong>
              {t.hero.subtitleAnd}{" "}
              <strong className="font-semibold text-slate-900">
                {t.hero.subtitleBold3}
              </strong>
              {t.hero.subtitleEnd}
            </p>

            {/* Material-3 Elevated Filter & Search Studio */}
            <div className="mui-card-elevated mt-7 rounded-2xl p-3.5">
              <div className="flex flex-wrap gap-1.5 border-b border-gray-100 pb-3">
                {[
                  { id: "all" as const, label: t.hero.tabAll },
                  { id: "day-long" as const, label: t.hero.tabDayLong },
                  { id: "relax" as const, label: t.hero.tabRelax },
                  { id: "adventure" as const, label: t.hero.tabAdventure },
                ].map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onCategoryChange(tab.id)}
                      className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                        active
                          ? "text-white"
                          : "bg-gray-100/90 text-slate-700 hover:bg-gray-200/80"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="heroTabPill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-[#115E3B]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={t.hero.searchPlaceholder}
                    className="w-full rounded-xl border border-gray-200 bg-[#FAF9F6] py-3 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#115E3B] focus:bg-white focus:outline-none"
                  />
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onExploreTours}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E04F26] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#C83E18]"
                >
                  <span>{t.hero.exploreBtn}</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            {/* Social Proof Trust Chips */}
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 shadow-2xs">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {formatDigits(stats.averageRating, language)} /{" "}
                {formatDigits(5, language)} ({t.hero.statRating})
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 shadow-2xs">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#115E3B]" />
                {formatNumber(stats.totalToursCompleted, language)}+{" "}
                {t.hero.statTrips}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 shadow-2xs">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#115E3B]" />
                {formatNumber(stats.totalHappyGuests, language)}+{" "}
                {t.hero.statGuests}
              </span>
              <button
                type="button"
                onClick={onStartManualBooking}
                className="inline-flex cursor-pointer items-center gap-1 font-bold text-[#115E3B] underline underline-offset-4 hover:text-[#0A4128]"
              >
                {t.hero.openBookingBtn}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Right Animated Featured Destination Showcase Slider */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="mui-card-elevated overflow-hidden rounded-3xl p-2.5 bg-white">
              <Link
                href={`/tours/${currentSlide.slug}`}
                className="group relative block h-[320px] w-full overflow-hidden rounded-2xl bg-slate-900 sm:h-[380px]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0.25, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentSlide.image}
                      alt={
                        language === "bn"
                          ? currentSlide.titleBn
                          : currentSlide.titleEn
                      }
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Crisp Bottom Caption Gradient Scrim */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent" />

                {/* Top Category Chip & Departure Tag */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#115E3B] px-3 py-1 text-xs font-bold text-white shadow-sm">
                    {language === "bn"
                      ? currentSlide.tagBn
                      : currentSlide.tagEn}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-900 shadow-sm">
                    <Bus className="h-3.5 w-3.5 text-[#E04F26]" />
                    {language === "bn" ? "সায়েদাবাদ থেকে রওনা" : "Sayedabad Hub"}
                  </span>
                </div>

                {/* Bottom Caption & Price */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5 text-white">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-amber-300">
                      {language === "bn"
                        ? currentSlide.metaBn
                        : currentSlide.metaEn}
                    </p>
                    <h2 className="mt-1 truncate text-lg font-extrabold tracking-tight sm:text-xl">
                      {language === "bn"
                        ? currentSlide.titleBn
                        : currentSlide.titleEn}
                    </h2>
                    <p className="mt-0.5 truncate text-xs text-slate-200">
                      {language === "bn"
                        ? currentSlide.totalNoteBn
                        : currentSlide.totalNoteEn}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-2xl bg-white px-3.5 py-2 text-right shadow-md">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      {language === "bn" ? "ইভেন্ট ফি" : "Event Fee"}
                    </span>
                    <span className="text-lg font-extrabold text-[#115E3B]">
                      {formatBdt(currentSlide.priceBdt, language)}
                    </span>
                  </div>
                </div>
              </Link>

              {/* Interactive Slide Switcher Pills */}
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === slideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      className={`group relative cursor-pointer overflow-hidden rounded-xl border px-3 py-2 text-left transition-all ${
                        isActive
                          ? "border-[#115E3B] bg-[#EAF3EE]"
                          : "border-gray-200 bg-[#FAF9F6] hover:border-gray-300 hover:bg-white"
                      }`}
                    >
                      <span className="block truncate text-[11px] font-bold text-slate-900">
                        {language === "bn"
                          ? slide.tagBn
                          : slide.tagEn}
                      </span>
                      <span className="mt-0.5 block font-[family-name:var(--font-mono)] text-xs font-extrabold text-[#115E3B]">
                        {formatBdt(slide.priceBdt, language)}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="heroSlideProgress"
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-[#E04F26]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
