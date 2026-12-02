import { Suspense } from "react";
import { HomeClient } from "@/components/HomeClient";
import { getInitialAppData } from "@/lib/server/data";

async function HomeContent() {
  const { tours, teamMembers, reviews, overview } = await getInitialAppData();

  return (
    <HomeClient
      initialTours={tours}
      initialTeamMembers={teamMembers}
      initialReviews={reviews}
      initialStats={overview}
    />
  );
}

function HomeLoadingShell() {
  return (
    <div className="min-h-screen bg-white">
      <div className="h-24 border-b border-gray-200 bg-white" />
      <div className="border-b border-gray-200 bg-[#F7F8FA] px-6 py-14">
        <div className="mx-auto max-w-7xl animate-pulse space-y-5">
          <div className="h-5 w-56 rounded bg-gray-200" />
          <div className="h-12 w-2/3 rounded-lg bg-gray-200" />
          <div className="h-20 w-full max-w-xl rounded-xl bg-gray-200" />
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-12 md:grid-cols-3">
        {[1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="h-80 animate-pulse rounded-xl border border-gray-200 bg-gray-50"
          />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomeLoadingShell />}>
      <HomeContent />
    </Suspense>
  );
}
