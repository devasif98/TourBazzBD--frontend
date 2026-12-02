"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { TourCard } from "@/components/TourCard";
import { formatBdt, formatDigits } from "@/lib/format";
import type { Tour, TourCategory } from "@/types/tourbazz";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  FilterX,
  Search,
  SlidersHorizontal,
  Sparkles,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";

interface TourCatalogSectionProps {
  tours: Tour[];
  activeCategory: "all" | TourCategory;
  searchQuery: string;
  onCategoryChange: (category: "all" | TourCategory) => void;
  onSearchChange: (query: string) => void;
  onSelectTourForBooking: (tour: Tour) => void;
  enableAdvancedFilters?: boolean;
  enablePagination?: boolean;
  defaultPerPage?: 9 | 10;
}

type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "relax-desc"
  | "seats-desc";

type DivisionFilter =
  | "all"
  | "chattogram"
  | "sylhet"
  | "khulna"
  | "dhaka"
  | "rajshahi"
  | "rangpur"
  | "barishal"
  | "mymensingh";
type DifficultyFilter = "all" | "Super Easy" | "Easy" | "Moderate";

const DIVISION_KEYWORDS: Record<Exclude<DivisionFilter, "all">, string[]> = {
  chattogram: [
    "chattogram",
    "চট্টগ্রাম",
    "cox",
    "কক্স",
    "sitakunda",
    "সীতাকুণ্ড",
    "rangamati",
    "রাঙ্গামাটি",
    "bandarban",
    "বান্দরবান",
    "sajek",
    "সাজেক",
    "khagrachari",
    "খাগড়াছড়ি",
    "alikadam",
    "আলীকদম",
    "mirinja",
    "মিরিঞ্জা",
    "marayong",
    "মারায়",
    "thanchi",
    "থানচি",
    "st. martin",
    "সেন্টমার্টিন",
  ],
  sylhet: [
    "sylhet",
    "সিলেট",
    "jaflong",
    "জাফলং",
    "bholaganj",
    "ভোলাগঞ্জ",
    "sada pathor",
    "সাদা পাথর",
    "sreemangal",
    "শ্রীমঙ্গল",
    "ratargul",
    "রাতারগুল",
    "tanguar",
    "টাঙ্গুয়ার",
    "sunamganj",
    "সুনামগঞ্জ",
  ],
  khulna: [
    "khulna",
    "খুলনা",
    "sundarban",
    "সুন্দরবন",
    "mongla",
    "মোংলা",
    "bagerhat",
    "বাগেরহাট",
    "karamjal",
    "করমজল",
  ],
  dhaka: [
    "dhaka",
    "ঢাকা",
    "gazipur",
    "গাজীপুর",
    "sonargaon",
    "সোনারগাঁও",
    "narayanganj",
    "নারায়ণগঞ্জ",
    "mawa",
    "মাওয়া",
    "munshiganj",
    "মুন্সিগঞ্জ",
    "tangail",
    "টাঙ্গাইল",
    "nikli",
    "নিকলী",
    "kishoreganj",
    "কিশোরগঞ্জ",
  ],
  rajshahi: [
    "rajshahi",
    "রাজশাহী",
    "bogura",
    "বগুড়া",
    "natore",
    "নাটোর",
    "naogaon",
    "নওগাঁ",
    "paharpur",
    "পাহাড়পুর",
    "pabna",
    "পাবনা",
    "sirajganj",
    "সিরাজগঞ্জ",
  ],
  rangpur: [
    "rangpur",
    "রংপুর",
    "dinajpur",
    "দিনাজপুর",
    "panchagarh",
    "পঞ্চগড়",
    "tetulia",
    "তেঁতুলিয়া",
    "nilphamari",
    "নীলফামারী",
    "lalmonirhat",
    "লালমনিরহাট",
  ],
  barishal: [
    "barishal",
    "বরিশাল",
    "kuakata",
    "কুয়াকাটা",
    "patuakhali",
    "পটুয়াখালী",
    "bhola",
    "ভোলা",
    "swarupkathi",
    "স্বরূপকাঠি",
  ],
  mymensingh: [
    "mymensingh",
    "ময়মনসিংহ",
    "netrokona",
    "নেত্রকোণা",
    "birishiri",
    "বিরিশিরি",
    "sherpur",
    "শেরপুর",
    "jamalpur",
    "জামালপুর",
  ],
};

