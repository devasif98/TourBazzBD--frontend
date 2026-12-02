import { Suspense } from "react";
import { AboutPageClient } from "@/components/AboutPageClient";
import { getInitialAppData } from "@/lib/server/data";

async function AboutContent() {
  const { overview } = await getInitialAppData();
  return <AboutPageClient stats={overview} />;
}

export default function AboutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen p-12 text-center text-sm text-slate-600">
          TourBazz BD সম্পর্কে তথ্য লোড হচ্ছে...
        </div>
      }
    >
      <AboutContent />
    </Suspense>
  );
}
