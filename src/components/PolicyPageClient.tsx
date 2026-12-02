"use client";

import { motion } from "framer-motion";
import { CheckCircle2, FileText, Lock } from "lucide-react";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";

interface PolicySection {
  titleBn: string;
  titleEn: string;
  pointsBn: string[];
  pointsEn: string[];
}

const TERMS_SECTIONS: PolicySection[] = [
  {
    titleBn: "১. বুকিং ও বুকিং মানি নীতিমালা",
    titleEn: "1. Booking & Booking Money Policy",
    pointsBn: [
      "যেকোনো ট্যুরের সিট নিশ্চিত করতে নির্ধারিত অগ্রিম বুকিং মানি (যেমন: ডে লং ট্যুরে ৭০০/- টাকা, মারায়ংতং-থানচি ১,৫০০/- টাকা, বান্দরবান অ্যাডভেঞ্চারে ২,৫০০/- টাকা) পরিশোধ করতে হবে।",
      "অগ্রিম বুকিং মানি সম্পূর্ণ অফেরতযোগ্য (Non-refundable); তবে প্রাকৃতিক দুর্যোগ বা অপারেশনাল কারণে ট্যুর বাতিল হলে পরবর্তী ব্যাচে সমন্বয় বা রিফান্ড করা হবে।",
      "বকেয়া টাকা বাসে উঠার সময় বা যাত্রা শুরুতে নির্ধারিত হোস্টের নিকট পরিশোধ করতে হবে।",
    ],
    pointsEn: [
      "Advance booking money (e.g., ৳700 for Day-Long with meals, ৳1,500 for combo relax, ৳2,500 for Bandarban Adventure) is required to lock seats.",
      "Booking money is non-refundable except when TourBazz BD reschedules or cancels due to unavoidable circumstances.",
      "Remaining balance is collected at departure boarding from Sayedabad.",
    ],
  },
  {
    titleBn: "২. পরিবহন, সিট ও টাইমিং নিয়ম",
    titleEn: "2. Transport, Seating & Reporting Rules",
    pointsBn: [
      "সাধারণত ৪৪ সিটের ফ্রেশ কন্ডিশনের নন-এসি রিজার্ভ চেয়ার কোচ (তিশা বা CDM ব্যানার) ব্যবহার করা হয়।",
      "ট্যুরের আগের দিন নির্ধারিত হোস্ট সায়েদাবাদে রিপোর্টিং সময় জানিয়ে দেবেন; পুরো টিমের স্বার্থে নির্ধারিত সময়ের পূর্বে উপস্থিত থাকতে হবে।",
      "সিট বণ্টন আগে-বুকিং ও ফ্যামিলি/ফিমেল অগ্রাধিকার নীতিতে সমন্বয় করা হয়।",
    ],
    pointsEn: [
      "Trips typically use clean 44-seat non-AC coaches (Tisha or CDM banner).",
      "Host informs Sayedabad reporting time one day before departure; timely arrival is mandatory for all travelers.",
      "Front/family seating preferences are coordinated cleanly in order of confirmation.",
    ],
  },
  {
    titleBn: "৩. খাবার ও আবাসন সম্পর্কিত শর্ত",
    titleEn: "3. Meals & Accommodation Notice",
    pointsBn: [
      "TourBazz BD সাশ্রয়ী বাজেটে ভ্রমণ আয়োজন করে; তাই ট্যুরিস্ট স্পটের স্থানীয় রেস্টুরেন্টে সাধারণ মানের খাবার পরিবেশন করা হয়।",
      "খাবার পছন্দ না হলে নিজ খরচে বাইরে খেয়ে নিতে পারবেন এবং প্যাকেজের বাইরের ব্যক্তিগত খরচ অতিথি নিজে বহন করবেন।",
      "রিসোর্ট/কটেজ/তাবু শেয়ারিং বেসিসে (৩/৪ জন প্রতি রুম বা তাবু) প্রদান করা হয়, কাপল রুমের জন্য আলাদা কথা বলে নিতে হবে।",
    ],
    pointsEn: [
      "Because tours are budget-friendly, meals are standard local tourist-spot menus; extra personal dishes are at guest's expense.",
      "Resorts, cottages, or hill tents are arranged on a 3–4 person sharing basis unless pre-arranged otherwise.",
    ],
  },
  {
    titleBn: "৪. শৃঙ্খলা, নিরাপত্তা ও পরিবেশ সংরক্ষণ",
    titleEn: "4. Group Conduct & Nature Care",
    pointsBn: [
      "ভ্রমণকালে এডমিন, ভলান্টিয়ার ও স্থানীয় গাইডের নির্দেশনা মেনে চলতে হবে এবং নারী ও পরিবারসহ সবার সাথে শালীন আচরণ বজায় রাখতে হবে।",
      "পাহাড়, ঝর্ণা বা সমুদ্র সৈকতে কোথাও প্লাস্টিক ও ময়লা ফেলা সম্পূর্ণ নিষিদ্ধ।",
    ],
    pointsEn: [
      "Follow organizer and local guide safety instructions throughout the route and maintain respectful behavior toward all group members.",
      "Littering in hills, waterfalls, or beaches is strictly prohibited.",
    ],
  },
];

