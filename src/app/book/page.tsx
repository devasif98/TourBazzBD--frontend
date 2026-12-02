import { Suspense } from "react";
import { BookHeaderClient } from "@/components/BookHeaderClient";
import { Footer } from "@/components/Footer";
import { ManualBookingSection } from "@/components/ManualBookingSection";
import { Navbar } from "@/components/Navbar";
import { getInitialAppData } from "@/lib/server/data";

async function BookingPageContent({
  searchParams,
}: {
  searchParams: PageProps<"/book">["searchParams"];
}) {
  const search = await searchParams;
  const tourSlug = typeof search.tour === "string" ? search.tour : undefined;
  const hostId = typeof search.host === "string" ? search.host : undefined;

  const { tours, teamMembers } = await getInitialAppData();
  const matchedTour = tourSlug
    ? tours.find((t) => t.slug === tourSlug)
    : undefined;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar activePath="/book" />

      <main className="flex-1">
        <BookHeaderClient />

        <ManualBookingSection
          tours={tours}
          teamMembers={teamMembers}
          selectedTourId={matchedTour?.id}
          selectedHostId={hostId}
          compactHeader
        />
      </main>

      <Footer />
    </div>
  );
}

export default function BookPage(props: PageProps<"/book">) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen p-12 text-center text-sm text-[#52605A]">
          ম্যানুয়াল বুকিং ফর্ম লোড হচ্ছে...
        </div>
      }
    >
      <BookingPageContent searchParams={props.searchParams} />
    </Suspense>
  );
}
