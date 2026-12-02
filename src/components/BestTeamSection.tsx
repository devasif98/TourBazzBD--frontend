"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Phone,
  Star,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { formatDigits } from "@/lib/format";
import { getLocalizedTeamMember } from "@/lib/i18n/localize";
import type { TeamMember } from "@/types/tourbazz";

interface BestTeamSectionProps {
  teamMembers: TeamMember[];
}

export function BestTeamSection({ teamMembers }: BestTeamSectionProps) {
  const [roleFilter, setRoleFilter] = useState<"all" | "admin" | "volunteer">(
    "all"
  );
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const sliderRef = useRef<HTMLDivElement>(null);
  const { language, t } = useLanguage();

  const filtered = useMemo(() => {
    if (roleFilter === "all") return teamMembers;
    return teamMembers.filter((member) => member.role === roleFilter);
  }, [teamMembers, roleFilter]);

  function updateScrollButtons() {
    const el = sliderRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(maxScroll - el.scrollLeft > 8);
  }

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: "auto" });
    const frameId = requestAnimationFrame(() => updateScrollButtons());
    const onResize = () => updateScrollButtons();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
    };
  }, [filtered.length, roleFilter]);

  function slideBy(direction: "prev" | "next") {
    const el = sliderRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="best-team"
      className="relative bg-white/60 py-14 sm:py-16 backdrop-blur-[1px]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Filter + Slider Controls Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35 }}
          className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#115E3B]">
              {t.team.badge}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {t.team.title}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              {t.team.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            {/* Animated Role Filter Tabs */}
            <div className="inline-flex rounded-2xl border border-gray-200 bg-[#FAF9F6] p-1 shadow-2xs">
              {[
                { id: "all" as const, label: t.team.filterAll },
                { id: "admin" as const, label: t.team.filterAdmins },
                { id: "volunteer" as const, label: t.team.filterVolunteers },
              ].map((tab) => {
                const isActive = roleFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setRoleFilter(tab.id)}
                    className={`relative cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-slate-600 hover:text-[#115E3B]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="teamFilterPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl bg-[#115E3B] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Slider Prev / Next Controls */}
            <div className="inline-flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                aria-label="Previous team member"
                onClick={() => slideBy("prev")}
                disabled={!canScrollPrev}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white text-slate-700 shadow-xs transition-colors hover:border-[#115E3B] hover:text-[#115E3B] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                aria-label="Next team member"
                onClick={() => slideBy("next")}
                disabled={!canScrollNext}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white text-slate-700 shadow-xs transition-colors hover:border-[#115E3B] hover:text-[#115E3B] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Horizontal Team Slider */}
        <div
          ref={sliderRef}
          onScroll={updateScrollButtons}
          className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {filtered.map((rawMember, idx) => {
            const member = getLocalizedTeamMember(rawMember, language);
            const isAdmin = member.role === "admin";
            const roleLabel = isAdmin
              ? t.team.roleAdmin
              : member.role === "volunteer"
              ? t.team.roleVolunteer
              : t.team.roleMod;

            return (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className="mui-card group flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-xl sm:w-[calc(50%-10px)] lg:w-[360px]"
              >
                {/* Portrait */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  {member.avatar ? (
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      fill
                      sizes="(max-width: 640px) 85vw, 360px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#115E3B] to-[#0A4128] text-white">
                      <span className="text-3xl font-extrabold tracking-tight">
                        {member.name.slice(0, 2)}
                      </span>
                      <span className="mt-1 text-xs font-medium text-emerald-100">
                        {member.phone}
                      </span>
                    </div>
                  )}
                  <span
                    className={`absolute top-3.5 left-3.5 rounded-full px-3 py-1 text-[11px] font-bold shadow-sm ${
                      isAdmin
                        ? "bg-[#115E3B] text-white"
                        : "bg-white/95 text-slate-900"
                    }`}
                  >
                    #{formatDigits(member.rank, language)} {roleLabel}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-1 text-[11px] font-bold text-[#E04F26]">
                    <Award className="h-3.5 w-3.5 shrink-0" />
                    <span>{member.awardTitle}</span>
                  </div>

                  <h3 className="mt-1.5 flex items-center gap-1.5 text-lg font-extrabold text-slate-900">
                    {member.name}
                    <CheckCircle2 className="h-4 w-4 text-[#115E3B]" />
                  </h3>
                  <p className="text-xs font-semibold text-slate-500">
                    {member.designation}
                  </p>

                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-600">
                    {member.bio}
                  </p>

                  <div className="mt-3.5 rounded-xl border border-gray-200/80 bg-[#FAF9F6] px-3.5 py-2.5 text-xs">
                    <span className="text-slate-500">
                      {t.team.specialtyLabel}:{" "}
                    </span>
                    <span className="font-semibold text-slate-800">
                      {member.specialty}
                    </span>
                    <a
                      href={`tel:${member.phone.replace(/[^\d+]/g, "")}`}
                      className="mt-1.5 flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs font-bold text-[#115E3B] hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0" />
                      <span>{member.phone}</span>
                    </a>
                  </div>

                  {/* Clean Stats Row */}
                  <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-3.5 text-xs text-slate-600">
                    <span>
                      <strong className="text-slate-900">
                        {formatDigits(member.toursHosted, language)}
                      </strong>{" "}
                      {t.team.toursLabel}
                    </span>
                    <span className="inline-flex items-center gap-0.5 font-bold text-slate-900">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {formatDigits(member.rating, language)}
                    </span>
                    <span>
                      <strong className="text-slate-900">
                        {formatDigits(member.referralBookingsCount, language)}
                      </strong>{" "}
                      {t.team.bookingsLabel}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