const PRIVACY_SECTIONS: PolicySection[] = [
  {
    titleBn: "১. কী ধরনের তথ্য সংগ্রহ করা হয়",
    titleEn: "1. Information We Collect",
    pointsBn: [
      "ম্যানুয়াল বুকিং নিশ্চিত করার জন্য অতিথির পূর্ণ নাম, মোবাইল / হোয়াটসঅ্যাপ নম্বর, ঠিকানা, পিকআপ পয়েন্ট এবং কোন হোস্টের মাধ্যমে বুক করছেন সেই তথ্য নেওয়া হয়।",
      "একাউন্ট তৈরি করলে নাম, ইমেইল ও ফোন নম্বর এবং সেশন কুকি নিরাপদভাবে সংরক্ষিত হয়।",
    ],
    pointsEn: [
      "To verify manual bookings, we collect your full name, mobile/WhatsApp number, address, pickup hub, and team member reference.",
      "Registered accounts store name, email, phone, encrypted password hash, and a secure HttpOnly session cookie.",
    ],
  },
  {
    titleBn: "২. তথ্যের ব্যবহার ও সুরক্ষা",
    titleEn: "2. How Your Data Is Used & Protected",
    pointsBn: [
      "আপনার ফোন নম্বর ও ঠিকানা কেবল সিট কনফার্মেশন কল, বাস বোর্ডিং আপডেট এবং জরুরি নিরাপত্তার প্রয়োজনে ব্যবহৃত হয়।",
      "TourBazz BD কখনোই আপনার ব্যক্তিগত তথ্য বা ফোন নম্বর কোনো তৃতীয় পক্ষ বা মার্কেটিং কোম্পানির কাছে বিক্রি বা হস্তান্তর করে না।",
    ],
    pointsEn: [
      "Your contact info is strictly used for booking verification calls, departure updates, and safety coordination.",
      "TourBazz BD never sells or shares guest contact data with third-party marketers.",
    ],
  },
  {
    titleBn: "৩. গেস্ট রিভিউ ও সংশোধন অধিকার",
    titleEn: "3. Public Reviews & Data Requests",
    pointsBn: [
      "সাইটে প্রকাশিত গেস্ট রিভিউতে শুধুমাত্র আপনার দেওয়া নাম, এলাকা, ট্যুর ও মতামত প্রদর্শিত হয় — আপনার ফোন নম্বর ও পূর্ণ ঠিকানা কখনোই পাবলিক পেজে দেখানো হয় না।",
      "তথ্য সংশোধন বা মুছে ফেলতে চাইলে মেইন হটলাইনে (তারেক হাসান: 01911-148928) যোগাযোগ করতে পারেন।",
    ],
    pointsEn: [
      "Public reviews only display your name, general area, and trip feedback—phone numbers and addresses remain strictly private.",
      "To update or remove any booking detail, contact our Main Hotline (Tarek Hasan: 01911-148928).",
    ],
  },
];

export function PolicyPageClient({ mode }: { mode: "terms" | "privacy" }) {
  const { language } = useLanguage();
  const isBn = language === "bn";
  const isTerms = mode === "terms";
  const sections = isTerms ? TERMS_SECTIONS : PRIVACY_SECTIONS;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6]">
      <Navbar activePath="/" />

      <main className="flex-1">
        <section className="hero-route-grid border-b border-gray-200 bg-gradient-to-b from-[#F1F6F3] via-[#FAF9F6] to-white py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3.5 py-1 text-xs font-bold text-[#115E3B]">
              {isTerms ? (
                <FileText className="h-3.5 w-3.5 text-[#E04F26]" />
              ) : (
                <Lock className="h-3.5 w-3.5 text-[#E04F26]" />
              )}
              {isTerms
                ? isBn
                  ? "ট্যুরবাজ বিডি নীতিমালা"
                  : "TourBazz BD Policy"
                : isBn
                ? "তথ্য সুরক্ষা ও প্রাইভেসি"
                : "Data Protection"}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {isTerms
                ? isBn
                  ? "শর্তাবলী ও ট্যুর গাইডলাইন (Terms & Conditions)"
                  : "Terms & Conditions"
                : isBn
                ? "প্রাইভেসি পলিসি (Privacy Policy)"
                : "Privacy Policy"}
            </h1>
            <p className="mt-2.5 text-sm text-slate-600">
              {isTerms
                ? isBn
                  ? "TourBazz BD-এর সাথে যেকোনো ডে লং, রিলাক্স বা অ্যাডভেঞ্চার ট্যুর বুক করার আগে অনুগ্রহ করে নিচের শর্তাবলী পড়ে নিন।"
                  : "Please review our booking terms, transport guidelines, and conduct policies carefully before confirming a tour."
                : isBn
                ? "আপনার ব্যক্তিগত তথ্য, ফোন নম্বর ও বুকিং তথ্যের গোপনীয়তা কীভাবে রক্ষা করা হয় তার পূর্ণ বিবরণ।"
                : "Learn how TourBazz BD collects, uses, and protects guest booking details."}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {sections.map((sec, idx) => (
              <motion.div
                key={sec.titleEn}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="mui-card rounded-2xl p-6"
              >
                <h2 className="text-lg font-extrabold text-slate-900">
                  {isBn ? sec.titleBn : sec.titleEn}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {(isBn ? sec.pointsBn : sec.pointsEn).map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#115E3B]" />
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
