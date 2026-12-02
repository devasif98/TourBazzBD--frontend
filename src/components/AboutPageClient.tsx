"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Bus,
  CheckCircle2,
  Compass,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Utensils,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { formatDigits, formatNumber } from "@/lib/format";
import type { SiteOverviewStats } from "@/types/tourbazz";

interface AboutPageClientProps {
  stats: SiteOverviewStats;
}

export function AboutPageClient({ stats }: AboutPageClientProps) {
  const { language } = useLanguage();
  const isBn = language === "bn";

  const guarantees = [
    {
      icon: Bus,
      titleBn: "সায়েদাবাদ থেকে নির্ভরযোগ্য যাত্রা",
      titleEn: "Punctual Sayedabad Departures",
      descBn:
        "৪৪ সিটের ফ্রেশ নন-এসি তিশা বা CDM বাসে প্রতি বৃহস্পতিবার রাতে সায়েদাবাদ থেকে নির্ধারিত সময়ে যাত্রা ও নিরাপদে ঢাকায় প্রত্যাবর্তন।",
      descEn:
        "Scheduled Thursday-night departures from Sayedabad in well-maintained 44-seat coaches with timely returns.",
    },
    {
      icon: ShieldCheck,
      titleBn: "১০০% স্বচ্ছ মূল্য ও নো হিডেন চার্জ",
      titleEn: "100% Transparent Pricing Policy",
      descBn:
        "মূল ইভেন্ট ফি (যেমন ৳৯৯৯ / ৳১,৯০০) ও আলাদা অতিরিক্ত খরচ (৳৬০০ / ৳১,০০০) প্যাকেজ পেজে স্পষ্ট উল্লেখ থাকে—ভ্রমণে গিয়ে কোনো বাড়তি চাপ নেই।",
      descEn:
        "Event fee and local boat, guide, or connection shares are clearly displayed upfront on every tour page with zero surprise fees.",
    },
    {
      icon: Users,
      titleBn: "ফ্যামিলি ও ফিমেল-ফ্রেন্ডলি পরিবেশ",
      titleEn: "Family & Female-Friendly Culture",
      descBn:
        "শিক্ষার্থী, পরিবার, কর্পোরেট টিম ও একক নারী ভ্রমণকারীদের জন্য নিরাপদ, সম্মানজনক ও শৃঙ্খলাবদ্ধ ভ্রমণ পরিবেশ নিশ্চিত করা হয়।",
      descEn:
        "A respectful, well-coordinated community culture welcoming families, university friends, and solo female travelers.",
    },
    {
      icon: Compass,
      titleBn: "তাড়াহুড়োহীন রিলাক্স ইটিনেরারি",
      titleEn: "Calm, Unhurried Itineraries",
      descBn:
        "কম সময়ে জোর করে বেশি স্পট না ছুয়ে, প্রতিটি জায়গায় পর্যাপ্ত সময় নিয়ে ছবি তোলা ও প্রকৃতি উপভোগের ওপর গুরুত্ব দেওয়া হয়।",
      descEn:
        "Thoughtfully paced schedules built so you return energized rather than exhausted.",
    },
    {
      icon: Utensils,
      titleBn: "মানসম্মত খাবার ও পরিচ্ছন্ন আবাসন",
      titleEn: "Quality Meals & Clean Cottages",
      descBn:
        "স্বাস্থ্যসম্মত দেশি খাবার ও রিলাক্স ট্যুরে পাহাড়-সমুদ্রের কাছাকাছি পরিচ্ছন্ন ইকো-কটেজ ও হোটেল রুম বেছে নেওয়া হয়।",
      descEn:
        "Hygienic local meals paired with vetted cottages and cozy stays on every multi-day tour.",
    },
    {
      icon: HeartHandshake,
      titleBn: "মানবিক ম্যানুয়াল বুকিং ও সহায়তা",
      titleEn: "Personal Confirmation & Care",
      descBn:
        "অনলাইনে ফর্ম জমা দেওয়ার পর সরাসরি ফোনে কথা বলে আসন, বোর্ডিং পয়েন্ট ও পিকআপ তথ্য বুঝিয়ে বুকিং কনফার্ম করা হয়।",
      descEn:
        "Real phone confirmation within 15–30 minutes before advance confirmation—no confusing automated bots.",
    },
  ];

  const steps = [
    {
      num: "০১",
      numEn: "01",
      titleBn: "প্যাকেজ পছন্দ ও রিকোয়েস্ট",
      titleEn: "Pick Your Package",
      descBn:
        "আপনার বাজেট ও ছুটির দিন অনুযায়ী ডে-লং, রিলাক্স বা অ্যাডভেঞ্চার প্যাকেজ দেখে ম্যানুয়াল বুকিং ফর্ম পূরণ করুন।",
      descEn:
        "Choose a Day-Long, Relax, or Adventure departure and submit your trip details online.",
    },
    {
      num: "০২",
      numEn: "02",
      titleBn: "কনফার্মেশন ও সিট অ্যালোকেশন",
      titleEn: "Seat & Phone Confirmation",
      descBn:
        "আমাদের ডেস্ক থেকে ১৫–৩০ মিনিটের মধ্যে কল করে যাত্রার তারিখ, বাস সিট ও বিস্তারিত বুঝিয়ে বুকিং নিশ্চিত করা হয়।",
      descEn:
        "Our booking desk calls personally within 15–30 minutes to lock seats and explain boarding details.",
    },
    {
      num: "০৩",
      numEn: "03",
      titleBn: "সায়েদাবাদ থেকে সান্ধ্য যাত্রা",
      titleEn: "Departure from Sayedabad",
      descBn:
        "নির্ধারিত বৃহস্পতিবার রাতে সায়েদাবাদ বাস কাউন্টারে রিপোর্টিং করে পুরো গ্রুপের সাথে আরামদায়ক যাত্রা শুরু।",
      descEn:
        "Meet the group on Thursday evening at Sayedabad departure hub for an organized night coach departure.",
    },
    {
      num: "০৪",
      numEn: "04",
      titleBn: "গাইডেড রিলাক্স ভ্রমণ",
      titleEn: "Guided Stress-Free Trip",
      descBn:
        "স্পট ঘুরে দেখা, খাবার, লোকাল ট্রান্সপোর্ট ও নিরাপদে ঢাকায় ফেরা—সবকিছু সমন্বিতভাবে উপভোগ করুন।",
      descEn:
        "Enjoy local transfers, sightseeing, meals, and safe group coordination all the way back to Dhaka.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar activePath="/" />

      <main className="flex-1">
        {/* Header Hero */}
        <section className="hero-route-grid relative border-b border-gray-200/80 bg-gradient-to-b from-[#F1F6F3]/65 via-[#FAF9F6]/55 to-white/60 py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid items-center gap-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1 text-xs font-bold text-[#115E3B] shadow-2xs">
                  <MapPin className="h-3.5 w-3.5 text-[#E04F26]" />
                  {isBn
                    ? "আমাদের গল্প ও পরিচিতি • সায়েদাবাদ, ঢাকা"
                    : "Our Story & Values • Sayedabad, Dhaka"}
                </span>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-tight">
                  {isBn
                    ? "সাশ্রয়ী বাজেটে নিরাপদ, শান্ত ও বিশ্বস্ত গ্রুপ ভ্রমণের নির্ভরযোগ্য সঙ্গী TourBazz BD"
                    : "TourBazz BD: Trusted Budget Day-Long & Relax Group Travels"}
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {isBn
                    ? "বিগত ৭ বছরে ৭০০+ সফল ট্যুর পরিচালনার অভিজ্ঞতা নিয়ে TourBazz BD প্রতি সপ্তাহে ঢাকার সায়েদাবাদ থেকে মাত্র ৳৯৯৯ টাকার ডে-লং ট্যুর, ৩ রাত ২ দিনের রিলাক্স ট্যুর এবং বান্দরবান ফুল অ্যাডভেঞ্চার আয়োজন করে আসছে। আমাদের লক্ষ্য হলো—অতিরিক্ত খরচ বা কোলাহল ছাড়াই বাংলাদেশের প্রতিটি সুন্দর প্রান্ত সাধারণ ভ্রমণকারীদের নাগালের মধ্যে নিয়ে আসা।"
                    : "With 7+ years and 700+ completed group departures from Sayedabad, Dhaka, TourBazz BD brings Bangladesh's coastlines, rivers, tea valleys, and cloud peaks within everyone's reach through transparent ৳999 Day-Long escapes, 3N/2D Relax retreats, and guided Bandarban adventures."}
                </p>

                <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="mui-card rounded-2xl p-3.5 text-center">
                    <p className="text-xl font-extrabold text-[#115E3B]">
                      {formatNumber(stats.totalToursCompleted, language)}+
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                      {isBn ? "সম্পন্ন ট্যুর" : "Tours Hosted"}
                    </p>
                  </div>
                  <div className="mui-card rounded-2xl p-3.5 text-center">
                    <p className="text-xl font-extrabold text-[#115E3B]">
                      {formatNumber(stats.totalHappyGuests, language)}+
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                      {isBn ? "সন্তুষ্ট অতিথি" : "Happy Travelers"}
                    </p>
                  </div>
                  <div className="mui-card rounded-2xl p-3.5 text-center">
                    <p className="text-xl font-extrabold text-[#E04F26]">
                      {formatDigits(stats.averageRating, language)}★
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                      {isBn ? "গেস্ট রেটিং" : "Avg Rating"}
                    </p>
                  </div>
                  <div className="mui-card rounded-2xl p-3.5 text-center">
                    <p className="text-xl font-extrabold text-slate-900">
                      {isBn ? "৭+ বছর" : "7+ Yrs"}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                      {isBn ? "ভ্রমণ অভিজ্ঞতা" : "Experience"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Dual Travel Collage */}
              <div className="lg:col-span-5">
                <div className="mui-card-elevated rounded-3xl bg-white p-3">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                    <Image
                      src="/images/hero-tourbazz.jpg"
                      alt="TourBazz BD Group Experience"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                      <Image
                        src="/images/tour-sajek-valley.jpg"
                        alt="Sajek Cloud Hills"
                        fill
                        sizes="220px"
                        className="object-cover"
                      />
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                      <Image
                        src="/images/tour-cox-relax.jpg"
                        alt="Cox's Bazar Coastline"
                        fill
                        sizes="220px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision Story Band */}
        <section className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35 }}
              className="mui-card rounded-3xl bg-white p-7 sm:p-8"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EAF3EE] text-[#115E3B]">
                <Target className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-slate-900">
                {isBn ? "আমাদের লক্ষ্য (Our Mission)" : "Our Mission"}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {isBn
                  ? "বিশ্ববিদ্যালয়ের শিক্ষার্থী, চাকরিজীবী বন্ধু ও ভ্রমণপিপাসু পরিবার—সবার জন্য একটি বাজেট-বান্ধব অথচ মানসম্মত ও নিরাপদ গ্রুপ ট্যুর প্ল্যাটফর্ম তৈরি করা। মাত্র ১ দিনের ছুটিতে ৳৯৯৯ ডে-লং ট্যুর থেকে শুরু করে ৩ রাতের নির্জন রিলাক্স রিট্রিট পর্যন্ত প্রতিটি ইভেন্টে সর্বোচ্চ স্বচ্ছতা বজায় রাখাই আমাদের মূল অঙ্গীকার।"
                  : "Our mission is to build a dependable, transparent group travel community for students, professionals, and families—turning quick weekend breaks into unforgettable, worry-free journeys at fair group budgets."}
              </p>
              <ul className="mt-4 space-y-2 text-xs font-semibold text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#115E3B]" />
                  {isBn
                    ? "অপ্রয়োজনীয় লাক্সারি নয়, মানসম্মত ও পরিচ্ছন্ন সেবা"
                    : "Clean, reliable logistics without inflated agency markups"}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#115E3B]" />
                  {isBn
                    ? "সময়মতো বাস যাত্রা এবং নির্ধারিত সূচি মেনে চলা"
                    : "Disciplined schedules and comfortable highway travel"}
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: 0.06 }}
              className="mui-card rounded-3xl bg-gradient-to-br from-[#F1F6F3] to-white p-7 sm:p-8"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF0EA] text-[#E04F26]">
                <Sparkles className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-xl font-extrabold text-slate-900">
                {isBn ? "আমাদের দর্শন (Our Vision)" : "Our Vision"}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {isBn
                  ? "আমরা বিশ্বাস করি, ভ্রমণ মানে কেবল গন্তব্যে ছবি তুলেই ফিরে আসা নয়—বরং প্রকৃতির সাথে সময় কাটানো, নতুন মানুষদের সাথে সুস্থ বন্ধুত্ব গড়ে তোলা এবং স্থানীয় পরিবেশের প্রতি দায়িত্বশীল থাকা। প্রতিটি ব্যাচে প্লাস্টিক বর্জন ও নিরাপদ ভ্রমণ সংস্কৃতি চর্চা করাই TourBazz BD-এর আদর্শ।"
                  : "Travel is more than checking spots off a map—it is sharing serene sunrises, respecting hill & river ecosystems, and coming home refreshed with lifelong memories and community warmth."}
              </p>
              <ul className="mt-4 space-y-2 text-xs font-semibold text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E04F26]" />
                  {isBn
                    ? "পরিবেশ-বান্ধব ও প্লাস্টিকমুক্ত ভ্রমণ সচেতনতা"
                    : "Eco-conscious travel leaving rivers & peaks clean"}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E04F26]" />
                  {isBn
                    ? "একক ভ্রমণকারী ও পরিবারের জন্য শতভাগ আস্থার পরিবেশ"
                    : "Warm, inclusive group culture for solo and family guests"}
                </li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* 6 Principles Grid */}
        <section className="relative border-y border-gray-200/80 bg-white/65 py-14 backdrop-blur-[1px]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#115E3B]">
                {isBn ? "আমাদের বৈশিষ্ট্যসমূহ" : "Why TourBazz BD"}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {isBn
                  ? "কেন হাজারো ভ্রমণকারী আমাদের ওপর আস্থা রাখেন?"
                  : "Six Guarantees Behind Every Group Departure"}
              </h2>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {guarantees.map((card, i) => (
                <motion.div
                  key={card.titleEn}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="mui-card rounded-2xl p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF3EE] text-[#115E3B]">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-slate-900">
                    {isBn ? card.titleBn : card.titleEn}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {isBn ? card.descBn : card.descEn}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step Travel Workflow */}
        <section className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#E04F26]">
              {isBn ? "সহজ ভ্রমণ প্রক্রিয়া" : "How It Works"}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {isBn
                ? "বুকিং থেকে ফেরা পর্যন্ত মাত্র ৪টি ধাপ"
                : "From Seat Request to Safe Return in 4 Steps"}
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, idx) => (
              <motion.div
                key={step.numEn}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="mui-card relative rounded-2xl bg-white p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#115E3B] font-extrabold text-white shadow-xs">
                  {isBn ? step.num : step.numEn}
                </span>
                <h3 className="mt-4 text-base font-extrabold text-slate-900">
                  {isBn ? step.titleBn : step.titleEn}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {isBn ? step.descBn : step.descEn}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Corporate / Campus Custom Group Banner */}
          <div className="mt-12 flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#0B3E27] via-[#115E3B] to-[#0D4A2F] p-7 text-white shadow-lg sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-200">
                <Building2 className="h-3.5 w-3.5" />
                {isBn
                  ? "অফিস, ইউনিভার্সিটি ও ফ্যামিলি কাস্টম ট্যুর"
                  : "Corporate, University & Family Custom Tours"}
              </span>
              <h3 className="mt-3 text-xl font-extrabold sm:text-2xl">
                {isBn
                  ? "আপনার প্রতিষ্ঠান বা ব্যাচের জন্য কাস্টম গ্রুপ ট্যুর প্ল্যান করতে চান?"
                  : "Planning a Private Office Retreat or University Reunion?"}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-emerald-100 sm:text-sm">
                {isBn
                  ? "২০ থেকে ১০০+ সদস্যের যেকোনো কর্পোরেট, ক্যাম্পাস বা পারিবারিক গ্রুপের জন্য আপনার পছন্দমতো তারিখ, রিসোর্ট, রিজার্ভ বাস ও মেনু অনুযায়ী সাশ্রয়ী প্যাকেজ সাজিয়ে নেওয়া যায়।"
                  : "We arrange bespoke dates, reserved AC/Non-AC coaches, custom resort stays, and curated meals for 20 to 100+ person corporate or campus trips."}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/packages"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-3 text-xs font-extrabold text-[#115E3B] shadow-sm hover:bg-emerald-50"
              >
                {isBn ? "প্যাকেজ দেখুন" : "Browse Packages"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#E04F26] px-5 py-3 text-xs font-extrabold text-white shadow-sm hover:bg-[#C83E18]"
              >
                {isBn ? "কোটেশন নিন" : "Contact Us"}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
