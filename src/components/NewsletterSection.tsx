"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BellRing, CheckCircle2, Mail, Send, ShieldCheck, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { tourBazzApi } from "@/lib/api/services";

export function NewsletterSection() {
  const { language } = useLanguage();
  const isBn = language === "bn";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setStatusMessage(null);
    setSubmitting(true);

    try {
      const res = await tourBazzApi.subscribeNewsletter({
        email: email.trim(),
        name: name.trim() || undefined,
      });

      setStatusMessage(
        res.alreadySubscribed
          ? isBn
            ? "আপনার ইমেইলটি আগে থেকেই TourBazz BD নিউজলেটারে যুক্ত রয়েছে!"
            : "You are already subscribed to TourBazz BD alerts!"
          : isBn
          ? "সাবস্ক্রিপশন সম্পন্ন! এখন থেকে নতুন ট্যুর ব্যাচ ও অফার সরাসরি ইমেইলে পাবেন।"
          : "Subscribed! Weekly tour departure alerts and group discounts are on their way."
      );
      if (!res.alreadySubscribed) {
        setName("");
        setEmail("");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isBn
          ? "সঠিক ইমেইল দিয়ে আবার চেষ্টা করুন।"
          : "Could not subscribe. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="newsletter"
      className="relative border-t border-gray-200/80 bg-gradient-to-b from-[#FAF9F6]/55 to-[#F1F6F3]/65 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B3E27] via-[#115E3B] to-[#0D4A2F] p-6 text-white shadow-[0_24px_60px_-18px_rgba(17,94,59,0.45)] sm:p-10 lg:p-12"
        >
          {/* Ambient Decorative Glows */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-300/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#E04F26]/20 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            {/* Copy Column */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-amber-200 ring-1 ring-white/15 backdrop-blur-xs">
                <BellRing className="h-3.5 w-3.5 text-amber-300" />
                {isBn
                  ? "সাপ্তাহিক ট্যুর এলার্ট ও নিউজলেটার"
                  : "Weekly Tour Alerts & Newsletter"}
              </span>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {isBn
                  ? "নতুন ডে-লং ও রিলাক্স ব্যাচের আপডেট সবার আগে পান"
                  : "Get Upcoming Batch Dates & Budget Deals First"}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-emerald-100/95">
                {isBn
                  ? "প্রতি সপ্তাহের ৳৯৯৯ ডে-লং ট্যুর, সাজেক-সিলেট রিলাক্স প্যাকেজ, সিজনাল অফার ও নতুন ট্রাভেল ব্লগ গাইড সরাসরি আপনার ইমেইল ইনবক্সে পেতে সাবস্ক্রাইব করুন।"
                  : "Subscribe for Thursday-night departure schedules, ৳999 Day-Long seat openings, seasonal relax packages, and Bangladesh destination guides."}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-emerald-100">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  {isBn ? "আর্লি-বার্ড গ্রুপ ডিসকাউন্ট" : "Early-Bird Batch Alerts"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-300" />
                  {isBn ? "কোনো স্প্যাম নয়" : "Zero Spam Guarantee"}
                </span>
              </div>
            </div>

            {/* Form Card Column */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubscribe}
                className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md sm:p-6"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="newsletter-name"
                      className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-emerald-100"
                    >
                      {isBn ? "আপনার নাম (ঐচ্ছিক)" : "Your Name (Optional)"}
                    </label>
                    <input
                      id="newsletter-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isBn ? "যেমন: রাফি আহমেদ" : "e.g., Rafi Ahmed"}
                      className="w-full rounded-xl border border-white/20 bg-white/95 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-300 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="newsletter-email"
                      className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-emerald-100"
                    >
                      {isBn ? "ইমেইল অ্যাড্রেস *" : "Email Address *"}
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="newsletter-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-white/20 bg-white/95 py-2.5 pl-9 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-300 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] text-emerald-100/90">
                    {isBn
                      ? "সপ্তাহে মাত্র ১–২টি নির্বাচিত ব্যাচ ও ট্রাভেল গাইড ইমেইল।"
                      : "Receive 1–2 curated weekly schedule & travel alerts."}
                  </p>
                  <motion.button
                    type="submit"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    disabled={submitting}
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E04F26] px-6 py-3 text-xs font-extrabold text-white shadow-md transition-colors hover:bg-[#C83E18] disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {submitting
                      ? isBn
                        ? "সাবস্ক্রাইব হচ্ছে..."
                        : "Subscribing..."
                      : isBn
                      ? "সাবস্ক্রাইব করুন"
                      : "Subscribe Now"}
                  </motion.button>
                </div>

                <AnimatePresence>
                  {statusMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200/40 bg-emerald-950/60 px-4 py-3 text-xs font-bold text-amber-200"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                      <span>{statusMessage}</span>
                    </motion.div>
                  )}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 rounded-xl border border-red-300/40 bg-red-950/60 px-4 py-2.5 text-xs font-semibold text-red-100"
                    >
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
