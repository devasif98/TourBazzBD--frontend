"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Search,
  Sparkles,
  Star,
  Ticket,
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
    shortBn: "সাজেক ভ্যালি",
    shortEn: "Sajek Valley",
    tagBn: "রিলাক্স ট্যুর",
    tagEn: "Relax Tour",
    metaBn: "প্রতি বৃহস্পতিবার রাত • সায়েদাবাদ",
    metaEn: "Thursday Night • Sayedabad",
    priceBdt: 2700,
    relaxScore: 95,
    totalNoteBn: "মেঘের দেশে ১ রাত রিসোর্ট ও চান্দের গাড়ি",
    totalNoteEn: "Cloud hilltop resort & Chander Gari transfer",
  },
  {
    id: "slide-coxs",
    slug: "coxs-bazar-day-long-budget-tour",
    image: "/images/tour-cox-relax.jpg",
    titleBn: "কক্সবাজার — ডে লং ট্যুর (২ রাত ১ দিন)",
    titleEn: "Cox's Bazar — Day-Long Budget Tour",
    shortBn: "কক্সবাজার",
    shortEn: "Cox's Bazar",
    tagBn: "ডে লং ৳৯৯৯",
    tagEn: "Day-Long ৳999",
    metaBn: "ইভেন্ট ফি ৳৯৯৯ + এক্সট্রা ৳৬০০ = মোট ৳১,৬০০",
    metaEn: "Fee ৳999 + Extra ৳600 = Total ৳1,600",
    priceBdt: 999,
    relaxScore: 92,
    totalNoteBn: "আপ-ডাউন রিজার্ভ বাস + সকাল ও দুপুরের খাবার",
    totalNoteEn: "Round-trip coach + breakfast & lunch",
  },
  {
    id: "slide-sylhet",
    slug: "sylhet-relax-tour-3n2d",
    image: "/images/tour-ratargul.jpg",
    titleBn: "সিলেট রিলাক্স ট্যুর (৩ রাত ২ দিন)",
    titleEn: "Sylhet Relax Tour (3 Nights / 2 Days)",
    shortBn: "সিলেট • রাতারগুল",
    shortEn: "Sylhet • Ratargul",
    tagBn: "চা-বাগান ও জলবন",
    tagEn: "Tea & Swamp",
    metaBn: "প্রতি বৃহস্পতিবার রাত • সায়েদাবাদ",
    metaEn: "Thursday Night • Sayedabad",
    priceBdt: 2500,
    relaxScore: 94,
    totalNoteBn: "রাতারগুল জলারবন, ভোলাগঞ্জ ও চা-বাগান",
    totalNoteEn: "Ratargul swamp, Sada Pathor & tea valleys",
  },
  {
    id: "slide-bandarban",
    slug: "bandarban-full-adventure-thanchi-nafakhum",
    image: "/images/tour-bandarban-nafakhum.jpg",
    titleBn: "বান্দরবান ফুল অ্যাডভেঞ্চার (নাফাকুম)",
    titleEn: "Bandarban Full Adventure (Nafakhum)",
    shortBn: "নাফাকুম • থানচি",
    shortEn: "Nafakhum Trek",
    tagBn: "ফুল অ্যাডভেঞ্চার",
    tagEn: "Full Adventure",
    metaBn: "টিম সাইজ: ১০/১২ জন • সায়েদাবাদ",
    metaEn: "10–12 Squad • Sayedabad",
    priceBdt: 6500,
    relaxScore: 86,
    totalNoteBn: "থানচি • সাঙ্গু নদী • রেমাক্রি • নাফাকুম",
    totalNoteEn: "Thanchi • Sangu River • Remakri • Nafakhum",
  },
];

