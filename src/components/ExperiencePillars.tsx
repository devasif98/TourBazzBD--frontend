"use client";

import { motion } from "framer-motion";
import { ArrowRight, Building2, Check, PhoneCall } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export function ExperiencePillars() {
  const { t } = useLanguage();

  return (
    <section
      id="why-tourbazz"
      className="relative border-y border-gray-200/80 bg-[#F1F6F3]/60 py-14 sm:py-16 backdrop-blur-[1px]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Checklist: Honest Operational Standards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#115E3B]">
              {t.pillars.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {t.pillars.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{t.pillars.subtitle}</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {t.pillars.items.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="mui-card rounded-2xl p-4.5 transition-shadow hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#EAF3EE] text-[#115E3B]">
                      <Check className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Corporate / Campus Group Banner */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="mui-card-elevated rounded-3xl p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900">
                <Building2 className="h-3.5 w-3.5 text-[#E04F26]" />
                {t.pillars.corpEyebrow}
              </div>
              <h3 className="mt-3.5 text-xl font-extrabold text-slate-900">
                {t.pillars.corpTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {t.pillars.corpDesc}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  href={`https://wa.me/8801911148928?text=${encodeURIComponent(
                    "হ্যালো TourBazz BD, কর্পোরেট / গ্রুপ ট্যুর সম্পর্কে বিস্তারিত জানতে চাই।"
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#115E3B] px-5 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#0A4128]"
                >
                  {t.pillars.corpBtn}
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
                <motion.a
                  whileTap={{ scale: 0.97 }}
                  href="tel:+8801911148928"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 bg-[#FAF9F6] px-4 py-3 text-xs font-bold text-slate-800 hover:bg-white"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-[#115E3B]" />
                  01911-148928
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
