"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  MapPin,
  Sparkles,
  Sun,
  Wallet,
  X,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { formatDigits, formatTourDate } from "@/lib/format";
import type { BlogPost } from "@/types/tourbazz";

export function BlogPageClient({ posts }: { posts: BlogPost[] }) {
  const { language } = useLanguage();
  const isBn = language === "bn";
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(posts.map((p) => p.categoryEn)));
    return uniq.map((en) => {
      const match = posts.find((p) => p.categoryEn === en)!;
      return { en, bn: match.categoryBn };
    });
  }, [posts]);

  const visiblePosts = useMemo(() => {
    if (selectedCat === "all") return posts;
    return posts.filter((p) => p.categoryEn === selectedCat);
  }, [posts, selectedCat]);

  function openPost(post: BlogPost, initialPhoto = 0) {
    setActivePost(post);
    setActiveSlideIndex(initialPhoto);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar activePath="/" />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="hero-route-grid relative border-b border-gray-200/80 bg-gradient-to-b from-[#F1F6F3]/65 via-[#FAF9F6]/55 to-white/60 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1 text-xs font-bold text-[#115E3B] shadow-2xs">
                <Camera className="h-3.5 w-3.5 text-[#E04F26]" />
                {isBn
                  ? "ঘুরে দেখার জায়গা, ভ্রমণ ছবি ও বিস্তারিত গাইড"
                  : "Travel Destinations, Photo Stories & Detailed Guides"}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {isBn
                  ? "বাংলাদেশের সেরা ভ্রমণ গন্তব্যের ছবি ও বিস্তারিত তথ্য"
                  : "Explore Scenic Bangladesh Through Photos & Field Guides"}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                {isBn
                  ? "সাজেক, সিলেট, কক্সবাজার, বান্দরবান, সোনারগাঁও ও গাজীপুরের মনোমুগ্ধকর ছবি, দর্শনীয় স্থান, ভ্রমণের সেরা সময় এবং প্রস্তুতির বিস্তারিত গাইড দেখুন।"
                  : "Browse multi-photo travel stories across Sajek Valley, Sylhet, Cox's Bazar, Bandarban, Sonargaon, and Gazipur with attractions, seasons, and packing tips."}
              </p>

              {/* Category Filter Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCat("all")}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                    selectedCat === "all"
                      ? "bg-[#115E3B] text-white shadow-xs"
                      : "border border-gray-200 bg-white text-slate-700 hover:bg-gray-50"
                  }`}
                >
                  {isBn ? "সকল গন্তব্য" : "All Destinations"}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.en}
                    type="button"
                    onClick={() => setSelectedCat(cat.en)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                      selectedCat === cat.en
                        ? "bg-[#115E3B] text-white shadow-xs"
                        : "border border-gray-200 bg-white text-slate-700 hover:bg-gray-50"
                    }`}
                  >
                    {isBn ? cat.bn : cat.en}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Destination Blog Cards with Multi-Image Galleries */}
        <section className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {visiblePosts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="mui-card group flex flex-col overflow-hidden rounded-3xl transition-shadow hover:shadow-xl"
              >
                {/* Cover Photo + Thumbnail Gallery Strip */}
                <div className="bg-slate-900/5 p-3 pb-0">
                  <div
                    onClick={() => openPost(post, 0)}
                    className="relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl bg-slate-100"
                  >
                    <Image
                      src={post.coverImage}
                      alt={isBn ? post.titleBn : post.titleEn}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-[#115E3B]/95 px-3 py-1 text-[11px] font-bold text-white shadow-xs backdrop-blur-xs">
                        {isBn ? post.categoryBn : post.categoryEn}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow-xs">
                        <Camera className="h-3 w-3 text-[#E04F26]" />
                        {isBn
                          ? `${formatDigits(post.gallery.length, language)}টি ছবি`
                          : `${post.gallery.length} Photos`}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs font-semibold text-white">
                      <span className="inline-flex items-center gap-1 truncate rounded-full bg-black/45 px-2.5 py-1 backdrop-blur-xs">
                        <MapPin className="h-3 w-3 shrink-0 text-amber-300" />
                        {isBn ? post.locationBn : post.locationEn}
                      </span>
                    </div>
                  </div>

                  {/* Mini Clickable Photo Thumbnails Strip */}
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {post.gallery.slice(0, 3).map((img, gIdx) => (
                      <button
                        key={img.src + gIdx}
                        type="button"
                        onClick={() => openPost(post, gIdx)}
                        className="group/thumb relative aspect-[16/10] cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-slate-100"
                        title={isBn ? img.captionBn : img.captionEn}
                      >
                        <Image
                          src={img.src}
                          alt={isBn ? img.captionBn : img.captionEn}
                          fill
                          sizes="180px"
                          className="object-cover transition-transform duration-300 group-hover/thumb:scale-110"
                        />
                        <div className="absolute inset-0 bg-slate-950/15 transition-opacity group-hover/thumb:bg-slate-950/0" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Details Content */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Sun className="h-3.5 w-3.5 text-amber-500" />
                      {isBn ? post.bestSeasonBn : post.bestSeasonEn}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Wallet className="h-3.5 w-3.5 text-[#115E3B]" />
                      {isBn ? post.budgetRangeBn : post.budgetRangeEn}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {isBn ? post.readTimeBn : post.readTimeEn}
                    </span>
                  </div>

                  <h2 className="mt-2.5 text-lg font-extrabold leading-snug text-slate-900">
                    {isBn ? post.titleBn : post.titleEn}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {isBn ? post.excerptBn : post.excerptEn}
                  </p>

                  {/* Top Attractions Chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(isBn ? post.highlightsBn : post.highlightsEn)
                      .slice(0, 3)
                      .map((spot) => (
                        <span
                          key={spot}
                          className="inline-flex items-center gap-1 rounded-full bg-[#F1F6F3] px-2.5 py-1 text-[11px] font-semibold text-[#115E3B]"
                        >
                          <Sparkles className="h-3 w-3 text-[#E04F26]" />
                          {spot}
                        </span>
                      ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 text-xs">
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {formatTourDate(post.publishedAt, language)}
                    </span>
                    <button
                      type="button"
                      onClick={() => openPost(post, 0)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#E04F26] px-4 py-2 font-bold text-white shadow-2xs transition-colors hover:bg-[#C83E18]"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {isBn ? "ছবি ও বিস্তারিত পড়ুন" : "View Photos & Details"}
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </main>

      {/* Interactive Photo Gallery & Full Destination Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#EAF3EE] px-3 py-1 text-xs font-bold text-[#115E3B]">
                      {isBn ? activePost.categoryBn : activePost.categoryEn}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-[#E04F26]" />
                      {isBn ? activePost.locationBn : activePost.locationEn}
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-xl font-extrabold text-slate-900 sm:text-2xl">
                    {isBn ? activePost.titleBn : activePost.titleEn}
                  </h2>
                  <p className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span>
                      {isBn ? activePost.authorBn : activePost.authorEn}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {formatTourDate(activePost.publishedAt, language)}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="cursor-pointer rounded-full border border-gray-200 p-2 text-slate-500 hover:bg-gray-100"
                  aria-label="Close article"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Interactive Multi-Photo Gallery Viewer */}
              {activePost.gallery.length > 0 && (
                <div className="mt-5">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-100">
                    <Image
                      src={
                        activePost.gallery[activeSlideIndex]?.src ||
                        activePost.coverImage
                      }
                      alt={
                        isBn
                          ? activePost.gallery[activeSlideIndex]?.captionBn ||
                            activePost.titleBn
                          : activePost.gallery[activeSlideIndex]?.captionEn ||
                            activePost.titleEn
                      }
                      fill
                      sizes="720px"
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 via-black/35 to-transparent p-4 text-white">
                      <p className="text-xs font-semibold sm:text-sm">
                        {isBn
                          ? activePost.gallery[activeSlideIndex]?.captionBn
                          : activePost.gallery[activeSlideIndex]?.captionEn}
                      </p>
                      <span className="shrink-0 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-xs">
                        {formatDigits(activeSlideIndex + 1, language)} /{" "}
                        {formatDigits(activePost.gallery.length, language)}
                      </span>
                    </div>

                    {activePost.gallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlideIndex(
                              (prev) =>
                                (prev - 1 + activePost.gallery.length) %
                                activePost.gallery.length
                            )
                          }
                          aria-label="Previous photo"
                          className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md hover:bg-white"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlideIndex(
                              (prev) => (prev + 1) % activePost.gallery.length
                            )
                          }
                          aria-label="Next photo"
                          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md hover:bg-white"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Clickable Thumbnails */}
                  <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                    {activePost.gallery.map((g, idx) => (
                      <button
                        key={g.src + idx}
                        type="button"
                        onClick={() => setActiveSlideIndex(idx)}
                        className={`relative aspect-[16/9] cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
                          activeSlideIndex === idx
                            ? "border-[#115E3B] ring-2 ring-[#115E3B]/20"
                            : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={g.src}
                          alt={isBn ? g.captionBn : g.captionEn}
                          fill
                          sizes="220px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Destination Quick Info */}
              <div className="mt-5 grid gap-3 rounded-2xl border border-emerald-100 bg-[#F1F6F3] p-4 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 text-xs">
                  <Sun className="h-4 w-4 shrink-0 text-amber-600" />
                  <div>
                    <p className="font-bold text-slate-500">
                      {isBn ? "ভ্রমণের সেরা সময়" : "Best Season"}
                    </p>
                    <p className="font-extrabold text-slate-900">
                      {isBn ? activePost.bestSeasonBn : activePost.bestSeasonEn}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 text-xs">
                  <Wallet className="h-4 w-4 shrink-0 text-[#115E3B]" />
                  <div>
                    <p className="font-bold text-slate-500">
                      {isBn ? "সম্ভাব্য বাজেট" : "Typical Budget"}
                    </p>
                    <p className="font-extrabold text-[#115E3B]">
                      {isBn
                        ? activePost.budgetRangeBn
                        : activePost.budgetRangeEn}
                    </p>
                  </div>
                </div>
              </div>

              {/* Detailed Paragraphs */}
              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-700">
                {(isBn ? activePost.contentBn : activePost.contentEn).map(
                  (para, idx) => (
                    <p key={idx}>{para}</p>
                  )
                )}
              </div>

              {/* Attractions & Travel Tips */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 bg-[#FAF9F6] p-4">
                  <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#115E3B]">
                    <Compass className="h-3.5 w-3.5" />
                    {isBn ? "দর্শনীয় স্থানসমূহ" : "Key Attractions"}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                    {(isBn
                      ? activePost.highlightsBn
                      : activePost.highlightsEn
                    ).map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#115E3B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-[#FAF9F6] p-4">
                  <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E04F26]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {isBn ? "ভ্রমণ টিপস ও প্রস্তুতি" : "Travel Checklist & Tips"}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                    {(isBn ? activePost.tipsBn : activePost.tipsEn).map(
                      (tip) => (
                        <li key={tip} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E04F26]" />
                          <span>{tip}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="cursor-pointer rounded-xl border border-gray-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-gray-50"
                >
                  {isBn ? "বন্ধ করুন" : "Close"}
                </button>
                <Link
                  href={
                    activePost.relatedTourSlug
                      ? `/tours/${activePost.relatedTourSlug}`
                      : "/packages"
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#115E3B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0A4128]"
                >
                  {isBn ? "এই ট্যুর প্যাকেজ দেখুন" : "View Matching Package"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
