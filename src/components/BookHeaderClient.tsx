"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function BookHeaderClient() {
  const { t } = useLanguage();

  return (
    <div className="border-b border-gray-200 bg-[#F7F8FA] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-wider text-[#115E3B]">
          {t.bookPage.eyebrow}
        </p>
        <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
          {t.bookPage.title}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-gray-600">
          {t.bookPage.subtitle}
        </p>
      </div>
    </div>
  );
}
