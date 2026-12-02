"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, PhoneCall } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { language, t } = useLanguage();
  const isBn = language === "bn";

  return (
    <footer className="relative z-10 mt-auto border-t-2 border-[#115E3B] bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="grid gap-10 md:grid-cols-2 lg:grid-cols-4"
        >
          {/* Brand Summary */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-white p-0.5 shadow-sm">
                <Image
                  src="/images/tourbazz-logo.jpg"
                  alt="TourBazz BD Logo"
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white">TourBazz BD</h3>
                <p className="text-xs text-emerald-300">
                  {t.brand.footerTagline}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {t.brand.footerDescription}
            </p>
          </div>

          {/* Pages & Legal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {isBn ? "গুরুত্বপূর্ণ পেইজ" : "Explore & Legal"}
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/packages" className="hover:text-white">
                  {isBn ? "সকল ট্যুর প্যাকেজ" : "All Packages"}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white">
                  {isBn ? "ট্রাভেল ব্লগ" : "Travel Blog"}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  {isBn ? "আমাদের সম্পর্কে" : "About Us"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  {isBn ? "যোগাযোগ করুন" : "Contact Us"}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  {isBn ? "শর্তাবলী (Terms)" : "Terms & Conditions"}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white">
                  {isBn ? "প্রাইভেসি পলিসি" : "Privacy Policy"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Community & Account */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {isBn ? "কমিউনিটি ও ড্যাশবোর্ড" : "Account & Community"}
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/#best-team" className="hover:text-white">
                  {t.footer.c1}
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="hover:text-white">
                  {t.footer.c2}
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white">
                  {isBn ? "সাইন ইন (Sign In)" : "Sign In"}
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-white">
                  {isBn ? "সাইন আপ (Sign Up)" : "Sign Up"}
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white">
                  {isBn ? "অ্যাডমিন ড্যাশবোর্ড" : "Organizer Dashboard"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hubs */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.col3Title}
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E04F26]" />
                <span>{t.footer.hubAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href="tel:+8801911148928"
                  className="font-semibold text-white transition-colors hover:text-emerald-300"
                >
                  {t.footer.hubPhone}
                </a>
              </li>
            </ul>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>{t.footer.copyright}</p>
          <p className="rounded-full bg-slate-800/80 px-3 py-1 text-slate-300">
            Sayedabad, Dhaka • Hotline: 01911-148928 (Tarek Hasan)
          </p>
        </div>
      </div>
    </footer>
  );
}
