import { Suspense } from "react";
import { DashboardClient } from "@/components/DashboardClient";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getAuthenticatedUserFromCookies } from "@/lib/server/auth";
import { getServerAdminData } from "@/lib/server/data";

async function AdminContent() {
  const [user, { bookings, teamMembers, tours, reviews }] = await Promise.all([
    getAuthenticatedUserFromCookies(),
    getServerAdminData(),
  ]);

  return (
    <DashboardClient
      initialUser={user}
      initialBookings={bookings}
      initialTeam={teamMembers}
      initialTours={tours}
      reviewsCount={reviews.length}
    />
  );
}

export default function AdminPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6]">
      <Navbar activePath="/admin" />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-6 py-16 text-sm text-slate-600">
              অ্যাডমিন ও অর্গানাইজার ড্যাশবোর্ড লোড হচ্ছে...
            </div>
          }
        >
          <AdminContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
