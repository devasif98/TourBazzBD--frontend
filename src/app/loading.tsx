import Image from "next/image";

export default function Loading() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FAF9F6] px-4">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-emerald-100 border-t-[#115E3B] border-r-[#E04F26]" />
        <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-emerald-100 bg-white p-1 shadow-sm">
          <Image
            src="/images/tourbazz-logo.jpg"
            alt="TourBazz BD"
            fill
            sizes="56px"
            className="object-contain p-0.5"
          />
        </div>
      </div>
      <p className="mt-4 text-sm font-extrabold text-slate-900">TourBazz BD</p>
      <p className="mt-1 text-xs font-semibold text-[#115E3B]">
        লোড হচ্ছে... অনুগ্রহ করে অপেক্ষা করুন
      </p>
    </div>
  );
}
