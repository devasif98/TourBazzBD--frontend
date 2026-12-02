"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Compass, MapPin } from "lucide-react";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { TourCatalogSection } from "@/components/TourCatalogSection";
import { formatDigits } from "@/lib/format";
import type { Tour, TourCategory } from "@/types/tourbazz";

export function PackagesPageClient({ initialTours }: { initialTours: Tour[] }) {
  const router = useRouter();
  const { language } = useLanguage();
  const isBn = language === "bn";

  const [activeCategory, setActiveCategory] = useState<"all" | TourCategory>(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar activePath="/" />

      <main className="flex-1">
        {/* Packages Filter Hero */}
        <section className="hero-route-grid relative border-b border-gray-200/80 bg-gradient-to-b from-[#F1F6F3]/65 via-[#FAF9F6]/55 to-white/60 py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
            >
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1 text-xs font-bold text-[#115E3B] shadow-2xs">
                  <Compass className="h-3.5 w-3.5 text-[#E04F26]" />
                  {isBn
                    ? "অ্যাডভান্সড প্যাকেজ ফিল্টার ও ডিরেক্টরি"
                    : "Explore & Filter All Tour Packages"}
                </span>
                <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  {isBn
                    ? "বাজেট, বিভাগ ও ক্যাটাগরি অনুযায়ী ট্যুর খুঁজুন"
                    : "Filter Tours by Budget, Division & Pace"}
                </h1>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                  {isBn
                    ? `সায়েদাবাদ থেকে সাপ্তাহিক ${formatDigits(initialTours.length, language)}টি ডে-লং, রিলাক্স ও অ্যাডভেঞ্চার প্যাকেজ। প্রতি পেজে ৯টি বা ১০টি করে প্যাকেজ দেখুন।`
                    : `Browse all ${initialTours.length} weekly departures from Sayedabad with 9 or 10 packages per page.`}
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white px-4 py-2.5 text-xs font-bold text-[#115E3B] shadow-2xs">
                <MapPin className="h-4 w-4 text-[#E04F26]" />
                {isBn
                  ? "সকল যাত্রা: সায়েদাবাদ বাস টার্মিনাল, ঢাকা"
                  : "Departure: Sayedabad, Dhaka"}
              </div>
            </motion.div>
          </div>
        </section>

        <TourCatalogSection
          tours={initialTours}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onSelectTourForBooking={(tour) =>
            router.push(`/tours/${tour.slug}#manual-booking`)
          }
          enableAdvancedFilters={true}
          enablePagination={true}
          defaultPerPage={9}
        />
      </main>

      <Footer />
    </div>
  );
}
