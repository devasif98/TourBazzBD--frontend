"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { MapPin, Menu, PhoneCall, ShieldCheck, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface NavbarProps {
  activePath?: "/" | "/book" | "/admin" | "/tours";
}

export function Navbar({ activePath = "/" }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage } = useLanguage();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 16;
    if (next !== scrolled) setScrolled(next);
  });

  const isBn = language === "bn";

  const navLinks = [
    { label: isBn ? "প্যাকেজ" : "Packages", href: "/packages" },
    { label: isBn ? "ব্লগ" : "Blog", href: "/blog" },
    { label: isBn ? "আমাদের সম্পর্কে" : "About Us", href: "/about" },
    { label: isBn ? "যোগাযোগ" : "Contact Us", href: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_8px_30px_-12px_rgba(15,23,42,0.14)] border-b border-gray-200/80"
          : "bg-white/90 backdrop-blur-sm border-b border-gray-200/70"
      }`}
    >
      {/* Slim Top Departure & Hotline Utility Strip */}
      <div className="bg-gradient-to-r from-[#0B432A] via-[#115E3B] to-[#0D4D30] text-white text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-300" />
              </span>
              <MapPin className="h-3.5 w-3.5 text-amber-300" />
              {isBn
                ? "যাত্রাস্থান: সায়েদাবাদ, ঢাকা"
                : "Departure Hub: Sayedabad, Dhaka"}
            </span>
            <a
              href="tel:+8801911148928"
              className="hidden items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 font-semibold text-amber-200 transition-colors hover:bg-white/20 hover:text-white sm:inline-flex"
            >
              <PhoneCall className="h-3 w-3" />
              {isBn
                ? "হটলাইন: ০১৯১১-১৪৮৯২৮ (তারেক হাসান)"
                : "Hotline: 01911-148928 (Tarek Hasan)"}
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/dashboard"
              className={`hidden items-center gap-1 rounded-full px-2.5 py-0.5 font-medium transition-colors hover:bg-white/10 hover:text-amber-200 sm:inline-flex ${
                activePath === "/admin" ? "bg-white/15 text-amber-300" : ""
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {isBn ? "ড্যাশবোর্ড" : "Dashboard"}
            </Link>

            <div
              className="inline-flex items-center rounded-full bg-[#093621] p-0.5 ring-1 ring-white/15"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLanguage("bn")}
                className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-all ${
                  language === "bn"
                    ? "bg-white text-[#115E3B] shadow-2xs"
                    : "text-emerald-100 hover:text-white"
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-all ${
                  language === "en"
                    ? "bg-white text-[#115E3B] shadow-2xs"
                    : "text-emerald-100 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xs transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/images/tourbazz-logo.jpg"
              alt="TourBazz BD"
              fill
              sizes="40px"
              className="object-contain p-0.5"
            />
          </div>
          <div>
            <span className="block text-lg font-extrabold tracking-tight text-gray-900 leading-none">
              TourBazz BD
            </span>
            <span className="mt-0.5 block text-[11px] font-medium text-gray-500">
              {isBn ? "ট্যুর ও রিলাক্স ট্রাভেল" : "Travel • Explore • Discover"}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-emerald-50 hover:text-[#115E3B]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/login"
            className="rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-2xs transition-colors hover:border-[#115E3B] hover:text-[#115E3B]"
          >
            {isBn ? "সাইন ইন" : "Sign In"}
          </Link>
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/signup"
              className="inline-block rounded-full bg-[#115E3B] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#0A4128]"
            >
              {isBn ? "সাইন আপ" : "Sign Up"}
            </Link>
          </motion.div>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-gray-300 bg-white text-gray-700 shadow-2xs lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-gray-200 bg-white px-4 py-3 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-gray-800 hover:bg-emerald-50 hover:text-[#115E3B]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-1">
                <Link
                  href="/terms"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-gray-50"
                >
                  {isBn ? "শর্তাবলী" : "Terms & Conditions"}
                </Link>
                <Link
                  href="/privacy"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-gray-50"
                >
                  {isBn ? "প্রাইভেসি পলিসি" : "Privacy Policy"}
                </Link>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-gray-200 pt-3">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-gray-300 px-3 py-2 text-center text-xs font-bold text-slate-800"
                >
                  {isBn ? "সাইন ইন" : "Sign In"}
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-[#115E3B] px-3 py-2 text-center text-xs font-bold text-white"
                >
                  {isBn ? "সাইন আপ" : "Sign Up"}
                </Link>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="col-span-2 rounded-xl border border-gray-300 px-4 py-2 text-center text-xs font-bold text-slate-800"
                >
                  {isBn ? "অ্যাডমিন / অর্গানাইজার ড্যাশবোর্ড" : "Dashboard Console"}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
