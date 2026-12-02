import type { Language } from "@/lib/i18n/dictionary";
import type { Review, TeamMember, Tour } from "@/types/tourbazz";

export function getLocalizedTour(tour: Tour, lang: Language) {
  if (lang === "bn" && tour.bn) {
    return {
      ...tour,
      title: tour.bn.title,
      subtitle: tour.bn.subtitle,
      destination: tour.bn.destination,
      durationLabel: tour.bn.durationLabel,
      departureTime: tour.bn.departureTime,
      returnTime: tour.bn.returnTime,
      difficultyLabel: tour.bn.difficulty,
      pickupPoints: tour.bn.pickupPoints,
      highlights: tour.bn.highlights,
      includes: tour.bn.includes,
      excludes: tour.bn.excludes,
      itinerary: tour.bn.itinerary,
      additionalCostLabel:
        tour.bn.additionalCostLabel ?? tour.additionalCostLabel,
      additionalCostItems:
        tour.bn.additionalCostItems ?? tour.additionalCostItems,
      bookingMoneyNote: tour.bn.bookingMoneyNote ?? tour.bookingMoneyNote,
      importantNotes: tour.bn.importantNotes ?? tour.importantNotes,
    };
  }

  return {
    ...tour,
    title: lang === "bn" ? tour.banglaTitle || tour.title : tour.title,
    difficultyLabel: tour.difficulty,
  };
}

export function getLocalizedTeamMember(member: TeamMember, lang: Language) {
  if (lang === "bn" && member.bn) {
    return {
      ...member,
      name: member.bn.name,
      designation: member.bn.designation,
      awardTitle: member.bn.awardTitle,
      bio: member.bn.bio,
      specialty: member.bn.specialty,
    };
  }
  return member;
}

export function getLocalizedReview(review: Review, lang: Language) {
  if (lang === "bn" && review.bn) {
    return {
      ...review,
      guestName: review.bn.guestName,
      guestLocation: review.bn.guestLocation,
      tourTitle: review.bn.tourTitle,
      hostedByName: review.bn.hostedByName || review.hostedByName,
      comment: review.bn.comment,
    };
  }
  return review;
}
