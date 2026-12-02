"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  Bus,
  CheckCircle2,
  Clock,
  ExternalLink,
  HelpCircle,
  Mail,
  MapPin,
  MessageSquare,
  Navigation,
  PhoneCall,
  Send,
  ShieldCheck,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { COMPLAINT_DESK } from "@/data/seed";
import { tourBazzApi } from "@/lib/api/services";

export function ContactPageClient() {
  const { language } = useLanguage();
  const isBn = language === "bn";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSentMessage(null);
    setSubmitting(true);

    try {
      await tourBazzApi.submitContact({
        name,
        phone,
        email,
        subject,
        message,
      });
      setSentMessage(
        isBn
          ? "আপনার বার্তা পৌঁছেছে! আমাদের অফিশিয়াল মেইন হটলাইন ডেস্ক (01911-148928) থেকে শীঘ্রই যোগাযোগ করা হবে।"
          : "Message received! Our official support desk (01911-148928) will get back to you soon."
      );
      setName("");
      setPhone("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send message.");
    } finally {
      setSubmitting(false);
    }
  }

  const supportDesks = [
    {
      icon: Bus,
      titleBn: "বুকিং ও সিট নিশ্চিতকরণ",
      titleEn: "Booking & Seat Inquiries",
      descBn:
        "নতুন ব্যাচের সিট খালি আছে কি না, বাসের সিট প্ল্যান বা পিকআপ পয়েন্ট জানতে সরাসরি কল বা মেসেজ করুন।",
      descEn:
        "Ask about live seat availability, bus layouts, and Thursday night departure times.",
    },
    {
      icon: Building2,
      titleBn: "কর্পোরেট ও ইউনিভার্সিটি গ্রুপ",
      titleEn: "Corporate & Campus Requests",
      descBn:
        "অফিস, ডিপার্টমেন্ট বা ফ্যামিলি গ্রুপ ট্যুরের জন্য কাস্টম তারিখ ও সাশ্রয়ী প্যাকেজ কোটেশন নিন।",
      descEn:
        "Get tailored quotes for university batches, corporate retreats, and private group buses.",
    },
    {
      icon: ShieldCheck,
      titleBn: "অভিযোগ ও পরামর্শ ডেস্ক",
      titleEn: "Feedback & Care Desk",
      descBn:
        "ট্যুর চলাকালীন বা পরবর্তী যেকোনো সার্ভিস, খাবার বা ব্যবস্থাপনা সংক্রান্ত পরামর্শ আমাদের জানান।",
      descEn:
        "Share any trip feedback, service suggestions, or special assistance requirements.",
    },
  ];

  const faqs = [
    {
      qBn: "মেসেজ বা বুকিং রিকোয়েস্ট করার কতক্ষণের মধ্যে উত্তর পাওয়া যায়?",
      qEn: "How quickly do you respond to messages or booking requests?",
      aBn: "সকাল ১০টা থেকে রাত ১১টার মধ্যে পাঠানো যেকোনো ইনকোয়ারিতে সাধারণত ১৫–৩০ মিনিটের মধ্যেই আমাদের সাপোর্ট ডেস্ক থেকে উত্তর দেওয়া হয়।",
      aEn: "Requests submitted between 10 AM and 11 PM are usually answered personally within 15–30 minutes.",
    },
    {
      qBn: "সায়েদাবাদ ছাড়া অন্য কোনো পয়েন্ট থেকে কি বাসে ওঠা যায়?",
      qEn: "Are highway boarding points available besides Sayedabad?",
      aBn: "হ্যাঁ, রুট ভেদে যাত্রাবাড়ী ফ্লাইওভার, চিটাগং রোড, কাঁচপুর বা আব্দুল্লাহপুর/সায়েন্সল্যাব সংযোগ পয়েন্টের বিষয়ে কল করে নিশ্চিত হতে পারেন।",
      aEn: "Yes! Depending on the tour highway, additional pickup stops along Chittagong Road, Kanchpur, or Jatrabari can be coordinated by phone.",
    },
    {
      qBn: "আমরা কি নিজেরা নির্দিষ্ট তারিখে আলাদা প্রাইভেট গ্রুপ ট্যুর নিতে পারব?",
      qEn: "Can our group book a private tour on custom dates?",
      aBn: "অবশ্যই। ন্যূনতম ২০–৪৪ জনের গ্রুপ হলে আপনাদের পছন্দমতো তারিখ ও গন্তব্য অনুযায়ী কাস্টম ডে-লং বা রিলাক্স ট্রিপ সাজিয়ে দেওয়া হয়।",
      aEn: "Absolutely—for groups of 20–44+ guests, we arrange private departures on your chosen weekday or weekend date.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar activePath="/" />

      <main className="flex-1">
        {/* Hero */}
        <section className="hero-route-grid relative border-b border-gray-200/80 bg-gradient-to-b from-[#F1F6F3]/65 via-[#FAF9F6]/55 to-white/60 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="max-w-3xl"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1 text-xs font-bold text-[#115E3B]">
                <PhoneCall className="h-3.5 w-3.5 text-[#E04F26]" />
                {isBn ? "অফিশিয়াল যোগাযোগ ও সহায়তা ডেস্ক" : "Official Contact & Support Hub"}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {isBn
                  ? "TourBazz BD-এর সাথে যোগাযোগ করুন"
                  : "Contact TourBazz BD"}
              </h1>
              <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
                {isBn
                  ? "ট্যুর সংক্রান্ত যেকোনো তথ্য, কাস্টম কর্পোরেট বা ক্যাম্পাস গ্রুপ বুকিং, পিকআপ নির্দেশনা কিংবা অভিযোগ-পরামর্শের জন্য আমাদের মেইন হটলাইনে কল করুন অথবা নিচের ফর্মে মেসেজ পাঠান।"
                  : "Reach our Main Support Hotline or send a direct inquiry below for trip details, custom corporate/university group quotes, boarding directions, or feedback."}
              </p>
            </motion.div>

            {/* Support Highlights Strip */}
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {supportDesks.map((item) => (
                <div
                  key={item.titleEn}
                  className="mui-card rounded-2xl bg-white p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3EE] text-[#115E3B]">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-3 text-sm font-extrabold text-slate-900">
                    {isBn ? item.titleBn : item.titleEn}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {isBn ? item.descBn : item.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Info + Inquiry Form */}
        <section className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Info Cards */}
            <div className="space-y-5 lg:col-span-5">
              {/* Highlighted Main Hotline */}
              <div className="mui-card-elevated rounded-3xl border-emerald-200 bg-gradient-to-br from-[#0B3E27] via-[#115E3B] to-[#0D4A2F] p-6 text-white sm:p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  {isBn
                    ? "অফিশিয়াল মেইন হটলাইন ও সহায়তা ডেস্ক"
                    : "Official Main Support Hotline"}
                </p>
                <h2 className="mt-1.5 text-xl font-extrabold">
                  {isBn ? COMPLAINT_DESK.nameBn : COMPLAINT_DESK.nameEn}
                </h2>
                <p className="mt-1 text-xs text-emerald-100/90">
                  {isBn
                    ? "বুকিং তথ্য, অভিযোগ ও যেকোনো জরুরি সহায়তা"
                    : "Booking inquiries, complaints & urgent travel desk"}
                </p>

                <a
                  href="tel:+8801911148928"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 font-[family-name:var(--font-mono)] text-base font-extrabold text-[#115E3B] shadow-sm transition-colors hover:bg-emerald-50"
                >
                  <PhoneCall className="h-4 w-4 text-[#E04F26]" />
                  {COMPLAINT_DESK.phone}
                </a>

                <div className="mt-5 space-y-2.5 border-t border-white/15 pt-4 text-xs text-emerald-100">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <span>
                      {isBn
                        ? "যাত্রা ও রিপোর্টিং হাব: সায়েদাবাদ বাস টার্মিনাল (জনপদ মোড় সংলগ্ন), ঢাকা-১২০৪"
                        : "Departure Hub: Sayedabad Bus Terminal (near Jonopod More), Dhaka-1204"}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-amber-300" />
                    <span>
                      {isBn
                        ? "সাপোর্ট সময়: প্রতিদিন সকাল ১০:০০টা – রাত ১১:০০টা"
                        : "Support Hours: Daily 10:00 AM – 11:00 PM"}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="h-4 w-4 shrink-0 text-amber-300" />
                    <span>support@tourbazzbd.com</span>
                  </p>
                </div>
              </div>

              {/* Boarding & Hub Quick Guide Card */}
              <div className="mui-card rounded-3xl bg-white p-6">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <Navigation className="h-4 w-4 text-[#E04F26]" />
                  {isBn
                    ? "সায়েদাবাদ বোর্ডিং ও রিপোর্টিং নির্দেশিকা"
                    : "Sayedabad Boarding & Reporting Guide"}
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#115E3B]" />
                    <span>
                      {isBn
                        ? "সাপ্তাহিক প্রায় সব ডে-লং ও রিলাক্স ট্যুরের বাস বৃহস্পতিবার রাত ১০:০০–১০:৩০টার মধ্যে সায়েদাবাদ থেকে ছেড়ে যায়।"
                        : "Weekly Day-Long & Relax coaches depart Sayedabad between 10:00 PM and 10:30 PM every Thursday."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#115E3B]" />
                    <span>
                      {isBn
                        ? "যাত্রার কমপক্ষে ৩০ মিনিট আগে নির্ধারিত বাস কাউন্টারে রিপোর্ট করার অনুরোধ করা হয়।"
                        : "Travelers are kindly requested to arrive at least 30 minutes prior to departure."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#115E3B]" />
                    <span>
                      {isBn
                        ? "ট্যুর প্যাকেজ সিলেক্ট করে অনলাইনে বুকিং ফর্ম পূরণ করলে আসন নম্বর ও বাসের লোকেশন জানিয়ে দেওয়া হয়।"
                        : "Bus counter pin and seat details are shared directly after your manual booking confirmation."}
                    </span>
                  </li>
                </ul>
                <Link
                  href="/packages"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#115E3B] hover:underline"
                >
                  {isBn ? "সব ট্যুর প্যাকেজ দেখুন →" : "Browse Tour Packages →"}
                </Link>
              </div>
            </div>

            {/* Right Contact Message Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="mui-card-elevated rounded-3xl p-6 sm:p-8"
              >
                <div className="flex items-center gap-2 border-b border-gray-100 pb-4">
                  <MessageSquare className="h-5 w-5 text-[#115E3B]" />
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-900">
                      {isBn ? "সরাসরি মেসেজ পাঠান" : "Send Us a Message"}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {isBn
                        ? "কাস্টম গ্রুপ ট্যুর, শিডিউল বা যেকোনো প্রশ্নে আমাদের লিখুন।"
                        : "Ask about packages, group quotes, or trip schedules."}
                    </p>
                  </div>
                </div>

                {sentMessage && (
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-bold text-emerald-900">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#115E3B]" />
                    <span>{sentMessage}</span>
                  </div>
                )}

                {error && (
                  <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-800">
                    {error}
                  </div>
                )}

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      {isBn ? "আপনার নাম *" : "Your Name *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isBn ? "আপনার পূর্ণ নাম" : "Full name"}
                      className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#115E3B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      {isBn ? "মোবাইল নম্বর *" : "Phone Number *"}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#115E3B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      {isBn ? "ইমেইল (ঐচ্ছিক)" : "Email (Optional)"}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#115E3B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      {isBn ? "বিষয় *" : "Subject *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={
                        isBn
                          ? "যেমন: অফিস গ্রুপ ট্যুর / সাজেক বুকিং"
                          : "e.g., Corporate Group Quote"
                      }
                      className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#115E3B] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      {isBn ? "বিস্তারিত বার্তা *" : "Message *"}
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        isBn
                          ? "আপনার ভ্রমণের তারিখ, সদস্য সংখ্যা ও প্রশ্ন লিখুন..."
                          : "Tell us your preferred date, group size, or question..."
                      }
                      className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#115E3B] focus:outline-none"
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  disabled={submitting}
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#E04F26] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#C83E18] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting
                    ? isBn
                      ? "পাঠানো হচ্ছে..."
                      : "Sending..."
                    : isBn
                    ? "বার্তা পাঠান"
                    : "Send Inquiry"}
                </motion.button>
              </form>
            </div>
          </div>
        </section>

        {/* Interactive Location Map & FAQ Section */}
        <section className="relative border-t border-gray-200/80 bg-white/65 py-12 backdrop-blur-[1px] sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Interactive Sayedabad Departure Map */}
              <div className="lg:col-span-7">
                <div className="mui-card overflow-hidden rounded-3xl">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-[#F1F6F3] px-5 py-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#115E3B]">
                        {isBn ? "লোকেশন ম্যাপ" : "Departure Point Map"}
                      </p>
                      <h2 className="text-base font-extrabold text-slate-900 sm:text-lg">
                        {isBn
                          ? "সায়েদাবাদ বাস টার্মিনাল হাব, ঢাকা"
                          : "Sayedabad Bus Terminal Hub, Dhaka"}
                      </h2>
                    </div>
                    <a
                      href="https://maps.google.com/?q=Sayedabad+Bus+Terminal,Dhaka,Bangladesh"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#115E3B] shadow-2xs ring-1 ring-emerald-200 hover:bg-emerald-50"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {isBn ? "Google Maps-এ দেখুন" : "Open in Google Maps"}
                    </a>
                  </div>

                  <div className="relative h-72 w-full bg-slate-100 sm:h-80">
                    <iframe
                      title="Sayedabad Bus Terminal Dhaka Map"
                      src="https://maps.google.com/maps?q=Sayedabad%20Bus%20Terminal%20Dhaka%20Bangladesh&t=&z=15&ie=UTF8&iwloc=&output=embed"
                      className="h-full w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF9F6] px-5 py-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <MapPin className="h-3.5 w-3.5 text-[#E04F26]" />
                      {isBn
                        ? "জনপদ মোড় / সায়েদাবাদ বাস টার্মিনাল, ঢাকা-১২০৪"
                        : "Jonopod More / Sayedabad Bus Terminal, Dhaka-1204"}
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-slate-500">
                      23.7136° N, 90.4292° E
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Support FAQs */}
              <div className="lg:col-span-5">
                <div className="mui-card rounded-3xl p-6">
                  <h3 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                    <HelpCircle className="h-5 w-5 text-[#E04F26]" />
                    {isBn
                      ? "যোগাযোগ সম্পর্কিত সাধারণ প্রশ্ন"
                      : "Frequently Asked Questions"}
                  </h3>
                  <div className="mt-4 space-y-3.5">
                    {faqs.map((faq) => (
                      <div
                        key={faq.qEn}
                        className="rounded-2xl border border-gray-100 bg-[#FAF9F6] p-4"
                      >
                        <p className="text-xs font-extrabold text-slate-900">
                          {isBn ? faq.qBn : faq.qEn}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {isBn ? faq.aBn : faq.aEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
