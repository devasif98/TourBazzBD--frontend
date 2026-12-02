"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Eye, EyeOff, KeyRound, Lock, Mail, Phone, ShieldCheck, User, UserPlus } from "lucide-react";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { tourBazzApi } from "@/lib/api/services";

export function AuthFormClient({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const { language } = useLanguage();
  const isBn = language === "bn";
  const isLogin = mode === "login";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (isLogin) {
        await tourBazzApi.login({ identifier, password });
      } else {
        await tourBazzApi.signup({ name, email, phone, password });
      }
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isBn
          ? "অনুরোধ সম্পন্ন করা যায়নি। তথ্য যাচাই করুন।"
          : "Authentication failed. Please check your credentials."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDemoAdminLogin() {
    setError(null);
    setSubmitting(true);
    try {
      await tourBazzApi.login({
        identifier: "tarek@tourbazzbd.com",
        password: "tourbazz2026",
      });
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Demo login failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6]">
      <Navbar activePath="/" />

      <main className="hero-route-grid flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mui-card-elevated w-full max-w-md rounded-3xl p-6 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-xl border border-gray-200 bg-white">
              <Image
                src="/images/tourbazz-logo.jpg"
                alt="TourBazz BD"
                fill
                sizes="44px"
                className="object-contain p-0.5"
              />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#115E3B]">
                {isLogin
                  ? isBn
                    ? "সাইন ইন • ড্যাশবোর্ড"
                    : "Sign In • Dashboard"
                  : isBn
                  ? "নতুন একাউন্ট • সাইন আপ"
                  : "Create Account • Sign Up"}
              </span>
              <h1 className="text-xl font-extrabold text-slate-900">
                {isLogin
                  ? isBn
                    ? "TourBazz BD লগইন"
                    : "Sign In to TourBazz BD"
                  : isBn
                  ? "নতুন একাউন্ট তৈরি করুন"
                  : "Join TourBazz BD"}
              </h1>
            </div>
          </div>

          {error && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-800">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isLogin ? (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  {isBn
                    ? "ইমেইল বা মোবাইল নম্বর *"
                    : "Email or Phone Number *"}
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="tarek@tourbazzbd.com / 01911148928"
                    className="w-full rounded-xl border border-gray-300 bg-[#FAF9F6] py-2.5 pl-10 pr-3.5 text-sm text-slate-900 focus:border-[#115E3B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    {isBn ? "আপনার পূর্ণ নাম *" : "Full Name *"}
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isBn ? "যেমন: রাকিবুল ইসলাম" : "e.g., Rakibul Islam"}
                      className="w-full rounded-xl border border-gray-300 bg-[#FAF9F6] py-2.5 pl-10 pr-3.5 text-sm text-slate-900 focus:border-[#115E3B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    {isBn ? "ইমেইল ঠিকানা *" : "Email Address *"}
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-gray-300 bg-[#FAF9F6] py-2.5 pl-10 pr-3.5 text-sm text-slate-900 focus:border-[#115E3B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    {isBn ? "মোবাইল নম্বর *" : "Mobile Number *"}
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full rounded-xl border border-gray-300 bg-[#FAF9F6] py-2.5 pl-10 pr-3.5 text-sm text-slate-900 focus:border-[#115E3B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                {isBn ? "পাসওয়ার্ড *" : "Password *"}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPass ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isBn ? "কমপক্ষে ৬ অক্ষর" : "Minimum 6 characters"}
                  className="w-full rounded-xl border border-gray-300 bg-[#FAF9F6] py-2.5 pl-10 pr-10 text-sm text-slate-900 focus:border-[#115E3B] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
                  aria-label="Toggle password visibility"
                >
                  {showPass ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.98 }}
              disabled={submitting}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#115E3B] py-3 text-sm font-bold text-white shadow-sm hover:bg-[#0A4128] disabled:opacity-60"
            >
              {isLogin ? (
                <KeyRound className="h-4 w-4" />
              ) : (
                <UserPlus className="h-4 w-4" />
              )}
              {submitting
                ? isBn
                  ? "অপেক্ষা করুন..."
                  : "Please wait..."
                : isLogin
                ? isBn
                  ? "সাইন ইন করুন"
                  : "Sign In"
                : isBn
                ? "একাউন্ট খুলুন ও ড্যাশবোর্ডে যান"
                : "Sign Up & Open Dashboard"}
            </motion.button>
          </form>

          {isLogin && (
            <div className="mt-4 rounded-2xl border border-emerald-200 bg-[#F1F6F3] p-3.5 text-xs">
              <p className="font-bold text-[#115E3B]">
                {isBn
                  ? "তাৎক্ষণিক ডেমো অ্যাডমিন এক্সেস:"
                  : "Quick Demo Admin Login:"}
              </p>
              <p className="mt-0.5 text-slate-600">
                tarek@tourbazzbd.com • tourbazz2026
              </p>
              <button
                type="button"
                disabled={submitting}
                onClick={handleDemoAdminLogin}
                className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#115E3B] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0A4128]"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                {isBn
                  ? "১-ক্লিকে অ্যাডমিন লগইন (তারেক হাসান)"
                  : "1-Click Admin Sign In (Tarek)"}
              </button>
            </div>
          )}

          <p className="mt-5 text-center text-xs text-slate-600">
            {isLogin ? (
              <>
                {isBn ? "নতুন একাউন্ট নেই? " : "Don't have an account? "}
                <Link
                  href="/signup"
                  className="font-bold text-[#E04F26] hover:underline"
                >
                  {isBn ? "সাইন আপ করুন" : "Sign Up"}
                </Link>
              </>
            ) : (
              <>
                {isBn ? "আগেই একাউন্ট আছে? " : "Already have an account? "}
                <Link
                  href="/login"
                  className="font-bold text-[#E04F26] hover:underline"
                >
                  {isBn ? "লগইন করুন" : "Sign In"}
                </Link>
              </>
            )}
          </p>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
