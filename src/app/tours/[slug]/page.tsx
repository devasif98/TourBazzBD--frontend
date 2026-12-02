import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TourDetailClient } from "@/components/TourDetailClient";
import { getInitialAppData, getServerTourBySlug } from "@/lib/server/data";

async function TourDetailContent({
  params,
  searchParams,
}: {
  params: PageProps<"/tours/[slug]">["params"];
  searchParams: PageProps<"/tours/[slug]">["searchParams"];
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const initialHostId =
    typeof query.host === "string" ? query.host : undefined;

  const [{ tour, teamMembers, reviews }, { tours }] = await Promise.all([
    getServerTourBySlug(slug),
    getInitialAppData(),
  ]);

  if (!tour) {
    notFound();
  }

  return (
    <TourDetailClient
      tour={tour}
      allTours={tours}
      teamMembers={teamMembers}
      reviews={reviews}
      initialHostId={initialHostId}
    />
  );
}

export default function TourDetailPage(props: PageProps<"/tours/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen p-12 text-center text-sm text-[#52605A]">
          প্যাকেজের বিস্তারিত তথ্য লোড হচ্ছে...
        </div>
      }
    >
      <TourDetailContent
        params={props.params}
        searchParams={props.searchParams}
      />
    </Suspense>
  );
}