function matchesDivision(tour: Tour, division: DivisionFilter): boolean {
  if (division === "all") return true;
  const hay = [
    tour.title,
    tour.destination,
    tour.subtitle,
    tour.bn?.title ?? "",
    tour.bn?.destination ?? "",
    tour.bn?.subtitle ?? "",
  ]
    .join(" ")
    .toLowerCase();

  return DIVISION_KEYWORDS[division].some((kw) => hay.includes(kw));
}

export function TourCatalogSection({
  tours,
  activeCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onSelectTourForBooking,
  enableAdvancedFilters = false,
  enablePagination = false,
  defaultPerPage = 9,
}: TourCatalogSectionProps) {
  const budgetBounds = useMemo(() => {
    const highest = Math.max(7000, ...tours.map((item) => item.priceBdt));
    return {
      min: 0,
      max: Math.ceil(highest / 500) * 500,
    };
  }, [tours]);

  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [minBudgetInput, setMinBudgetInput] = useState<number | null>(null);
  const [maxBudgetInput, setMaxBudgetInput] = useState<number | null>(null);
  const [divisionFilter, setDivisionFilter] = useState<DivisionFilter>("all");
  const [difficultyFilter, setDifficultyFilter] =
    useState<DifficultyFilter>("all");
  const [onlyAvailableSeats, setOnlyAvailableSeats] = useState(false);
  const [perPage, setPerPage] = useState<9 | 10>(defaultPerPage);
  const [currentPage, setCurrentPage] = useState(1);

  const activeMaxBudget = Math.min(
    budgetBounds.max,
    Math.max(budgetBounds.min + 500, maxBudgetInput ?? budgetBounds.max),
  );
  const activeMinBudget = Math.max(
    budgetBounds.min,
    Math.min(minBudgetInput ?? budgetBounds.min, activeMaxBudget - 500),
  );
  const minPercent =
    ((activeMinBudget - budgetBounds.min) /
      Math.max(1, budgetBounds.max - budgetBounds.min)) *
    100;
  const maxPercent =
    ((activeMaxBudget - budgetBounds.min) /
      Math.max(1, budgetBounds.max - budgetBounds.min)) *
    100;

  const { language, t } = useLanguage();
  const isBn = language === "bn";

  const counts = useMemo(() => {
    return {
      all: tours.length,
      dayLong: tours.filter((item) => item.category === "day-long").length,
      relax: tours.filter((item) => item.category === "relax").length,
      adventure: tours.filter((item) => item.category === "adventure").length,
    };
  }, [tours]);

  const filteredTours = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = tours.filter((tour) => {
      const matchesCat =
        activeCategory === "all" || tour.category === activeCategory;
      const matchesQuery =
        !q ||
        tour.title.toLowerCase().includes(q) ||
        (tour.banglaTitle?.toLowerCase().includes(q) ?? false) ||
        (tour.bn?.title.toLowerCase().includes(q) ?? false) ||
        (tour.bn?.destination.toLowerCase().includes(q) ?? false) ||
        (tour.bn?.subtitle.toLowerCase().includes(q) ?? false) ||
        tour.destination.toLowerCase().includes(q) ||
        tour.subtitle.toLowerCase().includes(q);
      const matchesB =
        !enableAdvancedFilters ||
        (tour.priceBdt >= activeMinBudget && tour.priceBdt <= activeMaxBudget);
      const matchesR =
        !enableAdvancedFilters || matchesDivision(tour, divisionFilter);
      const matchesD =
        !enableAdvancedFilters ||
        difficultyFilter === "all" ||
        tour.difficulty === difficultyFilter;
      const matchesSeats =
        !enableAdvancedFilters ||
        !onlyAvailableSeats ||
        tour.seatsAvailable > 0;

      return (
        matchesCat &&
        matchesQuery &&
        matchesB &&
        matchesR &&
        matchesD &&
        matchesSeats
      );
    });

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.priceBdt - b.priceBdt);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.priceBdt - a.priceBdt);
        break;
      case "rating-desc":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "relax-desc":
        sorted.sort((a, b) => b.relaxMeter - a.relaxMeter);
        break;
      case "seats-desc":
        sorted.sort((a, b) => b.seatsAvailable - a.seatsAvailable);
        break;
      default:
        sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }

    return sorted;
  }, [
    tours,
    activeCategory,
    searchQuery,
    sortBy,
    enableAdvancedFilters,
    activeMinBudget,
    activeMaxBudget,
    divisionFilter,
    difficultyFilter,
    onlyAvailableSeats,
  ]);

  const totalFiltered = filteredTours.length;
  const totalPages = enablePagination
    ? Math.max(1, Math.ceil(totalFiltered / perPage))
    : 1;
  const safePage = Math.min(currentPage, totalPages);

  const displayedTours = useMemo(() => {
    if (!enablePagination) return filteredTours;
    const start = (safePage - 1) * perPage;
    return filteredTours.slice(start, start + perPage);
  }, [enablePagination, filteredTours, safePage, perPage]);

  const startItemNum = totalFiltered === 0 ? 0 : (safePage - 1) * perPage + 1;
  const endItemNum = enablePagination
    ? Math.min(safePage * perPage, totalFiltered)
    : totalFiltered;

  const hasActiveFilters =
    activeCategory !== "all" ||
    searchQuery.trim().length > 0 ||
    activeMinBudget > budgetBounds.min ||
    activeMaxBudget < budgetBounds.max ||
    divisionFilter !== "all" ||
    difficultyFilter !== "all" ||
    onlyAvailableSeats;

  function resetAllFilters() {
    onCategoryChange("all");
    onSearchChange("");
    setMinBudgetInput(null);
    setMaxBudgetInput(null);
    setDivisionFilter("all");
    setDifficultyFilter("all");
    setOnlyAvailableSeats(false);
    setSortBy("featured");
    setCurrentPage(1);
  }

  function handlePageChange(nextPage: number) {
    setCurrentPage(nextPage);
    if (typeof window !== "undefined") {
      const el = document.getElementById("tours");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section
      id="tours"
      className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.35 }}
        className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#115E3B]">
            {t.catalog.eyebrow}
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {t.catalog.title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            {t.catalog.subtitle}
          </p>
        </div>

        {/* Animated Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-2xs">
          {[
            {
              id: "all" as const,
              label: `${t.catalog.allTours} (${formatDigits(counts.all, language)})`,
            },
            {
              id: "day-long" as const,
              label: `${t.catalog.dayLong} (${formatDigits(counts.dayLong, language)})`,
            },
            {
              id: "relax" as const,
              label: `${t.catalog.relax} (${formatDigits(counts.relax, language)})`,
            },
            {
              id: "adventure" as const,
              label: `${t.catalog.adventure} (${formatDigits(counts.adventure, language)})`,
            },
          ].map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  onCategoryChange(tab.id);
                  setCurrentPage(1);
                }}
                className={`relative cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                  active ? "text-white" : "text-slate-700 hover:text-[#115E3B]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="catalogCatPill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-xl bg-[#115E3B] shadow-xs"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Filter & Sort Studio Bar */}
      <div className="mui-card mt-6 rounded-2xl p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={t.catalog.filterPlaceholder}
              className="w-full rounded-xl border border-gray-200 bg-[#FAF9F6] py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#115E3B] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#115E3B]" />
            <label
              htmlFor="sort-tours"
              className="text-xs font-bold text-slate-600"
            >
              {t.catalog.sortLabel}
            </label>
            <select
              id="sort-tours"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as SortOption);
                setCurrentPage(1);
              }}
              className="rounded-xl border border-gray-200 bg-[#FAF9F6] px-3.5 py-2 text-xs font-bold text-slate-800 focus:border-[#115E3B] focus:bg-white focus:outline-none"
            >
              <option value="featured">{t.catalog.sortFeatured}</option>
              <option value="relax-desc">{t.catalog.sortRelax}</option>
              <option value="rating-desc">{t.catalog.sortRating}</option>
              <option value="price-asc">{t.catalog.sortPrice}</option>
              {enableAdvancedFilters && (
                <>
                  <option value="price-desc">
                    {isBn ? "বাজেট: বেশি থেকে কম" : "Budget: High to Low"}
                  </option>
                  <option value="seats-desc">
                    {isBn ? "বেশি সিট খালি আগে" : "Most Seats Available"}
                  </option>
                </>
              )}
            </select>
          </div>
        </div>

        {/* Advanced Multi-Filter Row (enabled on /packages) */}
        {enableAdvancedFilters && (
          <div className="mt-3.5 grid gap-3 border-t border-gray-100 pt-3.5 sm:grid-cols-2 lg:grid-cols-6">
            {/* Interactive Budget Range Slider Filter */}
            <div
              id="filter-budget-range"
              role="group"
              aria-label={isBn ? "বাজেট রেঞ্জ ফিল্টার" : "Budget Range Filter"}
              className="rounded-xl border border-gray-200 bg-[#FAF9F6] px-3.5 py-2 sm:col-span-2 lg:col-span-2"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                <span className="flex items-center gap-1 text-slate-600">
                  <Wallet className="h-3 w-3 text-[#115E3B]" />
                  {isBn ? "বাজেট রেঞ্জ" : "Budget Range"}
                </span>
                <span className="rounded-full bg-[#EAF3EE] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-extrabold text-[#115E3B]">
                  {formatBdt(activeMinBudget, language)} –{" "}
                  {formatBdt(activeMaxBudget, language)}
                </span>
              </div>

              {/* Dual-Thumb Tactile Slider Track */}
              <div className="relative mt-2.5 flex h-5 items-center">
                <div className="h-1.5 w-full rounded-full bg-gray-200" />
                <div
                  style={{
                    left: `${minPercent}%`,
                    width: `${Math.max(2, maxPercent - minPercent)}%`,
                  }}
                  className="pointer-events-none absolute h-1.5 rounded-full bg-gradient-to-r from-[#115E3B] to-[#E04F26]"
                />
                <input
                  id="filter-budget-min"
                  type="range"
                  min={budgetBounds.min}
                  max={budgetBounds.max}
                  step={100}
                  value={activeMinBudget}
                  aria-label={isBn ? "সর্বনিম্ন বাজেট" : "Minimum budget"}
                  onChange={(e) => {
                    const next = Math.min(
                      Number(e.target.value),
                      activeMaxBudget - 500,
                    );
                    setMinBudgetInput(next);
                    setCurrentPage(1);
                  }}
                  className="pointer-events-none absolute inset-x-0 z-10 h-5 w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:cursor-grab [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[#115E3B] [&::-moz-range-thumb]:shadow-md [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#115E3B] [&::-webkit-slider-thumb]:shadow-md"
                />
                <input
                  id="filter-budget-max"
                  type="range"
                  min={budgetBounds.min}
                  max={budgetBounds.max}
                  step={100}
                  value={activeMaxBudget}
                  aria-label={isBn ? "সর্বোচ্চ বাজেট" : "Maximum budget"}
                  onChange={(e) => {
                    const next = Math.max(
                      Number(e.target.value),
                      activeMinBudget + 500,
                    );
                    setMaxBudgetInput(next);
                    setCurrentPage(1);
                  }}
                  className="pointer-events-none absolute inset-x-0 z-20 h-5 w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:cursor-grab [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[#E04F26] [&::-moz-range-thumb]:shadow-md [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#E04F26] [&::-webkit-slider-thumb]:shadow-md"
                />
              </div>

              <div className="mt-1 flex items-center justify-between text-[10px] font-semibold text-slate-400">
                <span>{formatBdt(budgetBounds.min, language)}</span>
                <span>
                  {isBn
                    ? "স্লাইডার টেনে বাজেট ঠিক করুন"
                    : "Slide to adjust range"}
                </span>
                <span>{formatBdt(budgetBounds.max, language)}</span>
              </div>
            </div>

            {/* Division Filter */}
            <div>
              <label
                htmlFor="filter-division"
                className="mb-1 flex items-center gap-1 text-[11px] font-bold text-slate-500"
              >
                <Compass className="h-3 w-3 text-[#E04F26]" />
                {isBn ? "বিভাগ (Division)" : "Division"}
              </label>
              <select
                id="filter-division"
                value={divisionFilter}
                onChange={(e) => {
                  setDivisionFilter(e.target.value as DivisionFilter);
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-gray-200 bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-slate-800 focus:border-[#115E3B] focus:bg-white focus:outline-none"
              >
                <option value="all">
                  {isBn ? "সব বিভাগ" : "All Divisions"}
                </option>
                <option value="chattogram">
                  {isBn ? "চট্টগ্রাম বিভাগ" : "Chattogram Division"}
                </option>
                <option value="sylhet">
                  {isBn ? "সিলেট বিভাগ" : "Sylhet Division"}
                </option>
                <option value="khulna">
                  {isBn ? "খুলনা বিভাগ" : "Khulna Division"}
                </option>
                <option value="dhaka">
                  {isBn ? "ঢাকা বিভাগ" : "Dhaka Division"}
                </option>
                <option value="rajshahi">
                  {isBn ? "রাজশাহী বিভাগ" : "Rajshahi Division"}
                </option>
                <option value="rangpur">
                  {isBn ? "রংপুর বিভাগ" : "Rangpur Division"}
                </option>
                <option value="barishal">
                  {isBn ? "বরিশাল বিভাগ" : "Barishal Division"}
                </option>
                <option value="mymensingh">
                  {isBn ? "ময়মনসিংহ বিভাগ" : "Mymensingh Division"}
                </option>
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label
                htmlFor="filter-difficulty"
                className="mb-1 flex items-center gap-1 text-[11px] font-bold text-slate-500"
              >
                <Sparkles className="h-3 w-3 text-amber-500" />
                {isBn ? "ভ্রমণের ধরন / পেস" : "Trip Pace / Difficulty"}
              </label>
              <select
                id="filter-difficulty"
                value={difficultyFilter}
                onChange={(e) => {
                  setDifficultyFilter(e.target.value as DifficultyFilter);
                  setCurrentPage(1);
                }}
                className="w-full rounded-xl border border-gray-200 bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-slate-800 focus:border-[#115E3B] focus:bg-white focus:outline-none"
              >
                <option value="all">
                  {isBn ? "সব ধরন" : "All Trip Levels"}
                </option>
                <option value="Super Easy">
                  {isBn ? "খুবই সহজ (রিলাক্স)" : "Super Easy"}
                </option>
                <option value="Easy">{isBn ? "সহজ (ডে ও হিল)" : "Easy"}</option>
                <option value="Moderate">
                  {isBn ? "ফুল অ্যাডভেঞ্চার / ট্রেক" : "Moderate / Adventure"}
                </option>
              </select>
            </div>

            {/* Per Page Selector (9 or 10 packages per page) */}
            {enablePagination && (
              <div>
                <label
                  htmlFor="filter-per-page"
                  className="mb-1 block text-[11px] font-bold text-slate-500"
                >
                  {isBn ? "প্রতি পেজে প্যাকেজ" : "Packages Per Page"}
                </label>
                <select
                  id="filter-per-page"
                  value={perPage}
                  onChange={(e) => {
                    setPerPage(Number(e.target.value) as 9 | 10);
                    setCurrentPage(1);
                  }}
                  className="w-full rounded-xl border border-gray-200 bg-[#FAF9F6] px-3 py-2 text-xs font-bold text-slate-800 focus:border-[#115E3B] focus:bg-white focus:outline-none"
                >
                  <option value={9}>
                    {isBn ? "৯টি প্যাকেজ / পেজ" : "9 Packages / Page"}
                  </option>
                  <option value={10}>
                    {isBn ? "১০টি প্যাকেজ / পেজ" : "10 Packages / Page"}
                  </option>
                </select>
              </div>
            )}

            {/* Quick Seat Toggle + Reset */}
            <div className="flex flex-col justify-end gap-2">
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={onlyAvailableSeats}
                  onChange={(e) => {
                    setOnlyAvailableSeats(e.target.checked);
                    setCurrentPage(1);
                  }}
                  className="h-3.5 w-3.5 accent-[#115E3B]"
                />
                <span>{isBn ? "সিট খালি আছে" : "Available Seats Only"}</span>
              </label>
            </div>
          </div>
        )}

        {/* Active Count & Reset Bar */}
        {(enableAdvancedFilters || enablePagination) && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3 text-xs">
            <p className="font-semibold text-slate-600">
              {isBn
                ? `মোট ${formatDigits(totalFiltered, language)}টি প্যাকেজের মধ্যে ${formatDigits(startItemNum, language)}–${formatDigits(endItemNum, language)} দেখানো হচ্ছে`
                : `Showing ${startItemNum}–${endItemNum} of ${totalFiltered} packages`}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-rose-50 px-3 py-1 font-bold text-[#E04F26] transition-colors hover:bg-rose-100"
              >
                <FilterX className="h-3.5 w-3.5" />
                {isBn ? "ফিল্টার রিসেট" : "Reset All Filters"}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Tours Grid */}
      {displayedTours.length === 0 ? (
        <div className="mui-card mt-8 rounded-2xl border-dashed p-10 text-center">
          <p className="text-base font-bold text-slate-900">
            {t.catalog.emptyTitle}
          </p>
          <p className="mt-1 text-sm text-slate-600">{t.catalog.emptyDesc}</p>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={resetAllFilters}
            className="mt-4 cursor-pointer rounded-xl bg-[#115E3B] px-5 py-2.5 text-xs font-bold text-white"
          >
            {t.catalog.resetBtn}
          </motion.button>
        </div>
      ) : (
        <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayedTours.map((tour, idx) => (
            <TourCard
              key={tour.id}
              tour={tour}
              index={idx}
              onSelectForBooking={onSelectTourForBooking}
            />
          ))}
        </div>
      )}

      {/* Pagination Bar */}
      {enablePagination && totalPages > 1 && (
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white px-5 py-3.5 shadow-2xs sm:flex-row">
          <p className="text-xs font-semibold text-slate-600">
            {isBn
              ? `পৃষ্ঠা ${formatDigits(safePage, language)} / ${formatDigits(totalPages, language)} (${formatDigits(perPage, language)}টি করে প্যাকেজ)`
              : `Page ${safePage} of ${totalPages} (${perPage} per page)`}
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => handlePageChange(safePage - 1)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-gray-200 bg-[#FAF9F6] px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-[#115E3B] hover:text-[#115E3B] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              {isBn ? "পূর্ববর্তী" : "Prev"}
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (pageNum) => {
                const isCurrent = pageNum === safePage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handlePageChange(pageNum)}
                    className={`relative h-8 w-8 cursor-pointer rounded-xl text-xs font-extrabold transition-colors ${
                      isCurrent
                        ? "bg-[#115E3B] text-white shadow-xs"
                        : "border border-gray-200 bg-white text-slate-700 hover:border-[#115E3B] hover:text-[#115E3B]"
                    }`}
                  >
                    {formatDigits(pageNum, language)}
                  </button>
                );
              },
            )}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => handlePageChange(safePage + 1)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-gray-200 bg-[#FAF9F6] px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-[#115E3B] hover:text-[#115E3B] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {isBn ? "পরবর্তী" : "Next"}
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