const QUICK_SPOTS = [
  { labelBn: "কক্সবাজার", labelEn: "Cox's Bazar", query: "কক্সবাজার" },
  { labelBn: "সাজেক", labelEn: "Sajek", query: "সাজেক" },
  { labelBn: "সিলেট সাদাপাথর", labelEn: "Sylhet", query: "সিলেট" },
  { labelBn: "বান্দরবান", labelEn: "Bandarban", query: "বান্দরবান" },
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
  const isBn = language === "bn";
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[slideIndex];
  const nextSlide = HERO_SLIDES[(slideIndex + 1) % HERO_SLIDES.length];
  const thirdSlide = HERO_SLIDES[(slideIndex + 2) % HERO_SLIDES.length];

  function handlePrevSlide(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }

  function handleNextSlide(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }

  return (
    <section className="hero-route-grid relative overflow-hidden border-b border-gray-200/80 bg-gradient-to-b from-[#F1F6F3]/60 via-[#FAF9F6]/50 to-white/60">
      {/* Subtle Ambient Corner Wash */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/[0.07] blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Expressive Headline + Boarding-Pass Filter Studio */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            {/* Status Beacon Row */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#115E3B] shadow-xs backdrop-blur-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#115E3B]" />
                </span>
                <MapPin className="h-3.5 w-3.5 text-[#E04F26]" />
                <span>{t.hero.pill}</span>
              </div>

              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-50/90 px-3 py-1.5 text-[11px] font-extrabold text-amber-900">
                <Sparkles className="h-3 w-3 text-[#E04F26]" />
                {isBn ? "সাপ্তাহিক ব্যাচ চালু আছে" : "Weekly Batches Open"}
              </span>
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

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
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

            {/* Boarding-Pass Ticket Styled Search & Filter Studio */}
            <div className="mui-card-elevated relative mt-7 overflow-hidden rounded-3xl border-l-4 border-l-[#115E3B] bg-white/95 backdrop-blur-sm">
              {/* Ticket Header Strip */}
              <div className="flex items-center justify-between border-b border-dashed border-gray-200 bg-[#F8FAF9] px-4 py-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                <span className="inline-flex items-center gap-1.5 text-[#115E3B]">
                  <Ticket className="h-3.5 w-3.5 text-[#E04F26]" />
                  {isBn
                    ? "ট্যুরবাজ বোর্ডিং পাস • সায়েদাবাদ ➔ বাংলাদেশ"
                    : "TOURBAZZ PASS • SAYEDABAD ➔ BANGLADESH"}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-[#115E3B]">
                  {isBn ? "বৃহস্পতি • রাত ১০:৩০" : "THU • 10:30 PM"}
                </span>
              </div>

              <div className="p-3.5 sm:p-4">
                {/* Category Tabs */}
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

                {/* Search Box + Action CTA */}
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

                {/* One-Click Popular Spot Shortcuts */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="font-bold text-slate-400">
                    {isBn ? "জনপ্রিয় খোঁজ:" : "Trending:"}
                  </span>
                  {QUICK_SPOTS.map((spot) => (
                    <button
                      key={spot.labelEn}
                      type="button"
                      onClick={() => {
                        onCategoryChange("all");
                        onSearchChange(spot.query);
                        onExploreTours();
                      }}
                      className="cursor-pointer rounded-full border border-emerald-100 bg-[#F1F6F3] px-2.5 py-0.5 font-semibold text-[#115E3B] transition-colors hover:border-[#115E3B] hover:bg-[#115E3B] hover:text-white"
                    >
                      {isBn ? spot.labelBn : spot.labelEn}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Social Proof Trust Metrics */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white/95 px-3 py-1.5 shadow-2xs">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {formatDigits(stats.averageRating, language)} /{" "}
                {formatDigits(5, language)} ({t.hero.statRating})
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white/95 px-3 py-1.5 shadow-2xs">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#115E3B]" />
                {formatNumber(stats.totalToursCompleted, language)}+{" "}
                {t.hero.statTrips}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white/95 px-3 py-1.5 shadow-2xs">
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

          {/* Right Column: Layered 3D Postcard Depth Stack Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-xl px-2 pt-2 sm:px-4">
              {/* Background Layered Postcard #3 (Furthest) */}
              <div className="pointer-events-none absolute inset-x-8 top-0 hidden h-full rotate-[4deg] rounded-3xl border border-emerald-200/70 bg-white/80 p-2 shadow-sm sm:block">
                <div className="relative h-full w-full overflow-hidden rounded-2xl opacity-45">
                  <Image
                    src={thirdSlide.image}
                    alt=""
                    fill
                    sizes="360px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Background Layered Postcard #2 (Middle) */}
              <div className="pointer-events-none absolute inset-x-5 top-1 hidden h-full -rotate-[2.5deg] rounded-3xl border border-amber-200/80 bg-white/90 p-2 shadow-md sm:block">
                <div className="relative h-full w-full overflow-hidden rounded-2xl opacity-65">
                  <Image
                    src={nextSlide.image}
                    alt=""
                    fill
                    sizes="420px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Primary Interactive Foreground Postcard */}
              <div className="mui-card-elevated relative z-10 overflow-hidden rounded-3xl bg-white p-2.5 shadow-[0_24px_54px_-16px_rgba(17,94,59,0.28)]">
                <Link
                  href={`/tours/${currentSlide.slug}`}
                  className="group relative block h-[310px] w-full overflow-hidden rounded-2xl bg-slate-900 sm:h-[370px]"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide.id}
                      initial={{ opacity: 0.2, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.15, scale: 0.98 }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={currentSlide.image}
                        alt={isBn ? currentSlide.titleBn : currentSlide.titleEn}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Gradient Overlay Scrim */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-950/92 via-slate-950/50 to-transparent" />

                  {/* Top Stamps & Relax Telemetry Badge */}
                  <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full bg-[#115E3B]/95 px-3 py-1 text-xs font-bold text-white shadow-sm backdrop-blur-xs">
                        {isBn ? currentSlide.tagBn : currentSlide.tagEn}
                      </span>
                      <span className="hidden items-center gap-1 rounded-full bg-amber-300/95 px-2.5 py-1 text-[11px] font-extrabold text-slate-900 shadow-sm sm:inline-flex">
                        <Compass className="h-3 w-3" />
                        {isBn
                          ? `${formatDigits(currentSlide.relaxScore, language)}% রিলাক্স`
                          : `${currentSlide.relaxScore}% Relax`}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-900 shadow-sm">
                      <Bus className="h-3.5 w-3.5 text-[#E04F26]" />
                      {isBn ? "সায়েদাবাদ" : "Sayedabad"}
                    </span>
                  </div>

                  {/* Interactive Postcard Arrows */}
                  <div className="absolute inset-x-3 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between opacity-90 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={handlePrevSlide}
                      aria-label="Previous featured tour"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-md backdrop-blur-xs transition-transform hover:scale-110 hover:bg-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextSlide}
                      aria-label="Next featured tour"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-md backdrop-blur-xs transition-transform hover:scale-110 hover:bg-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Bottom Caption & Corner Price Ribbon */}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white sm:p-5">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-amber-300">
                        {isBn ? currentSlide.metaBn : currentSlide.metaEn}
                      </p>
                      <h2 className="mt-1 truncate text-lg font-extrabold tracking-tight sm:text-xl">
                        {isBn ? currentSlide.titleBn : currentSlide.titleEn}
                      </h2>
                      <p className="mt-0.5 truncate text-xs text-slate-200">
                        {isBn
                          ? currentSlide.totalNoteBn
                          : currentSlide.totalNoteEn}
                      </p>
                    </div>

                    <div className="shrink-0 rounded-2xl border border-white/20 bg-white px-3.5 py-2 text-right shadow-lg">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        {isBn ? "ইভেন্ট ফি" : "Event Fee"}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-lg font-extrabold text-[#115E3B]">
                        {formatBdt(currentSlide.priceBdt, language)}
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Bottom Postcard Deck Selector Strip */}
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === slideIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        className={`group relative flex cursor-pointer items-center gap-2 overflow-hidden rounded-xl border px-2.5 py-2 text-left transition-all ${
                          isActive
                            ? "border-[#115E3B] bg-[#EAF3EE]"
                            : "border-gray-200 bg-[#FAF9F6] hover:border-gray-300 hover:bg-white"
                        }`}
                      >
                        <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={slide.image}
                            alt=""
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="block truncate text-[11px] font-extrabold text-slate-900">
                            {isBn ? slide.shortBn : slide.shortEn}
                          </span>
                          <span className="block font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#115E3B]">
                            {formatBdt(slide.priceBdt, language)}
                          </span>
                        </div>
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
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
