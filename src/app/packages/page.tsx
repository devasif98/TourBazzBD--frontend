import { Suspense } from "react";
import { PackagesPageClient } from "@/components/PackagesPageClient";
import { getInitialAppData } from "@/lib/server/data";

async function PackagesContent() {
  const { tours } = await getInitialAppData();
  return <PackagesPageClient initialTours={tours} />;
}

export default function PackagesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen p-12 text-center text-sm text-slate-600">
          ট্যুর প্যাকেজসমূহ লোড হচ্ছে...
        </div>
      }
    >
      <PackagesContent />
    </Suspense>
  );
}
