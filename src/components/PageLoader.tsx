"use client";

import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Compass } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

function PageLoaderInner() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const isBn = language === "bn";

  const [initialVisible, setInitialVisible] = useState(true);
  const [routeLoading, setRouteLoading] = useState(false);

  // Brief initial splash preloader on fresh mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setInitialVisible(false);
    }, 620);
    return () => window.clearTimeout(timer);
  }, []);

  // Finish route transition bar whenever pathname updates
  useEffect(() => {
    const done = window.setTimeout(() => {
      setRouteLoading(false);
    }, 180);
    return () => window.clearTimeout(done);
  }, [pathname]);

  // Listen for internal link clicks to trigger smooth route progress bar
  useEffect(() => {
    function handleLinkClick(e: MouseEvent) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("tel:") ||
        href.startsWith("mailto:") ||
        anchor.target === "_blank"
      ) {
        return;
      }

      try {
        const dest = new URL(anchor.href, window.location.href);
        if (
          dest.origin === window.location.origin &&
          dest.pathname !== window.location.pathname
        ) {
          setRouteLoading(true);
        }
      } catch {
        // Ignore malformed links
      }
    }

    document.addEventListener("click", handleLinkClick, true);
    return () => document.removeEventListener("click", handleLinkClick, true);
  }, []);

  // Safety auto-hide if route change is instant or aborted
  useEffect(() => {
    if (!routeLoading) return;
    const safety = window.setTimeout(() => setRouteLoading(false), 1800);
    return () => window.clearTimeout(safety);
  }, [routeLoading]);

  return (
    <>
      {/* Sleek Top Route Transition Bar */}
      <AnimatePresence>
        {routeLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed inset-x-0 top-0 z-[120]"
          >
            <div className="h-1 w-full overflow-hidden bg-emerald-100/60">
              <motion.div
                initial={{ x: "-65%" }}
                animate={{ x: "110%" }}
                transition={{
                  repeat: Infinity,
                  duration: 0.95,
                  ease: "easeInOut",
                }}
                className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#115E3B] via-[#E04F26] to-amber-400"
              />
            </div>

            <div className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-full border border-emerald-200/80 bg-white/95 px-3.5 py-1.5 shadow-lg backdrop-blur-md">
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#115E3B] border-t-[#E04F26]" />
              <span className="text-[11px] font-bold text-slate-800">
                {isBn ? "পেজ লোড হচ্ছে..." : "Loading page..."}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Initial Branded Splash Loader */}
      <AnimatePresence>
        {initialVisible && (
          <motion.div
            key="tourbazz-preloader"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            aria-label="Loading TourBazz BD"
            className="pointer-events-none fixed inset-0 z-[110] flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF9F6] via-[#F2F7F4] to-[#E8F2EC] backdrop-blur-md"
          >
            {/* Ambient radial glow */}
            <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#115E3B]/10 blur-3xl" />

            <div className="relative flex flex-col items-center">
              {/* Orbital Emblem */}
              <div className="relative flex h-28 w-28 items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 3.2,
                    ease: "linear",
                  }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-[#115E3B]/35"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.1,
                    ease: "linear",
                  }}
                  className="absolute inset-2 rounded-full border-[3px] border-transparent border-t-[#E04F26] border-r-[#115E3B]"
                />
                <motion.div
                  initial={{ scale: 0.88 }}
                  animate={{ scale: [0.96, 1.03, 0.96] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.6,
                    ease: "easeInOut",
                  }}
                  className="relative h-16 w-16 overflow-hidden rounded-2xl border border-emerald-100 bg-white p-1 shadow-md"
                >
                  <Image
                    src="/images/tourbazz-logo.jpg"
                    alt="TourBazz BD"
                    fill
                    priority
                    sizes="64px"
                    className="object-contain p-0.5"
                  />
                </motion.div>
                <span className="absolute -right-1 bottom-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#115E3B] text-white shadow-md">
                  <Compass className="h-3.5 w-3.5 animate-pulse text-amber-300" />
                </span>
              </div>

              {/* Brand Text */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-5 text-center"
              >
                <p className="text-xl font-extrabold tracking-tight text-slate-900">
                  TourBazz <span className="text-[#E04F26]">BD</span>
                </p>
                <p className="mt-1 text-xs font-semibold text-[#115E3B]">
                  {isBn
                    ? "যাত্রা শুরু হচ্ছে • ডে-লং ও রিলাক্স ট্রাভেল"
                    : "Preparing your Day-Long & Relax journey..."}
                </p>
              </motion.div>

              {/* Progress Pill */}
              <div className="mt-5 h-1.5 w-44 overflow-hidden rounded-full bg-emerald-950/10">
                <motion.div
                  initial={{ width: "12%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.56, ease: "easeInOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-[#115E3B] via-emerald-500 to-[#E04F26]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function PageLoader() {
  return (
    <Suspense fallback={null}>
      <PageLoaderInner />
    </Suspense>
  );
}
