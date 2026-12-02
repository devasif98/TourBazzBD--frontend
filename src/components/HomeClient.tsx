"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TourCatalogSection } from "@/components/TourCatalogSection";
import { ExperiencePillars } from "@/components/ExperiencePillars";
import { BestTeamSection } from "@/components/BestTeamSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { Footer } from "@/components/Footer";
import type {
  Review,
  SiteOverviewStats,
  TeamMember,
  Tour,
  TourCategory,
} from "@/types/tourbazz";

interface HomeClientProps {
  initialTours: Tour[];
  initialTeamMembers: TeamMember[];
  initialReviews: Review[];
  initialStats: SiteOverviewStats;
}

export function HomeClient({
  initialTours,
  initialTeamMembers,
  initialReviews,
  initialStats,
}: HomeClientProps) {
  const router = useRouter();
  const [tours, setTours] = useState<Tour[]>(initialTours);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [stats, setStats] = useState<SiteOverviewStats>(initialStats);

  const [activeCategory, setActiveCategory] = useState<"all" | TourCategory>(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSelectTourForBooking(tour: Tour) {
    router.push(`/tours/${tour.slug}#manual-booking`);
  }

  function handleReviewAdded(newReview: Review) {
    setReviews((prev) => [newReview, ...prev]);
    setTours((prev) =>
      prev.map((t) => {
        if (t.id !== newReview.tourId) return t;
        const nextCount = t.reviewCount + 1;
        const nextRating = Number(
          ((t.rating * t.reviewCount + newReview.rating) / nextCount).toFixed(2)
        );
        return { ...t, reviewCount: nextCount, rating: nextRating };
      })
    );
    setStats((prev) => {
      const nextList = [newReview, ...reviews];
      const nextAvg = Number(
        (
          nextList.reduce((sum, item) => sum + item.rating, 0) /
          nextList.length
        ).toFixed(2)
      );
      return { ...prev, averageRating: nextAvg };
    });
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar activePath="/" />

      <main className="flex-1">
        <HeroSection
          stats={stats}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onCategoryChange={(cat) => {
            setActiveCategory(cat);
          }}
          onSearchChange={setSearchQuery}
          onExploreTours={() => scrollToSection("tours")}
          onStartManualBooking={() => scrollToSection("tours")}
        />

        <TourCatalogSection
          tours={tours}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onSelectTourForBooking={handleSelectTourForBooking}
        />

        <ExperiencePillars />

        <BestTeamSection teamMembers={initialTeamMembers} />

        <ReviewsSection
          reviews={reviews}
          tours={tours}
          teamMembers={initialTeamMembers}
          onReviewAdded={handleReviewAdded}
        />

        <NewsletterSection />
      </main>

      <Footer />
    </div>
  );
}
