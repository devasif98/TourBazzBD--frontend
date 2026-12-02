import type {
  ManualBooking,
  Review,
  SiteOverviewStats,
  TeamMember,
  Tour,
} from "@/types/tourbazz";

export const BANK_ACCOUNT_DETAILS = {
  accountName: "MD. RAKIBUL HASSAN",
  accountNumber: "1070583640002",
  bankName: "BRAC Bank PLC",
  branchName: "Islampur Branch",
  routingNumber: "060272986",
  bkashNoteBn:
    "বিকাশ থেকে সরাসরি বিকাশ টু ব্যাংকে পাঠাতে পারেন (হাজারে ১১ টাকা খরচ কাটবে)।",
  bkashNoteEn:
    "You can send directly via bKash-to-Bank (11 BDT charge per 1,000 BDT).",
};

export const COMPLAINT_DESK = {
  nameBn: "তারেক হাসান",
  nameEn: "Tarek Hasan",
  phone: "01911-148928",
};

export const SEED_TEAM_MEMBERS: TeamMember[] = [
  {
    id: "team-asif",
    name: "Asif Ullah",
    role: "volunteer",
    designation: "Founder & Lead Volunteer",
    awardTitle: "Best Volunteer",
    avatar: "/images/team/admin-asif.jpg",
    bio: "Leads TourBazz BD departures from Sayedabad, Dhaka—organizing budget-friendly ৳999 Day-Long tours, 3N/2D Relax trips, and Bandarban expeditions.",
    specialty: "Sayedabad Departures, Day-Long & Relax Tours",
    toursHosted: 240,
    happyGuests: 5800,
    rating: 4.98,
    referralBookingsCount: 486,
    phone: "01872-400432",
    whatsapp: "8801872400432",
    isFeaturedBest: true,
    rank: 1,
    languages: ["Bangla", "English"],
    bn: {
      name: "আসিফ উল্লাহ",
      designation: "লিড ভলান্টিয়ার ও অর্গানাইজার",
      awardTitle: "সিজনের সেরা ভলান্টিয়ার",
      bio: "বিগত ৭ বছরে ৭০০+ ট্যুর অভিজ্ঞতা নিয়ে সায়েদাবাদ থেকে ৳৯৯৯ ডে লং ট্যুর, ৩ রাত ২ দিনের রিলাক্স ট্যুর ও বান্দরবান অ্যাডভেঞ্চার পরিচালনা করেন।",
      specialty: "সায়েদাবাদ ডিপার্চার, ডে লং ও রিলাক্স ট্যুর",
    },
  },
  {
    id: "team-shahadat",
    name: "Shahadat",
    role: "admin",
    designation: "Admin & Booking Coordinator",
    awardTitle: "Best Booking Admin",
    avatar: "/images/team/admin-rafiul.jpg",
    bio: "Handles direct guest bookings, Sayedabad Thursday night boarding coordination, and Cox's Bazar, Rangamati & Sylhet group departures.",
    specialty: "Direct Bookings & Corporate Group Tours",
    toursHosted: 185,
    happyGuests: 4200,
    rating: 4.96,
    referralBookingsCount: 392,
    phone: "01879-995677",
    whatsapp: "8801879995677",
    isFeaturedBest: true,
    rank: 2,
    languages: ["Bangla", "English"],
    bn: {
      name: "শাহাদাত",
      designation: "অ্যাডমিন ও বুকিং কো-অর্ডিনেটর",
      awardTitle: "সেরা বুকিং অ্যাডমিন",
      bio: "প্রতি বৃহস্পতিবার রাতের যাত্রা, কর্পোরেট/প্রতিষ্ঠান গ্রুপ ট্যুর এবং কক্সবাজার, রাঙামাটি ও সিলেট ব্যাচের বুকিং পরিচালনা করেন।",
      specialty: "ডাইরেক্ট বুকিং ও প্রতিষ্ঠানের গ্রুপ ট্যুর",
    },
  },
  {
    id: "team-foysal",
    name: "Foysal",
    role: "admin",
    designation: "Senior Admin",
    awardTitle: "Best Admin",
    avatar: "/images/team/mod-tanvir.jpg",
    bio: "Coordinates student, friends, and corporate group bookings with warm hospitality and transparent tour guidance.",
    specialty: "Day-Long & Relax Group Coordination",
    toursHosted: 132,
    happyGuests: 2950,
    rating: 4.95,
    referralBookingsCount: 318,
    phone: "01568-764056",
    whatsapp: "8801568764056",
    isFeaturedBest: true,
    rank: 3,
    languages: ["Bangla", "English"],
    bn: {
      name: "ফয়সাল",
      designation: "সিনিয়র অ্যাডমিন",
      awardTitle: "মাসের সেরা অ্যাডমিন",
      bio: "বন্ধু, কাপল, ফ্যামিলি ও শিক্ষা প্রতিষ্ঠানের গ্রুপ ট্যুরের বিস্তারিত তথ্য ও আন্তরিক ম্যানুয়াল বুকিং সেবা প্রদান করেন।",
      specialty: "ডে লং ও রিলাক্স গ্রুপ পরিচালনা",
    },
  },
  {
    id: "team-tarek",
    name: "Tarek Hasan",
    role: "admin",
    designation: "Admin • Main Hotline & Guest Support",
    awardTitle: "Main Hotline Admin • Quality Lead",
    bio: "Admin overseeing TourBazz BD main hotline, guest feedback, service standards, and Marayong Tong–Thanchi–Cox's Bazar relax routes.",
    specialty: "Main Hotline, Support & Bandarban Routes",
    toursHosted: 145,
    happyGuests: 3400,
    rating: 4.97,
    referralBookingsCount: 284,
    phone: "01911-148928",
    whatsapp: "8801911148928",
    isFeaturedBest: true,
    rank: 4,
    languages: ["Bangla", "English"],
    bn: {
      name: "তারেক হাসান",
      designation: "অ্যাডমিন • মেইন হটলাইন ও পরামর্শ",
      awardTitle: "মেইন হটলাইন অ্যাডমিন",
      bio: "অ্যাডমিন হিসেবে ট্যুরবাজ বিডি-র মেইন হটলাইন, অতিথিদের যেকোনো অভিযোগ/পরামর্শ ও মারায়ংতং–থানচি–কক্সবাজার রিলাক্স রুটের সমন্বয় করেন।",
      specialty: "মেইন হটলাইন, পরামর্শ ও বান্দরবান রুট",
    },
  },
];

const STANDARD_TERMS_BN = [
  "খাবার প্রসংগে: এটি একটি বাজেট ট্যুর হওয়ায় ট্যুরিস্ট স্পটের রেস্টুরেন্টে সাধারণ মানের খাবার পরিবেশন করা হয়। আমরা সর্বোচ্চ ভালো মানের খাবার দেওয়ার চেষ্টা করি; তবুও খাবার পছন্দ না হলে নিজ উদ্যোগে খেয়ে নিতে পারবেন।",
  "পরিবহন ব্যবস্থা: সাধারণত তিশা বা CDM ব্যানারের ৪৪ সিটের ফ্রেশ কন্ডিশনের নন-এসি বাস ব্যবহার করা হয়।",
  "টাইমিং ও রিপোর্টিং: ট্যুরের আগের দিন হোস্ট সায়েদাবাদে উপস্থিত থাকার সময় জানিয়ে দেবেন। পুরো টিমের সুবিধার্থে নির্ধারিত সময়ের আগেই সায়েদাবাদে রিপোর্ট করবেন।",
  "পরিশেষে: আমরা বাজেট-ফ্রেন্ডলি ট্যুর আয়োজন করি; যারা সম্পূর্ণ বিলাসবহুল অভিজ্ঞতা প্রত্যাশা করেন তাদের জন্য এটি উপযুক্ত নাও হতে পারে। শর্তাবলী গ্রহণযোগ্য মনে হলেই কেবল বুকিং কনফার্ম করুন।",
];

const STANDARD_TERMS_EN = [
  "Meals: Since this is a budget-friendly tour, standard local restaurant meals are arranged at tourist spots; guests may also eat at their own preference.",
  "Transport: Well-maintained 44-seat non-AC coaches (Tisha / CDM banner) are used.",
  "Timing: The host informs Sayedabad reporting time a day prior; please arrive on time for smooth group departure.",
  "Note: Budget-friendly tour standards apply; confirm booking only if terms suit your expectations.",
];

export const SEED_TOURS: Tour[] = [
  {
    id: "tour-coxs-day",
    slug: "coxs-bazar-day-long-budget-tour",
    title: "Cox's Bazar Day-Long Beach Tour",
    banglaTitle: "কক্সবাজার — ডে লং ট্যুর (২ রাত ১ দিন)",
    subtitle:
      "Event fee ৳999 (bus fare) + ৳600 extra package (breakfast, lunch, Himchari auto & guide). Total ৳1,600 per person.",
    category: "day-long",
    destination: "Laboni, Sugandha, Kolatoli & Himchari",
    durationLabel: "Day-Long • Every Thursday Night",
    departureTime: "Thursday Night (Sayedabad)",
    returnTime: "Saturday Morning",
    priceBdt: 999,
    additionalCostBdt: 600,
    totalEstimatedBdt: 1600,
    additionalCostLabel: "Extra Cost: ৳600 (Total ৳1,600 per person)",
    additionalCostItems: [
      "Himchari round-trip auto-rickshaw fare",
      "Breakfast (Egg Khichuri)",
      "Lunch (Chicken, Bharta & Rice)",
      "Guide & service charge",
    ],
    importantNotes: STANDARD_TERMS_EN,
    maxGuests: 44,
    seatsAvailable: 11,
    nextBatchDate: "2026-12-10",
    upcomingDates: ["2026-12-10", "2026-12-17", "2026-12-24"],
    pickupPoints: ["Sayedabad, Dhaka"],
    coverImage: "/images/tour-cox-relax.jpg",
    highlights: ["Laboni Beach", "Sugandha Beach", "Kolatoli Beach", "Himchari"],
    includes: ["Round-trip bus fare from Dhaka (Sayedabad)"],
    excludes: ["Additional ৳600 meal, Himchari auto & guide package"],
    itinerary: [
      {
        time: "Thursday Night",
        title: "Departure from Sayedabad, Dhaka",
        description: "Depart Thursday night on 44-seat Tisha / CDM coach.",
      },
      {
        time: "Friday All Day",
        title: "Laboni, Sugandha, Kolatoli & Himchari",
        description:
          "Breakfast, beach exploration across all 3 points, Himchari auto ride & lunch.",
      },
      {
        time: "Saturday Morning",
        title: "Arrive back in Dhaka",
        description: "Overnight return back to Sayedabad.",
      },
    ],
    leadHostId: "team-asif",
    rating: 4.96,
    reviewCount: 142,
    isFeatured: true,
    relaxMeter: 90,
    difficulty: "Super Easy",
    bn: {
      title: "কক্সবাজার — ডে লং ট্যুর (২ রাত ১ দিন)",
      subtitle:
        "ইভেন্ট ফি ৯৯৯ টাকা (ঢাকা থেকে আপ-ডাউন বাস ভাড়া)। সাথে অতিরিক্ত ৬০০ টাকা প্যাকেজ (সকালের নাস্তা, দুপুরের খাবার, হিমছড়ি অটো ও গাইড ফি) সহ মোট খরচ ১,৬০০ টাকা।",
      destination: "লাবণী • সুগন্ধা • কলাতলী • হিমছড়ি",
      durationLabel: "ডে লং ট্যুর • প্রতি বৃহস্পতিবার রাতে রওনা",
      departureTime: "বৃহস্পতিবার রাত (সায়েদাবাদ)",
      returnTime: "শনিবার সকাল (ঢাকা)",
      difficulty: "খুবই সহজ",
      pickupPoints: ["সায়েদাবাদ, ঢাকা"],
      highlights: [
        "লাবণী বিচ",
        "সুগন্ধা বিচ",
        "কলাতলী বিচ",
        "হিমছড়ি ভ্রমণ",
      ],
      includes: ["ঢাকা থেকে আপ-ডাউন বাস ভাড়া অন্তর্ভুক্ত (৯৯৯ টাকা ইভেন্ট ফি)"],
      excludes: [
        "ইভেন্ট কনফার্ম করলে অতিরিক্ত ৬০০ টাকা এক্সট্রা প্যাকেজ যুক্ত হবে (মোট ১,৬০০ টাকা)",
      ],
      additionalCostLabel:
        "অতিরিক্ত প্যাকেজ খরচ: ৬০০ টাকা (সব মিলিয়ে মোট ১,৬০০ টাকা — আর কোনো খরচ নেই)",
      additionalCostItems: [
        "হিমছড়ি যাওয়া-আসা অটোরিকশা ভাড়া",
        "সকালের নাস্তা (ডিম খিচুড়ি)",
        "দুপুরের খাবার (মুরগি, ভর্তা, ভাত)",
        "গাইড ও সার্ভিস চার্জ",
      ],
      importantNotes: STANDARD_TERMS_BN,
      itinerary: [
        {
          time: "বৃহস্পতিবার রাত",
          title: "সায়েদাবাদ, ঢাকা থেকে রওনা",
          description:
            "প্রতি বৃহস্পতিবার রাতে সায়েদাবাদ থেকে কক্সবাজারের উদ্দেশ্যে রওনা।",
        },
        {
          time: "শুক্রবার সারা দিন",
          title: "লাবণী, সুগন্ধা, কলাতলী ও হিমছড়ি ভ্রমণ",
          description:
            "ডিম খিচুড়ি নাস্তা শেষে বিচ, হিমছড়ি অটো ভ্রমণ এবং মুরগি-ভর্তা-ভাত লাঞ্চ শেষে রাতে ঢাকার পথে ফেরা।",
        },
        {
          time: "শনিবার সকাল",
          title: "ঢাকায় প্রত্যাবর্তন",
          description: "সকালে সায়েদাবাদ, ঢাকায় পৌঁছানো।",
        },
      ],
    },
  },
  {
    id: "tour-rangamati-day",
    slug: "rangamati-day-long-budget-tour",
    title: "Rangamati Kaptai Lake & Shuvolong Day-Long Tour",
    banglaTitle: "রাঙ্গামাটি — ডে লং ট্যুর (২ রাত ১ দিন)",
    subtitle:
      "Event fee ৳999 (bus + guide) + ৳600 extra package (breakfast, traditional lunch, reserve trawler & all entry/ghat fees). Total ৳1,600.",
    category: "day-long",
    destination: "Rangamati City, Kaptai Lake & Shuvolong",
    durationLabel: "Day-Long • Every Thursday Night",
    departureTime: "Thursday Night (Sayedabad)",
    returnTime: "Saturday Morning",
    priceBdt: 999,
    additionalCostBdt: 600,
    totalEstimatedBdt: 1600,
    additionalCostLabel: "Extra Cost: ৳600 (Total ৳1,600 per person)",
    additionalCostItems: [
      "Breakfast (Egg Khichuri) & Traditional Lunch",
      "Reserve trawler fee",
      "All spot entry fees & ghat fees",
    ],
    importantNotes: STANDARD_TERMS_EN,
    maxGuests: 44,
    seatsAvailable: 9,
    nextBatchDate: "2026-12-10",
    upcomingDates: ["2026-12-10", "2026-12-17", "2026-12-24"],
    pickupPoints: ["Sayedabad, Dhaka"],
    coverImage: "/images/hero-tourbazz.jpg",
    highlights: [
      "Rangamati City & Kaptai Lake",
      "Lake View Restaurant & Anirban Nagar Hill",
      "Indigenous Village & Shopping",
      "Shuvolong Waterfall 2 & Iconic Hanging Bridge",
    ],
    includes: ["Round-trip bus fare from Dhaka", "Guide & service charge"],
    excludes: ["Extra ৳600 trawler, entry, ghat & meal package"],
    itinerary: [
      {
        time: "Thursday Night",
        title: "Departure from Sayedabad",
        description: "Board night coach toward Rangamati.",
      },
      {
        time: "Friday All Day",
        title: "Kaptai Lake Trawler & 7 Scenic Spots",
        description:
          "Cruise Kaptai Lake to Shuvolong Waterfall 2, Anirban Nagar Hill, tribal village, and Hanging Bridge.",
      },
    ],
    leadHostId: "team-shahadat",
    rating: 4.94,
    reviewCount: 78,
    isFeatured: false,
    relaxMeter: 90,
    difficulty: "Super Easy",
    bn: {
      title: "রাঙ্গামাটি — ডে লং ট্যুর (২ রাত ১ দিন)",
      subtitle:
        "ইভেন্ট ফি ৯৯৯ টাকা (আপ-ডাউন বাস ভাড়া ও গাইড)। অতিরিক্ত ৬০০ টাকা প্যাকেজে (২ বেলা খাবার, রিজার্ভ ট্রলার, এন্ট্রি ও ঘাট ফি) মোট খরচ ১,৬০০ টাকা।",
      destination: "রাঙ্গামাটি সিটি • কাপ্তাই লেক • শুভলং",
      durationLabel: "ডে লং ট্যুর • প্রতি বৃহস্পতিবার রাতে রওনা",
      departureTime: "বৃহস্পতিবার রাত (সায়েদাবাদ)",
      returnTime: "শনিবার সকাল (ঢাকা)",
      difficulty: "খুবই সহজ",
      pickupPoints: ["সায়েদাবাদ, ঢাকা"],
      highlights: [
        "রাঙ্গামাটি সিটি ও কাপ্তাই লেক",
        "লেক ভিউ রেস্টুরেন্ট ও অনির্বাণ নগর পাহাড়",
        "আদিবাসী গ্রাম ও শপিং",
        "শুভলং ঝরনা ২ ও আইকনিক ঝুলন্ত ব্রিজ",
      ],
      includes: ["ঢাকা থেকে আপ-ডাউন বাস ভাড়া", "গাইড ও সার্ভিস চার্জ"],
      excludes: ["অতিরিক্ত ৬০০ টাকা এক্সট্রা প্যাকেজ ইভেন্ট কনফার্ম করলেই যুক্ত হবে"],
      additionalCostLabel:
        "অতিরিক্ত খরচ: ৬০০ টাকা (সব মিলিয়ে মোট ১,৬০০ টাকা)",
      additionalCostItems: [
        "সকালের নাস্তা (ডিম খিচুড়ি)",
        "দুপুরের খাবার (ট্র্যাডিশনাল ফুড)",
        "রিজার্ভ ট্রলার ফি",
        "সকল স্পটের এন্ট্রি ফি ও ঘাট ফি",
      ],
      importantNotes: STANDARD_TERMS_BN,
      itinerary: [
        {
          time: "বৃহস্পতিবার রাত",
          title: "সায়েদাবাদ থেকে যাত্রা",
          description: "প্রতি বৃহস্পতিবার রাতে ঢাকা থেকে রাঙ্গামাটির পথে যাত্রা।",
        },
        {
          time: "শুক্রবার সারা দিন",
          title: "কাপ্তাই লেক ট্রলার ও ৭টি স্পট ভ্রমণ",
          description:
            "কাপ্তাই লেক, অনির্বাণ নগর পাহাড়, শুভলং ঝরনা ২, আদিবাসী গ্রাম ও ঝুলন্ত ব্রিজ ঘুরে রাতে ঢাকায় ফেরা।",
        },
      ],
    },
  },
  {
    id: "tour-bholaganj-day",
    slug: "bholaganj-sada-pathor-day-long-tour",
    title: "Sylhet Bholaganj Sada Pathor Day-Long Tour",
    banglaTitle: "সিলেট ভোলাগঞ্জ (সাদা পাথর) — ডে লং ট্যুর",
    subtitle:
      "Event fee ৳999 (bus + guide) + ৳600 extra package (meals, tea garden entry, Shahjalal Mazar & Bholaganj boat). Total ৳1,600.",
    category: "day-long",
    destination: "Bholaganj, Sada Pathor & Sylhet",
    durationLabel: "Day-Long • Every Thursday Night",
    departureTime: "Thursday Night (Sayedabad)",
    returnTime: "Saturday Morning",
    priceBdt: 999,
    additionalCostBdt: 600,
    totalEstimatedBdt: 1600,
    additionalCostLabel: "Extra Cost: ৳600 (Total ৳1,600 per person)",
    additionalCostItems: [
      "Breakfast (Egg Khichuri) & Lunch (Rice, Dal, Bharta, Chicken)",
      "Tea Garden entry fee",
      "Hazrat Shahjalal (R.) Mazar visit",
      "Bholaganj boat fare",
    ],
    importantNotes: STANDARD_TERMS_EN,
    maxGuests: 44,
    seatsAvailable: 8,
    nextBatchDate: "2026-12-10",
    upcomingDates: ["2026-12-10", "2026-12-17"],
    pickupPoints: ["Sayedabad, Dhaka"],
    coverImage: "/images/tour-ratargul.jpg",
    highlights: [
      "Bholaganj",
      "Sada Pathor",
      "Tea Garden",
      "Hazrat Shahjalal Mazar",
    ],
    includes: ["Round-trip bus fare from Dhaka", "Guide & service charge"],
    excludes: ["Extra ৳600 boat, entry & meal package"],
    itinerary: [
      {
        time: "Thursday Night",
        title: "Departure from Dhaka",
        description: "Overnight bus journey to Sylhet.",
      },
      {
        time: "Friday All Day",
        title: "Sada Pathor, Tea Garden & Mazar",
        description:
          "Morning breakfast, Bholaganj boat ride to Sada Pathor, tea garden walk & Shahjalal Mazar.",
      },
    ],
    leadHostId: "team-foysal",
    rating: 4.95,
    reviewCount: 84,
    isFeatured: false,
    relaxMeter: 92,
    difficulty: "Super Easy",
    bn: {
      title: "সিলেট ভোলাগঞ্জ (সাদা পাথর) — ডে লং ট্যুর",
      subtitle:
        "ইভেন্ট ফি ৯৯৯ টাকা (আপ-ডাউন বাস ও গাইড)। অতিরিক্ত ৬০০ টাকা প্যাকেজে (২ বেলা খাবার, চা-বাগান এন্ট্রি, শাহজালাল মাজার ও ভোলাগঞ্জ নৌকা) মোট ১,৬০০ টাকা।",
      destination: "ভোলাগঞ্জ • সাদা পাথর • চা-বাগান • শাহজালাল মাজার",
      durationLabel: "ডে লং ট্যুর • প্রতি বৃহস্পতিবার রাতে রওনা",
      departureTime: "বৃহস্পতিবার রাত (সায়েদাবাদ)",
      returnTime: "শনিবার সকাল (ঢাকা)",
      difficulty: "খুবই সহজ",
      pickupPoints: ["সায়েদাবাদ, ঢাকা"],
      highlights: [
        "ভোলাগঞ্জ",
        "সাদা পাথর",
        "চা-বাগান",
        "হযরত শাহজালাল (রহ.) মাজার",
      ],
      includes: ["ঢাকা থেকে আপ-ডাউন বাস ভাড়া", "গাইড ও সার্ভিস চার্জ"],
      excludes: [
        "অতিরিক্ত ৬০০ টাকা এক্সট্রা প্যাকেজ (মোট ১,৬০০ টাকা)",
        "বিশেষ ঘোষণা: তেলের সংকট বা স্থানীয় অতিরিক্ত তেল খরচ হলে গেস্টদের বহন করতে হতে পারে",
      ],
      additionalCostLabel:
        "অতিরিক্ত খরচ: ৬০০ টাকা (সব মিলিয়ে মোট ১,৬০০ টাকা)",
      additionalCostItems: [
        "সকালের নাস্তা (ডিম খিচুড়ি)",
        "দুপুরের খাবার (ভাত, ডাল, ভর্তা, মুরগি)",
        "চা-বাগান এন্ট্রি ফি",
        "শাহজালাল মাজার জিয়ারত",
        "ভোলাগঞ্জ নৌকা খরচ",
      ],
      importantNotes: STANDARD_TERMS_BN,
      itinerary: [
        {
          time: "বৃহস্পতিবার রাত",
          title: "ঢাকা থেকে রওনা",
          description: "প্রতি বৃহস্পতিবার রাতে সায়েদাবাদ থেকে সিলেটের পথে যাত্রা।",
        },
        {
          time: "শুক্রবার সারা দিন",
          title: "ভোলাগঞ্জ সাদা পাথর, চা-বাগান ও মাজার",
          description:
            "সাদা পাথর, চা-বাগান ও শাহজালাল মাজার ভ্রমণ শেষে রাতে ঢাকায় ফেরা।",
        },
      ],
    },
  },
  {
    id: "tour-jaflong-day",
    slug: "jaflong-day-long-budget-tour",
    title: "Sylhet Jaflong & Lalakhal Day-Long Tour",
    banglaTitle: "জাফলং ও লালাখাল — ডে লং ট্যুর (২ রাত ১ দিন)",
    subtitle:
      "Event fee ৳999 (bus + breakfast + lunch) + ৳600 extra (guide, Lalakhal boat & entry, tea garden entry). Total ৳1,600.",
    category: "day-long",
    destination: "Jaflong Zero Point, Lalakhal & Sylhet",
    durationLabel: "Day-Long • Every Thursday Night",
    departureTime: "Thursday Night (Sayedabad)",
    returnTime: "Saturday 5:00 AM",
    priceBdt: 999,
    additionalCostBdt: 600,
    totalEstimatedBdt: 1600,
    additionalCostLabel: "Extra Cost: ৳600 (Total ৳1,600 per person)",
    additionalCostItems: [
      "Guide cost",
      "Lalakhal entry fee & boat fare",
      "Tea garden entry fee",
    ],
    bookingMoneyNote: "Booking Money: ৳700 (Non-refundable)",
    importantNotes: STANDARD_TERMS_EN,
    maxGuests: 44,
    seatsAvailable: 10,
    nextBatchDate: "2026-12-17",
    upcomingDates: ["2026-12-17", "2026-12-24"],
    pickupPoints: ["Sayedabad, Dhaka"],
    coverImage: "/images/tour-sreemangal.jpg",
    highlights: [
      "Sylhet & Tea Garden",
      "Shah Paran Mazar",
      "Jaflong Zero Point",
      "Lalakhal",
    ],
    includes: [
      "Round-trip bus fare from Dhaka",
      "Breakfast (Egg Khichuri)",
      "Lunch (Rice, Dal, Bharta, Chicken)",
    ],
    excludes: ["Extra ৳600 guide, Lalakhal boat & entry fees"],
    itinerary: [
      {
        time: "Thursday Night",
        title: "Reserve Bus from Dhaka",
        description: "Depart Thursday night for Sylhet.",
      },
      {
        time: "Friday All Day",
        title: "Breakfast, Tea Garden, Jaflong, Lalakhal & Mazar",
        description:
          "Visit all 5 highlights, return to Sylhet city, and depart overnight.",
      },
      {
        time: "Saturday 5:00 AM",
        title: "Arrive in Dhaka",
        description: "Reach Dhaka around 5:00 AM InshaAllah.",
      },
    ],
    leadHostId: "team-asif",
    rating: 4.93,
    reviewCount: 69,
    isFeatured: false,
    relaxMeter: 89,
    difficulty: "Super Easy",
    bn: {
      title: "জাফলং ও লালাখাল — ডে লং ট্যুর (২ রাত ১ দিন)",
      subtitle:
        "ইভেন্ট ফি ৯৯৯ টাকা (আপ-ডাউন বাস, সকালের ডিম খিচুড়ি ও দুপুরের খাবার)। সাথে ৬০০ টাকা এক্সট্রা খরচ (গাইড, লালাখাল বোট ও এন্ট্রি, চা-বাগান) সহ মোট ১,৬০০ টাকা।",
      destination: "সিলেট • চা-বাগান • শাহপরাণ মাজার • জাফলং • লালাখাল",
      durationLabel: "ডে লং ট্যুর • প্রতি বৃহস্পতিবার রাতে রওনা",
      departureTime: "বৃহস্পতিবার রাত (সায়েদাবাদ)",
      returnTime: "শনিবার ভোর ৫:০০ (ঢাকা)",
      difficulty: "খুবই সহজ",
      pickupPoints: ["সায়েদাবাদ, ঢাকা"],
      highlights: [
        "সিলেট ও চা-বাগান",
        "হযরত শাহপরাণ (রহ.) মাজার",
        "জাফলং জিরো পয়েন্ট",
        "লালাখালের নীল জলরাশি",
      ],
      includes: [
        "ঢাকা থেকে আপ-ডাউন বাস ভাড়া",
        "সকালের খাবার (ডিম খিচুড়ি)",
        "দুপুরের খাবার (ভাত, ডাল, ভর্তা, মুরগি)",
      ],
      excludes: ["ইভেন্টের বাইরের কোনো ব্যক্তিগত খরচ"],
      additionalCostLabel:
        "অতিরিক্ত খরচ: ৬০০ টাকা (সব মিলিয়ে মোট ১,৬০০ টাকা)",
      additionalCostItems: [
        "গাইড খরচ",
        "লালাখাল এন্ট্রি ফি",
        "লালাখাল নৌকা খরচ",
        "চা-বাগান এন্ট্রি ফি",
      ],
      bookingMoneyNote: "বুকিং মানি: ৭০০ টাকা (অফেরতযোগ্য)",
      importantNotes: STANDARD_TERMS_BN,
      itinerary: [
        {
          time: "বৃহস্পতিবার রাত",
          title: "ঢাকা থেকে রিজার্ভ বাসে রওনা",
          description:
            "বৃহস্পতিবার রাতে ঢাকা থেকে সিলেটের উদ্দেশ্যে আমাদের রিজার্ভ বাস রওনা দেবে।",
        },
        {
          time: "শুক্রবার সারা দিন",
          title: "চা-বাগান, জাফলং, লালাখাল ও মাজার",
          description:
            "সকালে রেস্টুরেন্টে ব্রেকফাস্ট করে একে একে চা-বাগান, জাফলং জিরো পয়েন্ট, লালাখাল ও মাজার ঘুরে রাতে ঢাকার বাস।",
        },
        {
          time: "শনিবার ভোর ৫:০০",
          title: "ঢাকায় ফেরা",
          description: "শনিবার সকাল ৫টায় ঢাকায় থাকবো ইনশাআল্লাহ।",
        },
      ],
    },
  },
  {
    id: "tour-sitakunda-day",
    slug: "sitakunda-day-long-budget-tour",
    title: "Sitakunda Hills & Guliakhali Day-Long Tour",
    banglaTitle: "সীতাকুণ্ড — ডে লং ট্যুর (২ রাত ১ দিন)",
    subtitle:
      "৳999 Sayedabad departure budget day-long escape covering Sitakunda waterfall trail & Guliakhali Beach.",
    category: "day-long",
    destination: "Sitakunda, Chattogram",
    durationLabel: "Day-Long • Every Thursday Night",
    departureTime: "Thursday Night (Sayedabad)",
    returnTime: "Saturday Morning",
    priceBdt: 999,
    additionalCostLabel:
      "Extra Local & Personal Expenses (Not included in ৳999 bus event fee)",
    additionalCostItems: [
      "Personal meals (breakfast, lunch & evening snacks)",
      "Local CNG / battery van & eco-park / waterfall entry fee",
    ],
    bookingMoneyNote:
      "Confirm seat by paying booking money in advance to listed Admin/BRAC Bank account",
    importantNotes: STANDARD_TERMS_EN,
    maxGuests: 40,
    seatsAvailable: 12,
    nextBatchDate: "2026-12-10",
    upcomingDates: ["2026-12-10", "2026-12-17"],
    pickupPoints: ["Sayedabad, Dhaka"],
    coverImage: "/images/tour-sonargaon.jpg",
    highlights: [
      "Sitakunda waterfall & hill trail",
      "Chandranath / Eco-Park viewpoint walk",
      "Guliakhali Sea Beach sunset",
      "Budget ৳999 Sayedabad group package",
    ],
    includes: [
      "Sayedabad round-trip bus fare (Non-AC chair coach)",
      "Admin / Moderator group coordination & trek guidance",
    ],
    excludes: [
      "Personal meals & drinking water",
      "Local CNG / auto transfers & eco-park entry fees",
      "Any personal expenses outside the group bus",
    ],
    itinerary: [
      {
        time: "Thursday Night",
        title: "Sayedabad Departure",
        description:
          "Overnight reserve/group bus departs Sayedabad, Dhaka for Sitakunda.",
      },
      {
        time: "Friday All Day",
        title: "Waterfall Trail & Guliakhali Sunset",
        description:
          "Reach Sitakunda in the morning, explore the hill waterfall trail, and enjoy sunset at Guliakhali Sea Beach before night return.",
      },
      {
        time: "Saturday Morning",
        title: "Return to Dhaka",
        description: "Arrive back in Dhaka Saturday morning InshaAllah.",
      },
    ],
    leadHostId: "team-foysal",
    rating: 4.93,
    reviewCount: 112,
    isFeatured: false,
    relaxMeter: 84,
    difficulty: "Easy",
    bn: {
      title: "সীতাকুণ্ড — ডে লং ট্যুর (২ রাত ১ দিন)",
      subtitle:
        "সায়েদাবাদ থেকে মাত্র ৳৯৯৯ টাকায় সীতাকুণ্ড ঝর্ণা ট্রেইল ও গুলিয়াখালী বিচের জনপ্রিয় ডে লং বাজেট ট্যুর (আপ-ডাউন বাস অন্তর্ভুক্ত; খাবার ও লোকাল খরচ আলাদা)।",
      destination: "সীতাকুণ্ড • গুলিয়াখালী বিচ",
      durationLabel: "ডে লং ট্যুর • প্রতি বৃহস্পতিবার রাতে রওনা",
      departureTime: "বৃহস্পতিবার রাত (সায়েদাবাদ)",
      returnTime: "শনিবার সকাল (ঢাকা)",
      difficulty: "সহজ",
      pickupPoints: ["সায়েদাবাদ, ঢাকা"],
      highlights: [
        "সীতাকুণ্ড ঝর্ণা ও পাহাড়ি ট্রেইল",
        "সবুজ পাহাড় ও ইকো-পার্ক ভিউপয়েন্ট",
        "গুলিয়াখালী সবুজ সি বিচে সূর্যাস্ত",
        "মাত্র ৳৯৯৯ টাকায় সায়েদাবাদ থেকে বাজেট ডে লং ট্যুর",
      ],
      includes: [
        "সায়েদাবাদ থেকে আপ-ডাউন বাস ভাড়া (নন-এসি চেয়ার কোচ)",
        "হোস্ট, এডমিন ও মডারেটর সার্বক্ষণিক সমন্বয়",
      ],
      excludes: [
        "সকাল, দুপুর ও রাতের ব্যক্তিগত খাবার",
        "লোকাল সিএনজি/অটো ভাড়া ও স্পট এন্ট্রি ফি",
        "প্যাকেজের বাইরের যেকোনো ব্যক্তিগত খরচ",
      ],
      additionalCostLabel:
        "ইভেন্ট ফি ৯৯৯ টাকার বাইরের অতিরিক্ত খরচ (নিজের/লোকাল শেয়ারিং)",
      additionalCostItems: [
        "ব্যক্তিগত সকাল ও দুপুরের খাবার এবং পানি",
        "লোকাল সিএনজি ভাড়া ও ইকো-পার্ক/ঝর্ণা এন্ট্রি ফি",
      ],
      bookingMoneyNote:
        "বুকিং কনফার্ম করতে আসন অনুযায়ী অগ্রিম বুকিং মানি বিকাশ/নগদ বা ব্র্যাক ব্যাংকে পরিশোধ করুন",
      importantNotes: STANDARD_TERMS_BN,
      itinerary: [
        {
          time: "বৃহস্পতিবার রাত",
          title: "সায়েদাবাদ থেকে রওনা",
          description: "রাতে সায়েদাবাদ থেকে সীতাকুণ্ডের উদ্দেশ্যে যাত্রা।",
        },
        {
          time: "শুক্রবার সারা দিন",
          title: "ঝর্ণা ও গুলিয়াখালী বিচ",
          description:
            "ভোরে সীতাকুণ্ড পৌঁছে ট্রেইল ও ঝর্ণা ঘুরে বিকালে গুলিয়াখালী বিচে সূর্যাস্ত দেখে রাতে ঢাকার উদ্দেশ্যে রওনা।",
        },
        {
          time: "শনিবার সকাল",
          title: "ঢাকায় ফেরা",
          description: "শনিবার ভোরে সায়েদাবাদে পৌঁছাবো ইনশাআল্লাহ।",
        },
      ],
    },
  },
  {
    id: "tour-sundarbans-day",
    slug: "sundarbans-day-long-budget-tour",
    title: "Sundarbans Karamjal Day-Long Tour",
    banglaTitle: "সুন্দরবন — ডে লং ট্যুর (২ রাত ১ দিন)",
    subtitle:
      "৳999 budget day-long escape from Sayedabad to Mongla & Karamjal mangrove boardwalk.",
    category: "day-long",
    destination: "Sundarbans (Karamjal)",
    durationLabel: "Day-Long • Every Thursday Night",
    departureTime: "Thursday Night (Sayedabad)",
    returnTime: "Saturday Morning",
    priceBdt: 999,
    additionalCostLabel:
      "Extra Local & Personal Expenses (Not included in ৳999 bus event fee)",
    additionalCostItems: [
      "Karamjal / Forest Department entry fee",
      "Local Pashur River trawler/boat crossing share",
      "Personal breakfast, lunch & snacks",
    ],
    bookingMoneyNote:
      "Confirm seat in advance with our Admin team via Bkash/Nagad or BRAC Bank PLC",
    importantNotes: STANDARD_TERMS_EN,
    maxGuests: 35,
    seatsAvailable: 7,
    nextBatchDate: "2026-12-17",
    upcomingDates: ["2026-12-17", "2026-12-24"],
    pickupPoints: ["Sayedabad, Dhaka"],
    coverImage: "/images/tour-mawa-padma.jpg",
    highlights: [
      "Pashur River boat ride",
      "Karamjal mangrove boardwalk & watchtower",
      "Crocodile & deer breeding center view",
      "৳999 Sayedabad expressway departure",
    ],
    includes: [
      "Sayedabad – Mongla round-trip bus transport",
      "Moderator group support & route guidance",
    ],
    excludes: [
      "Forest entry fee & local river boat fare",
      "Personal breakfast, lunch & drinks",
      "Any personal expenses outside transport",
    ],
    itinerary: [
      {
        time: "Thursday Night",
        title: "Sayedabad Departure",
        description: "Depart Thursday night via Padma Expressway toward Mongla.",
      },
      {
        time: "Friday All Day",
        title: "Karamjal Mangrove Exploration",
        description:
          "Cruise Pashur River to Karamjal eco-spot, walk the mangrove trail & depart for Dhaka at night.",
      },
      {
        time: "Saturday Morning",
        title: "Return to Dhaka",
        description: "Reach Sayedabad Saturday morning InshaAllah.",
      },
    ],
    leadHostId: "team-shahadat",
    rating: 4.92,
    reviewCount: 74,
    isFeatured: false,
    relaxMeter: 91,
    difficulty: "Super Easy",
    bn: {
      title: "সুন্দরবন — ডে লং ট্যুর (২ রাত ১ দিন)",
      subtitle:
        "সায়েদাবাদ থেকে মাত্র ৳৯৯৯ টাকায় মোংলা ও সুন্দরবনের করমজল ম্যানগ্রোভ বনাঞ্চলে ডে লং বাজেট ট্যুর (আপ-ডাউন বাস অন্তর্ভুক্ত; বোট, এন্ট্রি ও খাবার আলাদা)।",
      destination: "সুন্দরবন (মোংলা • করমজল)",
      durationLabel: "ডে লং ট্যুর • প্রতি বৃহস্পতিবার রাতে রওনা",
      departureTime: "বৃহস্পতিবার রাত (সায়েদাবাদ)",
      returnTime: "শনিবার সকাল (ঢাকা)",
      difficulty: "খুবই সহজ",
      pickupPoints: ["সায়েদাবাদ, ঢাকা"],
      highlights: [
        "পশুর নদীতে নৌকা ভ্রমণ",
        "করমজল ম্যানগ্রোভ কাঠের ট্রেইল ও ওয়াচ টাওয়ার",
        "হরিণ ও কুমির প্রজনন কেন্দ্র দর্শন",
        "মাত্র ৳৯৯৯ টাকায় সায়েদাবাদ থেকে ডে লং প্যাকেজ",
      ],
      includes: [
        "সায়েদাবাদ – মোংলা আপ-ডাউন বাস পরিবহন",
        "অভিজ্ঞ মডারেটর সমন্বয় ও গাইডেন্স",
      ],
      excludes: [
        "বনবিভাগ এন্ট্রি ফি ও লোকাল ট্রলার ভাড়া",
        "সকাল ও দুপুরের ব্যক্তিগত খাবার",
        "ইভেন্টের বাইরের যেকোনো ব্যক্তিগত খরচ",
      ],
      additionalCostLabel:
        "ইভেন্ট ফি ৯৯৯ টাকার বাইরের অতিরিক্ত খরচ (নিজের/গ্রুপ শেয়ারিং)",
      additionalCostItems: [
        "বনবিভাগ / করমজল স্পট এন্ট্রি ফি",
        "পশুর নদী পারাপার লোকাল ট্রলার ভাড়া",
        "সকাল, দুপুর ও সন্ধ্যার ব্যক্তিগত খাবার",
      ],
      bookingMoneyNote:
        "বুকিং কনফার্ম করতে আমাদের এডমিন টিমের সাথে কথা বলে অগ্রিম বুকিং মানি পরিশোধ করুন",
      importantNotes: STANDARD_TERMS_BN,
      itinerary: [
        {
          time: "বৃহস্পতিবার রাত",
          title: "সায়েদাবাদ থেকে রওনা",
          description: "রাতে সায়েদাবাদ থেকে পদ্মা সেতু হয়ে মোংলার উদ্দেশ্যে যাত্রা।",
        },
        {
          time: "শুক্রবার সারা দিন",
          title: "করমজল ম্যানগ্রোভ ভ্রমণ",
          description:
            "পশুর নদী পার হয়ে করমজল ওয়াচ টাওয়ার ও ট্রেইল ঘুরে রাতে ঢাকার উদ্দেশ্যে রওনা।",
        },
        {
          time: "শনিবার সকাল",
          title: "ঢাকায় ফেরা",
          description: "শনিবার সকালে ঢাকায় পৌঁছাবো ইনশাআল্লাহ।",
        },
      ],
    },
  },
  {
    id: "tour-marayong-full-relax",
    slug: "marayong-tong-thanchi-dim-pahar-coxs-bazar",
    title: "Marayong Tong + Thanchi + Tumatungi + Dim Pahar + Cox's Bazar",
    banglaTitle: "মারায়ংতং + থানচি + তুমাতুঙ্গী + ডিম পাহাড় + কক্সবাজার",
    subtitle:
      "3N/2D Relax Tour (Event fee ৳2,700 + Dhaka bus fare ৳1,000 = ৳3,700). Includes Chander Gari, tent stay & BBQ!",
    category: "relax",
    destination: "Thanchi, Tumatungi, Dim Pahar, Marayong Tong & Cox's Bazar",
    durationLabel: "Relax Tour • 3 Nights / 2 Days",
    departureTime: "Thursday Night",
    returnTime: "Sunday Morning",
    priceBdt: 2700,
    additionalCostBdt: 1000,
    totalEstimatedBdt: 3700,
    additionalCostLabel:
      "Dhaka Bus Fare Add-on: ৳1,000 (Total ৳3,700 from Dhaka)",
    additionalCostItems: ["Round-trip Dhaka bus fare: ৳1,000"],
    bookingMoneyNote: "Booking Money: ৳1,500 (Non-refundable)",
    importantNotes: STANDARD_TERMS_EN,
    maxGuests: 24,
    seatsAvailable: 5,
    nextBatchDate: "2026-12-10",
    upcomingDates: ["2026-12-10", "2026-12-17"],
    pickupPoints: ["Sayedabad, Dhaka"],
    coverImage: "/images/tour-sajek-valley.jpg",
    highlights: [
      "Bandarban Alikadam & Tumatungi",
      "Thanchi, Dim Pahar, Tazingdong & Keokradong View Points",
      "Shilbunia Waterfall & Marayong Tong Hill Camping",
      "Cox's Bazar (Shutki Market, Kolatoli, Laboni & Sugandha Beach)",
    ],
    includes: [
      "Breakfast at Alikadam & lunch",
      "Chander Gari (1:12) for Alikadam–Dim Pahar–Tumatungi–Thanchi",
      "2L water bottle, hill meal carrying, tent (1:4), evening snacks & night BBQ",
      "Alikadam–Chakaria–Cox's Bazar transfer & guide cost",
    ],
    excludes: ["Dhaka–Alikadam–Dhaka bus fare (৳1,000 extra)"],
    itinerary: [
      {
        time: "Day 0 • Thursday Night",
        title: "Depart Dhaka for Alikadam",
        description: "Overnight reserve bus from Sayedabad.",
      },
      {
        time: "Day 1",
        title: "Tumatungi, Dim Pahar, Thanchi & Marayong Tong Camping",
        description:
          "Breakfast at Alikadam, Chander Gari sightseeing across Dim Pahar & Thanchi, Shilbunia waterfall & night BBQ tent camp.",
      },
      {
        time: "Day 2",
        title: "Cloud Sunrise & Cox's Bazar Beaches",
        description:
          "Morning sunrise from Marayong Tong, travel to Cox's Bazar beaches & return to Dhaka overnight.",
      },
    ],
    leadHostId: "team-tarek",
    rating: 4.97,
    reviewCount: 64,
    isFeatured: true,
    relaxMeter: 92,
    difficulty: "Easy",
    bn: {
      title: "মারায়ংতং → থানচি → তুমাতুঙ্গী → ডিম পাহাড় → কক্সবাজার",
      subtitle:
        "৩ রাত ২ দিনের রিলাক্স কম্বো! ইভেন্ট ফি ২,৭০০ টাকা। ঢাকা থেকে যুক্ত হলে বাস ভাড়া ১,০০০ টাকা যোগ হয়ে মোট ৩,৭০০ টাকা।",
      destination: "আলীকদম • তুমাতুঙ্গী • থানচি • ডিম পাহাড় • মারায়ংতং • কক্সবাজার",
      durationLabel: "রিলাক্স ট্যুর • ৩ রাত ২ দিন (প্রতি বৃহস্পতিবার)",
      departureTime: "বৃহস্পতিবার রাত (সায়েদাবাদ)",
      returnTime: "রবিবার সকাল (ঢাকা)",
      difficulty: "সহজ",
      pickupPoints: ["সায়েদাবাদ, ঢাকা"],
      highlights: [
        "বান্দরবান আলীকদম, তুমাতুঙ্গী ও থানচি",
        "ডিম পাহাড়, তাজিংডং ও কেওক্রাডং ভিউ পয়েন্ট",
        "শিলবুনিয়া ঝরনা ও মারায়ন তং পাহাড় (তাবু ক্যাম্পিং)",
        "কক্সবাজার, শুঁটকি মার্কেট, কলাতলী, লাবণী ও সুগন্ধা বিচ",
      ],
      includes: [
        "আলীকদমে সকালের নাস্তা ও মনোরম পরিবেশে দুপুরের খাবার",
        "আলীকদম থেকে ডিম পাহাড় + তুমাতুঙ্গী + থানচি ঘোরার চান্দের গাড়ি (১:১২)",
        "২ লিটার পানির বোতল (রাতের জন্য) ও পাহাড়ে খাবার উঠানোর খরচ",
        "তাবু খরচ (১:৪), সন্ধ্যায় মুড়ি-চানাচুর ও রাতের বারবিকিউ পার্টি",
        "আলীকদম–চকরিয়া–কক্সবাজার ট্রান্সপোর্ট ও গাইড খরচ",
      ],
      excludes: ["ঢাকা থেকে আসা-যাওয়া বাস ভাড়া (অতিরিক্ত ১,০০০ টাকা যোগ হবে)"],
      additionalCostLabel:
        "ঢাকা থেকে বাস ভাড়া: অতিরিক্ত ১,০০০ টাকা (মোট ৩,৭০০ টাকা)",
      additionalCostItems: ["ঢাকা থেকে যাওয়া-আসা বাস ভাড়া: ১,০০০ টাকা"],
      bookingMoneyNote: "বুকিং মানি: ১,৫০০ টাকা (অফেরতযোগ্য)",
      importantNotes: STANDARD_TERMS_BN,
      itinerary: [
        {
          time: "ডে ০ • বৃহস্পতিবার রাত",
          title: "সায়েদাবাদ থেকে আলীকদমের উদ্দেশ্যে রওনা",
          description: "প্রতি বৃহস্পতিবার রাতে ঢাকা থেকে যাত্রা।",
        },
        {
          time: "ডে ১",
          title: "ডিম পাহাড়, তুমাতুঙ্গী, থানচি ও মারায়ংতং ক্যাম্পিং",
          description:
            "আলীকদমে নাস্তা করে চান্দের গাড়িতে ডিম পাহাড়, তুমাতুঙ্গী ও থানচি ঘুরে মারায়ংতং পাহাড়ে তাবু ক্যাম্পিং ও রাতের BBQ পার্টি।",
        },
        {
          time: "ডে ২",
          title: "সূর্যোদয় ও কক্সবাজার বিচ ভ্রমণ",
          description:
            "ভোরে মেঘের সূর্যোদয় দেখে কক্সবাজারের কলাতলী, লাবণী ও সুগন্ধা বিচ ঘুরে রাতে ঢাকায় ফেরা।",
        },
      ],
    },
  },
  {
    id: "tour-marayong-coxs-relax",
    slug: "marayong-tong-pahar-coxs-bazar-relax",
    title: "Marayong Tong Pahar → Cox's Bazar Relax Tour",
    banglaTitle: "মারায়ন তং পাহাড় → কক্সবাজার (৩ রাত ২ দিন)",
    subtitle:
      "Event fee ৳1,900 (meals, BBQ, tent 1:4, water, local transport & guide) + ৳1,000 Dhaka bus fare = ৳2,900 total!",
    category: "relax",
    destination: "Alikadam, Shilbunia, Marayong Tong & Cox's Bazar",
    durationLabel: "Relax Tour • 3 Nights / 2 Days",
    departureTime: "Thursday 9:00 PM",
    returnTime: "Sunday 5:00 AM",
    priceBdt: 1900,
    additionalCostBdt: 1000,
    totalEstimatedBdt: 2900,
    additionalCostLabel:
      "Dhaka Bus Fare Add-on: ৳1,000 (Total ৳2,900 per person)",
    additionalCostItems: [
      "Round-trip bus fare from Dhaka: ৳1,000",
      "Saturday meals & sightseeing in Cox's Bazar (personal)",
    ],
    bookingMoneyNote:
      "Confirm seat in advance with our Admin team via Bkash/Nagad or BRAC Bank PLC",
    importantNotes: STANDARD_TERMS_EN,
    maxGuests: 24,
    seatsAvailable: 9,
    nextBatchDate: "2026-12-10",
    upcomingDates: ["2026-12-10", "2026-12-17"],
    pickupPoints: ["Sayedabad, Dhaka"],
    coverImage: "/images/tour-gazipur-resort.jpg",
    highlights: [
      "Bandarban Alikadam & Shilbunia Waterfall",
      "Marayong Tong Hill Overnight Tent Stay & BBQ",
      "Cox's Bazar, Laboni & Sugandha Beach",
    ],
    includes: [
      "Day 1 Breakfast at Alikadam, Lunch & Day 2 Breakfast",
      "Evening Jhalmuri/Chanachur, 2L water & Night BBQ Party",
      "Sharing tent (3–4 persons) & hill meal carrying",
      "Alikadam–Chakaria–Cox's Bazar transport & guide cost",
    ],
    excludes: [
      "Dhaka round-trip bus fare (৳1,000 extra)",
      "Saturday personal meals in Cox's Bazar",
    ],
    itinerary: [
      {
        time: "Day 0 • 9:00 PM",
        title: "Depart Dhaka for Alikadam",
        description: "Reserve bus leaves Dhaka Thursday 9 PM.",
      },
      {
        time: "Day 1",
        title: "Shilbunia Waterfall & Marayong Tong Camping",
        description:
          "Morning breakfast at Chakaria/Alikadam, visit Shilbunia waterfall, trek up Marayong Tong for tent camp & BBQ.",
      },
      {
        time: "Day 2 & 3",
        title: "Sunrise, Cox's Bazar & Morning Return",
        description:
          "Watch sunrise, ride down to Cox's Bazar for the day, depart 9 PM & reach Dhaka 5 AM.",
      },
    ],
    leadHostId: "team-asif",
    rating: 4.95,
    reviewCount: 58,
    isFeatured: true,
    relaxMeter: 93,
    difficulty: "Easy",
    bn: {
      title: "মারায়ন তং পাহাড় → কক্সবাজার (৩ রাত ২ দিন)",
      subtitle:
        "১,৯০০ টাকা ইভেন্ট ফি (সকালের নাস্তা, দুপুরের খাবার, রাতের BBQ, পরদিন নাস্তা, মুড়ি-চানাচুর, ২ লিটার পানি, তাবু ও লোকাল গাড়ি)। ঢাকা থেকে বাস ভাড়া অতিরিক্ত ১,০০০ টাকা (মোট ২,৯০০ টাকা)।",
      destination: "আলীকদম • শিলবুনিয়া ঝরনা • মারায়ন তং • কক্সবাজার",
      durationLabel: "রিলাক্স ট্যুর • ৩ রাত ২ দিন (প্রতি বৃহস্পতিবার রাত)",
      departureTime: "বৃহস্পতিবার রাত ৯:০০ (ঢাকা)",
      returnTime: "রবিবার ভোর ৫:০০ (ঢাকা)",
      difficulty: "সহজ",
      pickupPoints: ["সায়েদাবাদ, ঢাকা"],
      highlights: [
        "বান্দরবান আলীকদম",
        "শিলবুনিয়া ঝরনা",
        "মারায়ন তং পাহাড়ে তাবুতে রাত্রিযাপন ও মেঘ দর্শন",
        "কক্সবাজার, লাবণী বিচ ও সুগন্ধা বিচ",
      ],
      includes: [
        "আলীকদমে সকালের নাস্তা ও মনোরম পরিবেশে দুপুরের খাবার",
        "রাতে বারবিকিউ (BBQ) পার্টি ও পরদিন সকালের নাস্তা",
        "সন্ধ্যায় মুড়ি-চানাচুর ও ২ লিটার পানির বোতল",
        "থাকার জন্য শেয়ারিং তাবু (৩/৪ জন) ও পাহাড়ে খাবার উঠানোর খরচ",
        "আলীকদম টু চকরিয়া ও চকরিয়া টু কক্সবাজার গাড়ি ভাড়া ও গাইড খরচ",
      ],
      excludes: [
        "ঢাকা থেকে আসা-যাওয়ার বাস ভাড়া অতিরিক্ত ১,০০০ টাকা (মোট ২,৯০০ টাকা)",
        "শনিবার কক্সবাজারে সারাদিন ঘোরাফেরা ও খাওয়া-দাওয়া নিজ খরচে",
      ],
      additionalCostLabel:
        "ঢাকা থেকে বাস ভাড়া: অতিরিক্ত ১,০০০ টাকা (সব মিলিয়ে মোট ২,৯০০ টাকা)",
      additionalCostItems: [
        "ঢাকা থেকে আসা-যাওয়ার বাস ভাড়া: ১,০০০ টাকা",
        "শনিবার কক্সবাজারে সারা দিন খাওয়া ও ঘোরাঘুরি (নিজ খরচে)",
      ],
      bookingMoneyNote:
        "বুকিং নিশ্চিত করতে আসিফ/শাহাদাত/ফয়সালের সাথে কথা বলে অগ্রিম বুকিং মানি পরিশোধ করুন",
      importantNotes: STANDARD_TERMS_BN,
      itinerary: [
        {
          time: "ডে ০ • রাত ৯:০০",
          title: "ঢাকা থেকে আলীকদমের উদ্দেশ্যে রওনা",
          description:
            "ঢাকা থেকে রাত ৯টায় আলীকদমের উদ্দেশ্যে আমাদের রিজার্ভ বাস রওনা দেবে।",
        },
        {
          time: "ডে ১",
          title: "শিলবুনিয়া ঝরনা ও মারায়ং তং ক্যাম্পিং",
          description:
            "সকালে চকরিয়া পৌঁছে নাস্তা করে আলীকদমে শিলবুনিয়া ঝরনা দেখে দুপুরে খেয়ে মারায়ং তং ক্যাম্পিং, রাতের বারবিকিউ ও তাবুতে ঘুম।",
        },
        {
          time: "ডে ২ ও ডে ৩",
          title: "সূর্যোদয়, কক্সবাজার ও ভোর ৫টায় ঢাকা",
          description:
            "ভোরে সূর্যোদয় দেখে নাস্তা সেরে কক্সবাজারে সারা দিন ঘুরে রাত ৯টায় ঢাকা রওনা এবং পরদিন ভোর ৫টায় ঢাকায় ফেরা।",
        },
      ],
    },
  },
  {
    id: "tour-mirinja-coxs-relax",
    slug: "mirinja-valley-coxs-bazar-relax",
    title: "Mirinja Valley → Cox's Bazar Relax Tour",
    banglaTitle: "মিরিঞ্জা ভ্যালি → কক্সবাজার (৩ রাত ২ দিন)",
    subtitle:
      "Event fee ৳1,900 (meals, BBQ, tent/jhumghor, water, local transport & guide) + ৳1,000 Dhaka bus fare = ৳2,900 total!",
    category: "relax",
    destination: "Mirinja Valley (Lama), Jhumghor & Cox's Bazar",
    durationLabel: "Relax Tour • 3 Nights / 2 Days",
    departureTime: "Thursday 9:00 PM",
    returnTime: "Sunday 5:00 AM",
    priceBdt: 1900,
    additionalCostBdt: 1000,
    totalEstimatedBdt: 2900,
    additionalCostLabel:
      "Dhaka Bus Fare Add-on: ৳1,000 (Total ৳2,900 per person)",
    additionalCostItems: [
      "Round-trip bus fare from Dhaka: ৳1,000",
      "Saturday meals & sightseeing in Cox's Bazar (personal)",
    ],
    bookingMoneyNote:
      "Confirm seat in advance with our Admin team via Bkash/Nagad or BRAC Bank PLC",
    importantNotes: STANDARD_TERMS_EN,
    maxGuests: 24,
    seatsAvailable: 10,
    nextBatchDate: "2026-12-10",
    upcomingDates: ["2026-12-10", "2026-12-17"],
    pickupPoints: ["Sayedabad, Dhaka"],
    coverImage: "/images/tour-sreemangal.jpg",
    highlights: [
      "Mirinja Valley & Jhumghor",
      "Hilltop cloud camping",
      "Cox's Bazar, Laboni & Sugandha Beach",
    ],
    includes: [
      "Breakfast at Chakaria, Lunch & Next-Day Breakfast",
      "Evening Jhalmuri, 2L water & Night BBQ Party",
      "Sharing tent (3–4 persons) or Jhumghor stay",
      "Bandarban–Chakaria–Cox's Bazar transport & guide",
    ],
    excludes: [
      "Dhaka round-trip bus fare (৳1,000 extra)",
      "Saturday Cox's Bazar personal food",
    ],
    itinerary: [
      {
        time: "Day 0 • 9:00 PM",
        title: "Depart Dhaka for Alikadam",
        description: "Reserve coach departs Dhaka 9 PM.",
      },
      {
        time: "Day 1",
        title: "Mirinja Valley Trek & Camping",
        description:
          "Chakaria breakfast, head to Mirinja Valley, BBQ party & tent night.",
      },
      {
        time: "Day 2 & 3",
        title: "Sunrise, Cox's Bazar & Dhaka Arrival",
        description:
          "Morning sunrise, Cox's Bazar beach chill until 9 PM & reach Dhaka 5 AM.",
      },
    ],
    leadHostId: "team-shahadat",
    rating: 4.94,
    reviewCount: 49,
    isFeatured: false,
    relaxMeter: 95,
    difficulty: "Super Easy",
    bn: {
      title: "মিরিঞ্জা ভ্যালি → কক্সবাজার (৩ রাত ২ দিন)",
      subtitle:
        "১,৯০০ টাকা ইভেন্ট ফি (সকালের নাস্তা, দুপুরের খাবার, রাতের BBQ, পরদিন নাস্তা, ঝালমুড়ি, ২ লিটার পানি, তাবু/ঝুমঘর ও গাড়ি)। ঢাকা থেকে বাস ভাড়া অতিরিক্ত ১,০০০ টাকা (মোট ২,৯০০ টাকা)।",
      destination: "মিরিঞ্জা ভ্যালি • ঝুমঘর • কক্সবাজার",
      durationLabel: "রিলাক্স ট্যুর • ৩ রাত ২ দিন (প্রতি বৃহস্পতিবার রাত)",
      departureTime: "বৃহস্পতিবার রাত ৯:০০ (ঢাকা)",
      returnTime: "রবিবার ভোর ৫:০০ (ঢাকা)",
      difficulty: "খুবই সহজ",
      pickupPoints: ["সায়েদাবাদ, ঢাকা"],
      highlights: [
        "মিরিঞ্জা ভ্যালি ও ঝুমঘর",
        "পাহাড়ে ঘুরে বেড়ানো ও মেঘ দেখা",
        "কক্সবাজার, লাবণী বিচ ও সুগন্ধা বিচ",
      ],
      includes: [
        "চকরিয়াতে সকালের নাস্তা ও মনোরম পরিবেশে দুপুরের খাবার",
        "রাতে বারবিকিউ পার্টি ও পরদিন সকালের নাস্তা",
        "সন্ধ্যায় ঝালমুড়ি/মুড়ি-চানাচুর ও ২ লিটার পানির বোতল",
        "থাকার জন্য শেয়ারিং তাবু (৩/৪ জন) বা ঝুমঘর ও পাহাড়ে খাবার উঠানোর খরচ",
        "বান্দরবান / আলীকদম – চকরিয়া – কক্সবাজার ট্রান্সপোর্ট ও গাইড খরচ",
      ],
      excludes: [
        "ঢাকা থেকে আসা-যাওয়ার বাস ভাড়া অতিরিক্ত ১,০০০ টাকা (মোট ২,৯০০ টাকা)",
        "শনিবার কক্সবাজারে ঘোরাফেরা ও খাওয়া-দাওয়া নিজ খরচে",
      ],
      additionalCostLabel:
        "ঢাকা থেকে বাস ভাড়া: অতিরিক্ত ১,০০০ টাকা (সব মিলিয়ে মোট ২,৯০০ টাকা)",
      additionalCostItems: [
        "ঢাকা থেকে আসা-যাওয়ার বাস ভাড়া: ১,০০০ টাকা",
        "শনিবার কক্সবাজারে সারা দিন খাওয়া ও ঘোরাঘুরি (নিজ খরচে)",
      ],
      bookingMoneyNote:
        "বুকিং নিশ্চিত করতে আসিফ/শাহাদাত/ফয়সালের সাথে কথা বলে অগ্রিম বুকিং মানি পরিশোধ করুন",
      importantNotes: STANDARD_TERMS_BN,
      itinerary: [
        {
          time: "ডে ০ • রাত ৯:০০",
          title: "ঢাকা থেকে আলীকদম রওনা",
          description: "রাত ৯টায় ঢাকা থেকে আলীকদমের উদ্দেশ্যে রিজার্ভ বাস ছাড়বে।",
        },
        {
          time: "ডে ১",
          title: "চকরিয়া নাস্তা ও মিরিঞ্জা ভ্যালি ক্যাম্পিং",
          description:
            "সকালে চকরিয়া পৌঁছে ফ্রেশ হয়ে নাস্তা শেষে মিরিঞ্জা ভ্যালি গমন, তাবু/ঝুমঘরে ক্যাম্পিং ও রাতের বারবিকিউ পার্টি।",
        },
        {
          time: "ডে ২ ও ডে ৩",
          title: "সূর্যোদয়, কক্সবাজার ও ভোর ৫টায় ঢাকা",
          description:
            "ভোরে সূর্যোদয় দেখে নাস্তা শেষে কক্সবাজার বিচে সারা দিন ঘুরে রাত ৯টায় ঢাকার উদ্দেশ্যে রওনা ও ভোর ৫টায় ঢাকায় ফেরা।",
        },
      ],
    },
  },
  {
    id: "tour-coxs-relax",
    slug: "coxs-bazar-relax-tour-3n2d",
    title: "Cox's Bazar Relax Tour (3 Nights / 2 Days)",
    banglaTitle: "কক্সবাজার রিলাক্স ট্যুর (৩ রাত ২ দিন)",
    subtitle:
      "3N/2D coastal relax getaway departing from Sayedabad—stay comfortably near Kolatoli & enjoy unhurried sea views.",
    category: "relax",
    destination: "Cox's Bazar & Marine Drive",
    durationLabel: "Relax Tour • 3 Nights / 2 Days",
    departureTime: "Thursday Night (Sayedabad)",
    returnTime: "Sunday Morning",
    priceBdt: 2650,
    additionalCostLabel:
      "Personal & Optional Expenses (Not included in ৳2,650 hotel + bus fee)",
    additionalCostItems: [
      "Personal meals (breakfast, lunch & dinner)",
      "Marine Drive / Inani / Himchari local Jeep or CNG transfer",
    ],
    bookingMoneyNote:
      "Advance booking money required to confirm your AC/Non-AC seat & Kolatoli hotel room",
    importantNotes: STANDARD_TERMS_EN,
    maxGuests: 28,
    seatsAvailable: 8,
    nextBatchDate: "2026-12-17",
    upcomingDates: ["2026-12-17", "2026-12-24", "2026-12-31"],
    pickupPoints: ["Sayedabad, Dhaka"],
    coverImage: "/images/tour-cox-relax.jpg",
    highlights: [
      "1-Night hotel stay near Kolatoli Beach",
      "Marine Drive, Himchari & Inani Beach views",
      "Laboni & Sugandha Beach sunrise/sunset",
      "Zero wake-up rush—true coastal relax",
    ],
    includes: [
      "Sayedabad – Cox's Bazar round-trip transport",
      "1-Night standard hotel accommodation near Kolatoli",
      "Dedicated Admin / Moderator support",
    ],
    excludes: [
      "Personal meals & seafood",
      "Marine Drive local Chander Gari / CNG fare & entry fees",
      "Any personal expenses outside hotel & bus",
    ],
    itinerary: [
      {
        time: "Day 0 • Thursday Night",
        title: "Depart Sayedabad for Cox's Bazar",
        description: "Overnight bus leaves Sayedabad, Dhaka for Cox's Bazar.",
      },
      {
        time: "Day 1",
        title: "Hotel Check-in & Kolatoli Sunset",
        description:
          "Arrive morning, check into hotel near Kolatoli & enjoy a unhurried evening walk at Sugandha/Laboni Beach.",
      },
      {
        time: "Day 2 & 3",
        title: "Marine Drive, Inani & Dhaka Arrival",
        description:
          "Leisurely Marine Drive & Inani sightseeing, board night return bus and arrive Dhaka Sunday morning.",
      },
    ],
    leadHostId: "team-asif",
    rating: 4.95,
    reviewCount: 109,
    isFeatured: false,
    relaxMeter: 98,
    difficulty: "Super Easy",
    bn: {
      title: "কক্সবাজার রিলাক্স ট্যুর (৩ রাত ২ দিন)",
      subtitle:
        "সায়েদাবাদ থেকে মাত্র ৳২,৬৫০ টাকায় ৩ রাত ২ দিনের আরামদায়ক কক্সবাজার রিলাক্স ট্যুর—সমুদ্রের পাড়ে ১ রাত হোটেল ও মেরিন ড্রাইভ ভ্রমণ।",
      destination: "কক্সবাজার ও মেরিন ড্রাইভ",
      durationLabel: "রিলাক্স ট্যুর • ৩ রাত ২ দিন",
      departureTime: "বৃহস্পতিবার রাত (সায়েদাবাদ)",
      returnTime: "রবিবার সকাল (ঢাকা)",
      difficulty: "খুবই সহজ",
      pickupPoints: ["সায়েদাবাদ, ঢাকা"],
      highlights: [
        "কলাতলী বিচের কাছে ১ রাত আরামদায়ক হোটেলে থাকা",
        "হিমছড়ি, ইনানী ও মেরিন ড্রাইভ ভ্রমণ",
        "সুগন্ধা ও লাবণী বিচে সূর্যাস্ত",
        "তাড়াহুড়াবিহীন শান্ত সমুদ্র ভ্রমণ",
      ],
      includes: [
        "সায়েদাবাদ – কক্সবাজার যাওয়া-আসা পরিবহন",
        "কলাতলী এলাকায় ১ রাত স্ট্যান্ডার্ড হোটেল অ্যাকোমোডেশন",
        "অভিজ্ঞ এডমিন/মডারেটর সার্বক্ষণিক সহায়তা",
      ],
      excludes: [
        "সকাল, দুপুর ও রাতের ব্যক্তিগত খাবার",
        "মেরিন ড্রাইভ লোকাল গাড়ি/সিএনজি ভাড়া ও এন্ট্রি ফি",
        "ইভেন্টের বাইরের যেকোনো ব্যক্তিগত খরচ",
      ],
      additionalCostLabel:
        "প্যাকেজ ২,৬৫০ টাকার বাইরের অতিরিক্ত খরচ (নিজের/লোকাল শেয়ারিং)",
      additionalCostItems: [
        "৩ বেলা ব্যক্তিগত খাবার ও সি-ফুড",
        "মেরিন ড্রাইভ – ইনানী – হিমছড়ি লোকাল জিপ/অটো ভাড়া",
      ],
      bookingMoneyNote:
        "বাসের সিট ও হোটেল রুম কনফার্ম করতে অগ্রিম বুকিং মানি বিকাশ/নগদ বা ব্র্যাক ব্যাংকে পরিশোধ করুন",
      importantNotes: STANDARD_TERMS_BN,
      itinerary: [
        {
          time: "ডে ০ • বৃহস্পতিবার রাত",
          title: "সায়েদাবাদ থেকে কক্সবাজার যাত্রা",
          description: "বৃহস্পতিবার রাতে সায়েদাবাদ থেকে কক্সবাজারের উদ্দেশ্যে রওনা।",
        },
        {
          time: "দিন ১",
          title: "হোটেল চেক-ইন ও কলাতলী বিচ",
          description:
            "সকালে পৌঁছে হোটেলে বিশ্রাম ও বিকালে কলাতলী-সুগন্ধা বিচে সূর্যাস্ত উপভোগ।",
        },
        {
          time: "দিন ২ ও ৩",
          title: "মেরিন ড্রাইভ ও ঢাকায় ফেরা",
          description:
            "মেরিন ড্রাইভ ও ইনানী ঘুরে রাতে সায়েদাবাদের উদ্দেশ্যে যাত্রা এবং রবিবার সকালে ঢাকায় ফেরা।",
        },
      ],
    },
  },
  {
    id: "tour-sajek-relax",
    slug: "sajek-valley-khagrachari-relax-tour",
    title: "Sajek Valley & Khagrachari Relax Tour",
    banglaTitle: "সাজেক ভ্যালি ✦ খাগড়াছড়ি — রিল্যাক্স ট্যুর",
    subtitle:
      "3N/2D cloud-sea relax trip to Sajek Valley & Khagrachari departing from Sayedabad at ৳2,700.",
    category: "relax",
    destination: "Sajek Valley & Khagrachari",
    durationLabel: "Relax Tour • 3 Nights / 2 Days",
    departureTime: "Thursday Night (Sayedabad)",
    returnTime: "Sunday Morning",
    priceBdt: 2700,
    additionalCostLabel:
      "Personal & Spot Entry Expenses (Not included in ৳2,700 core package)",
    additionalCostItems: [
      "Personal meals at Khagrachari & Sajek resorts",
      "Sajek Valley, Ruilui, Alutila Cave & Risang spot entry tickets",
    ],
    bookingMoneyNote:
      "Advance booking money required to confirm Chander Gari & Sajek hill resort seat",
    importantNotes: STANDARD_TERMS_EN,
    maxGuests: 26,
    seatsAvailable: 6,
    nextBatchDate: "2026-12-17",
    upcomingDates: ["2026-12-17", "2026-12-24", "2026-12-31"],
    pickupPoints: ["Sayedabad, Dhaka"],
    coverImage: "/images/tour-sajek-valley.jpg",
    highlights: [
      "Ruilui Para & Konglak Para cloud views",
      "1-Night hill cottage/resort stay in Sajek",
      "Helipad sunset & morning cloud sea",
      "Alutila Cave & Risang Waterfall",
    ],
    includes: [
      "Sayedabad – Khagrachari round-trip coach",
      "Chander Gari up-down transfer to Sajek Valley",
      "1-Night shared hill cottage in Sajek",
    ],
    excludes: [
      "Personal meals & evening BBQ add-ons",
      "Sajek checkpost, Konglak, Alutila & Risang entry fees",
    ],
    itinerary: [
      {
        time: "Day 0 • Thursday Night",
        title: "Sayedabad to Khagrachari",
        description: "Overnight coach departs Sayedabad for Khagrachari.",
      },
      {
        time: "Day 1",
        title: "Chander Gari to Sajek Valley",
        description:
          "Morning freshen up in Khagrachari, Chander Gari convoy to Sajek & sunset at Helipad.",
      },
      {
        time: "Day 2 & 3",
        title: "Cloud Sunrise & Khagrachari Spots",
        description:
          "Watch sunrise above clouds, explore Konglak, then visit Alutila Cave & Risang Waterfall on return to Dhaka.",
      },
    ],
    leadHostId: "team-foysal",
    rating: 4.98,
    reviewCount: 118,
    isFeatured: true,
    relaxMeter: 97,
    difficulty: "Easy",
    bn: {
      title: "সাজেক ভ্যালি ✦ খাগড়াছড়ি — রিল্যাক্স ট্যুর",
      subtitle:
        "মাত্র ৳২,৭০০ টাকায় ৩ রাত ২ দিনে মেঘের দেশ সাজেক ভ্যালি ও খাগড়াছড়ি রিলাক্স ট্যুর—রুইলুই, কংলাক পাড়া, আলুটিলা গুহা ও রিসাং ঝর্ণা।",
      destination: "সাজেক ভ্যালি ও খাগড়াছড়ি",
      durationLabel: "রিলাক্স ট্যুর • ৩ রাত ২ দিন",
      departureTime: "বৃহস্পতিবার রাত (সায়েদাবাদ)",
      returnTime: "রবিবার সকাল (ঢাকা)",
      difficulty: "সহজ",
      pickupPoints: ["সায়েদাবাদ, ঢাকা"],
      highlights: [
        "রুইলুই ও কংলাক পাড়া থেকে মেঘের সমুদ্র দর্শন",
        "সাজেক ভ্যালিতে ১ রাত রিসোর্ট/কটেজে অবস্থান",
        "হেলিপ্যাডে সূর্যাস্ত ও ভোরের মেঘ-সূর্যোদয়",
        "আলুটিলা গুহা ও রিসাং ঝর্ণা ভ্রমণ",
      ],
      includes: [
        "সায়েদাবাদ – খাগড়াছড়ি যাওয়া-আসা বাস ভাড়া",
        "চান্দের গাড়িতে সাজেক যাওয়া-আসা",
        "সাজেকে ১ রাত পাহাড়ি কটেজ/রিসোর্ট অ্যাকোমোডেশন",
      ],
      excludes: [
        "সাজেক ও খাগড়াছড়িতে ব্যক্তিগত খাবার",
        "সাজেক এন্ট্রি, আলুটিলা গুহা ও রিসাং ঝর্ণা টিকিট ফি",
      ],
      additionalCostLabel:
        "প্যাকেজ ২,৭০০ টাকার বাইরের অতিরিক্ত খরচ (নিজ খরচে)",
      additionalCostItems: [
        "২ দিনের ব্যক্তিগত খাবার ও বারবিকিউ (যদি নিতে চান)",
        "সাজেক ভ্যালি, আলুটিলা ও রিসাং স্পট এন্ট্রি টিকিট",
      ],
      bookingMoneyNote:
        "সাজেক রিসোর্ট ও চান্দের গাড়ির আসন নিশ্চিত করতে অগ্রিম বুকিং মানি পরিশোধ করুন",
      importantNotes: STANDARD_TERMS_BN,
      itinerary: [
        {
          time: "ডে ০ • বৃহস্পতিবার রাত",
          title: "সায়েদাবাদ থেকে খাগড়াছড়ি রওনা",
          description: "রাতে সায়েদাবাদ থেকে খাগড়াছড়ির উদ্দেশ্যে যাত্রা।",
        },
        {
          time: "দিন ১",
          title: "চান্দের গাড়িতে সাজেক যাত্রা",
          description:
            "খাগড়াছড়ি থেকে চান্দের গাড়িতে সাজেক পৌঁছে রুইলুই পাড়া ও হেলিপ্যাডে সূর্যাস্ত উপভোগ।",
        },
        {
          time: "দিন ২ ও ৩",
          title: "সূর্যোদয়, কংলাক ও খাগড়াছড়ি স্পট",
          description:
            "ভোরে মেঘ দেখে ফেরার পথে আলুটিলা গুহা ও রিসাং ঝর্ণা ঘুরে রাতে ঢাকার উদ্দেশ্যে যাত্রা।",
        },
      ],
    },
  },
  {
    id: "tour-sylhet-relax",
    slug: "sylhet-relax-tour-3n2d",
    title: "Sylhet Relax Tour (3 Nights / 2 Days)",
    banglaTitle: "সিলেট রিল্যাক্স ট্যুর (৩ রাত ২ দিন)",
    subtitle:
      "3N/2D Sylhet relax retreat covering tea gardens, Ratargul Swamp Forest, Sada Pathor & hotel stay for ৳2,500.",
    category: "relax",
    destination: "Sylhet Division",
    durationLabel: "Relax Tour • 3 Nights / 2 Days",
    departureTime: "Thursday Night (Sayedabad)",
    returnTime: "Sunday Morning",
    priceBdt: 2500,
    additionalCostLabel:
      "Local Boat, Laguna & Personal Meal Expenses (Outside ৳2,500 fee)",
    additionalCostItems: [
      "Ratargul country boat & Bholaganj Sada Pathor boat share",
      "Local Laguna / CNG sightseeing fare in Sylhet",
      "Personal meals (Panshi / Woondaal / local dining)",
    ],
    bookingMoneyNote:
      "Confirm seat & Sylhet hotel booking in advance with our Admin team",
    importantNotes: STANDARD_TERMS_EN,
    maxGuests: 24,
    seatsAvailable: 7,
    nextBatchDate: "2026-12-17",
    upcomingDates: ["2026-12-17", "2026-12-24"],
    pickupPoints: ["Sayedabad, Dhaka"],
    coverImage: "/images/tour-sreemangal.jpg",
    highlights: [
      "Malnicherra & Lakkatura Tea Gardens",
      "Ratargul Swamp Forest boat ride",
      "Bholaganj Sada Pathor & Shahjalal/Shah Paran Mazar",
      "1-Night hotel accommodation in Sylhet city",
    ],
    includes: [
      "Sayedabad – Sylhet round-trip bus transport",
      "1-Night standard hotel stay in Sylhet",
      "Dedicated Moderator & trip coordination",
    ],
    excludes: [
      "Personal meals throughout the tour",
      "Ratargul / Sada Pathor boat, Laguna & spot entry fees",
    ],
    itinerary: [
      {
        time: "Day 0 • Thursday Night",
        title: "Depart Sayedabad for Sylhet",
        description: "Overnight bus from Sayedabad toward Sylhet.",
      },
      {
        time: "Day 1",
        title: "Tea Estates, Mazar & Ratargul",
        description:
          "Morning hotel check-in, explore Malnicherra Tea Garden, Ratargul Swamp Forest & Mazar.",
      },
      {
        time: "Day 2 & 3",
        title: "Sada Pathor & Overnight Return",
        description:
          "Relax beside crystal waters at Bholaganj Sada Pathor before night departure to reach Dhaka Sunday morning.",
      },
    ],
    leadHostId: "team-shahadat",
    rating: 4.96,
    reviewCount: 95,
    isFeatured: false,
    relaxMeter: 96,
    difficulty: "Super Easy",
    bn: {
      title: "সিলেট রিল্যাক্স ট্যুর (৩ রাত ২ দিন)",
      subtitle:
        "মাত্র ৳২,৫০০ টাকায় ৩ রাত ২ দিনের সিলেট রিলাক্স ট্যুর—চা-বাগান, রাতারগুল, সাদা পাথর ও সিলেটে ১ রাত হোটেলে রাত্রিযাপন।",
      destination: "সিলেট (চা-বাগান • রাতারগুল • সাদা পাথর)",
      durationLabel: "রিলাক্স ট্যুর • ৩ রাত ২ দিন",
      departureTime: "বৃহস্পতিবার রাত (সায়েদাবাদ)",
      returnTime: "রবিবার সকাল (ঢাকা)",
      difficulty: "খুবই সহজ",
      pickupPoints: ["সায়েদাবাদ, ঢাকা"],
      highlights: [
        "মালনীছড়া ও লাক্কাতুরা সবুজ চা-বাগানে ভ্রমণ",
        "রাতারগুল জলারবন ও ভোলাগঞ্জ সাদা পাথর",
        "মাজার জিয়ারত ও সিলেটে ১ রাত হোটেলে অবস্থান",
      ],
      includes: [
        "সায়েদাবাদ – সিলেট আপ-ডাউন বাস পরিবহন",
        "সিলেট শহরে ১ রাত স্ট্যান্ডার্ড হোটেল",
        "অভিজ্ঞ মডারেটর সমন্বয় ও সহায়তা",
      ],
      excludes: [
        "ব্যক্তিগত খাবার (পাঁচভাই/পানশী বা স্থানীয় রেস্তোরাঁ)",
        "রাতারগুল ও সাদা পাথর নৌকা, লেগুনা ও এন্ট্রি ফি",
      ],
      additionalCostLabel:
        "প্যাকেজ ২,৫০০ টাকার বাইরের অতিরিক্ত খরচ (নিজের/লোকাল শেয়ারিং)",
      additionalCostItems: [
        "রাতারগুল বোট ও ভোলাগঞ্জ সাদা পাথর ট্রলার/নৌকা ভাড়া",
        "সিলেট লোকাল লেগুনা/সিএনজি ও স্পট এন্ট্রি ফি",
        "২ দিনের ব্যক্তিগত সকাল, দুপুর ও রাতের খাবার",
      ],
      bookingMoneyNote:
        "বুকিং নিশ্চিত করতে হোটেল ও বাসের আসনের জন্য অগ্রিম বুকিং মানি পরিশোধ করুন",
      importantNotes: STANDARD_TERMS_BN,
      itinerary: [
        {
          time: "ডে ০ • বৃহস্পতিবার রাত",
          title: "সায়েদাবাদ থেকে সিলেট যাত্রা",
          description: "রাতে সায়েদাবাদ থেকে সিলেটের উদ্দেশ্যে যাত্রা।",
        },
        {
          time: "দিন ১",
          title: "চা-বাগান ও রাতারগুল",
          description: "সকালে পৌঁছে হোটেলে চেক-ইন করে চা-বাগান ও রাতারগুল ভ্রমণ।",
        },
        {
          time: "দিন ২ ও ৩",
          title: "সাদা পাথর ও ঢাকায় ফেরা",
          description:
            "সাদা পাথরে সময় কাটিয়ে রাতে ঢাকার বাসে উঠে রবিবার সকালে ঢাকায় ফেরা।",
        },
      ],
    },
  },
  {
    id: "tour-bandarban-adventure",
    slug: "bandarban-full-adventure-thanchi-nafakhum",
    title: "Bandarban Full Adventure: Thanchi, Remakri & Nafakhum",
    banglaTitle: "ফুল অ্যাডভেঞ্চার ট্যুর — বান্দরবান (৬,৫০০/- টাকা)",
    subtitle:
      "৳6,500 all-inclusive (no hidden fees). Booking money ৳2,500 + ৳4,000 on boarding. Team size 10–12 guests, starting Dec 03.",
    category: "adventure",
    destination: "Thanchi, Dim Pahar, Sangu, Remakri, Boropathor, Tindu & Nafakhum",
    durationLabel: "Full Adventure • 3N / 2D (10–12 Guests)",
    departureTime: "10:00 PM (Sayedabad)",
    returnTime: "6:00–7:00 AM (+3 Days)",
    priceBdt: 6500,
    totalEstimatedBdt: 6500,
    additionalCostLabel:
      "All-Inclusive Event Fee ৳6,500 (No hidden fees; life jacket rental & personal snacks only)",
    additionalCostItems: [
      "Life jacket rental (optional / personal)",
      "Personal highway snacks or expenses outside the 4 included meals",
    ],
    bookingMoneyNote:
      "Booking Money: ৳2,500 (Non-refundable) • Remaining ৳4,000 on bus boarding",
    importantNotes: [
      "Pure adventure tour (not a luxury trip); basic meals arranged at remote spots.",
      "Non-AC chair coach (Tisha / CDM).",
      "Carry your own backpack, water bottle & dry snacks; follow trek leader.",
    ],
    maxGuests: 12,
    seatsAvailable: 4,
    nextBatchDate: "2026-12-03",
    upcomingDates: ["2026-12-03", "2026-12-10", "2026-12-17"],
    pickupPoints: ["Sayedabad Bus Terminal, Dhaka"],
    coverImage: "/images/tour-bandarban-nafakhum.jpg",
    highlights: [
      "Thanchi & Dim Pahar",
      "Sangu River & Boropathor",
      "Tindu & Remakri Falls",
      "Nafakhum Waterfall",
    ],
    includes: [
      "Dhaka – Alikadam round-trip bus ticket",
      "4 main meals in 2 days",
      "Alikadam – Thanchi round-trip Chander Gari",
      "Thanchi – Remakri – Thanchi engine trawler",
      "1-Night shared Jhumghor stay at Nafakhum",
      "Local guide & service charges",
    ],
    excludes: ["Life jacket rental", "Personal expenses outside the event"],
    itinerary: [
      {
        time: "Day 0 • 10:00 PM",
        title: "Depart Dhaka Sayedabad Terminal",
        description: "10–12 member squad departs Sayedabad for Bandarban.",
      },
      {
        time: "Day 1",
        title: "Alikadam → Thanchi → Remakri → Nafakhum Trek",
        description:
          "Morning breakfast at Alikadam, Chander Gari to Thanchi, lunch, trawler to Remakri, then 2-hour trek to Nafakhum Jhumghor.",
      },
      {
        time: "Day 2 & 3",
        title: "Nafakhum Photoshoot → Remakri → Thanchi → Dhaka",
        description:
          "Morning photoshoot & breakfast at Nafakhum, 2-hour trek back to Remakri, trawler to Thanchi, Chander Gari to Alikadam/Chakaria & return bus reaching Dhaka 6–7 AM.",
      },
    ],
    leadHostId: "team-asif",
    rating: 4.99,
    reviewCount: 86,
    isFeatured: true,
    relaxMeter: 78,
    difficulty: "Moderate",
    bn: {
      title: "ফুল অ্যাডভেঞ্চার ট্যুর — বান্দরবান (থানচি • রেমাক্রি • নাফাকুম)",
      subtitle:
        "ইভেন্ট ফি: ৬,৫০০/- টাকা (কোনো প্রকার হিডেন খরচ নেই)। টিম সাইজ: ১০/১২ জন। সময়কাল: ৩ রাত ২ দিন। যাত্রা শুরু: ০৩ ডিসেম্বর, ঢাকা সায়েদাবাদ।",
      destination:
        "থানচি • ডিম পাহাড় • সাঙ্গু নদী • রেমাক্রি • বড়পাথর • তিন্দু • নাফাকুম",
      durationLabel: "ফুল অ্যাডভেঞ্চার • ৩ রাত ২ দিন (টিম: ১০/১২ জন)",
      departureTime: "রাত ১০:০০ (সায়েদাবাদ বাস টার্মিনাল)",
      returnTime: "ভোর ৬:০০–৭:০০ (+৩ দিন)",
      difficulty: "ফুল অ্যাডভেঞ্চার",
      pickupPoints: ["ঢাকা, সায়েদাবাদ বাস টার্মিনাল"],
      highlights: [
        "থানচি ও ডিম পাহাড়",
        "সাঙ্গু নদী ও বড়পাথর (রাজাপাথর)",
        "তিন্দু ও রেমাক্রি ফলস",
        "নাফাকুম ফলস (এক রাত ঝুমঘর ঢালাও বেড)",
      ],
      includes: [
        "ঢাকা টু বান্দরবান আলীকদম বাস টিকিট আপ-ডাউন (নন-এসি তিশা / CDM)",
        "২ দিনে ৪ বেলা খাবার",
        "আলীকদম টু থানচি চান্দের গাড়ি আপ-ডাউন",
        "থানচি টু রেমাক্রি ও রেমাক্রি টু থানচি ট্রলার খরচ",
        "নাফাকুমে এক রাত থাকা (ঝুমঘর ঢালাও বেড)",
        "লোকাল গাইড খরচ, গাইড সার্ভিস চার্জ ও আলীকদম–চকরিয়া ট্রান্সপোর্ট",
      ],
      excludes: ["লাইফ জ্যাকেট", "ইভেন্টের বাইরের কোনো ব্যক্তিগত খরচ"],
      additionalCostLabel:
        "কোনো হিডেন খরচ নেই (মোট ৬,৫০০/- টাকা); শুধু লাইফ জ্যাকেট ও ব্যক্তিগত খরচ আলাদা",
      additionalCostItems: [
        "লাইফ জ্যাকেট ভাড়া (প্রয়োজনে নিজের)",
        "৪ বেলা মূল খাবারের বাইরে ব্যক্তিগত নাস্তা/পানীয়",
      ],
      bookingMoneyNote:
        "অগ্রিম বুকিং মানি: ২,৫০০/- টাকা (অফেরতযোগ্য) • বাকি ৪,০০০/- টাকা বাসে উঠার সময়",
      importantNotes: [
        "বান্দরবানের দুর্গম এলাকায় সাধারণ মানের খাবার পরিবেশন করা হবে।",
        "এটি আরামদায়ক বা বিলাসবহুল ট্যুর নয়; সম্পূর্ণ অ্যাডভেঞ্চারনির্ভর ভ্রমণ।",
        "নিজের ব্যাগ, পানির বোতল ও শুকনো খাবার নিজেকেই বহন করতে হবে এবং ট্রেক লিডারের নির্দেশনা মেনে চলতে হবে।",
        "প্রকৃতির সৌন্দর্য রক্ষা করতে হবে; কোথাও ময়লা-আবর্জনা ফেলা যাবে না।",
      ],
      itinerary: [
        {
          time: "ডে ০ • রাত ১০:০০",
          title: "ঢাকা সায়েদাবাদ থেকে বান্দরবান রওনা",
          description:
            "রাত ১০টায় ঢাকা সায়েদাবাদ বাস টার্মিনাল থেকে বান্দরবানের উদ্দেশ্যে যাত্রা।",
        },
        {
          time: "ডে ১",
          title: "আলীকদম → থানচি → রেমাক্রি → নাফাকুম (ঝুমঘর)",
          description:
            "ভোরে আলীকদম পৌঁছে নাস্তা সেরে চান্দের গাড়িতে থানচি, দুপুরের খাবার শেষে ট্রলারে রেমাক্রি এবং ২ ঘণ্টা হেঁটে নাফাকুম পৌঁছে ঝুমঘরে রাত্রিযাপন।",
        },
        {
          time: "ডে ২ ও ডে ৩",
          title: "নাফাকুম ফটোসেশন → রেমাক্রি → থানচি → ঢাকা",
          description:
            "ভোরে নাফাকুম ফটোসেশন ও নাস্তা শেষে ২ ঘণ্টা ট্রেকিং করে রেমাক্রি থেকে ট্রলারে থানচি, চান্দের গাড়িতে আলীকদম/চকরিয়া এসে রাতে ঢাকার বাস; ভোর ৬/৭টায় ঢাকায় ফেরা।",
        },
      ],
    },
  },
];

export const SEED_REVIEWS: Review[] = [
  {
    id: "rev-1",
    guestName: "Mahmudul Hasan",
    guestLocation: "Uttara, Dhaka",
    tourId: "tour-bandarban-adventure",
    tourTitle: "Bandarban Full Adventure: Thanchi, Remakri & Nafakhum",
    tourCategory: "adventure",
    hostedById: "team-asif",
    hostedByName: "Asif Ullah",
    rating: 5,
    comment:
      "Completed the 12-member Nafakhum adventure from Sayedabad with Asif bhai. Zero hidden costs—Chander Gari, Sangu trawler, and Jhumghor stay were arranged smoothly.",
    travelDate: "2026-11-14",
    createdAt: "2026-11-17T09:10:00Z",
    verified: true,
    bn: {
      guestName: "মাহমুদুল হাসান",
      guestLocation: "উত্তরা, ঢাকা",
      tourTitle: "ফুল অ্যাডভেঞ্চার ট্যুর — বান্দরবান (থানচি • রেমাক্রি • নাফাকুম)",
      hostedByName: "আসিফ উল্লাহ",
      comment:
        "আসিফ ভাইয়ের সাথে ১২ জনের টিমে নাফাকুম ঘুরে এলাম। কোনো হিডেন খরচ ছিল না—চান্দের গাড়ি, সাঙ্গু ট্রলার আর ঝুমঘর সবকিছুই দারুণভাবে অ্যারেঞ্জ করা ছিল।",
    },
  },
  {
    id: "rev-2",
    guestName: "Sadia Afrin",
    guestLocation: "Banani, Dhaka",
    tourId: "tour-coxs-day",
    tourTitle: "Cox's Bazar Day-Long Beach Tour",
    tourCategory: "day-long",
    hostedById: "team-asif",
    hostedByName: "Asif Ullah",
    rating: 5,
    comment:
      "Booked the Thursday night ৳999 Cox's Bazar day tour with ৳600 extra meal/Himchari package (total ৳1,600). Super transparent pricing and great Sayedabad coordination.",
    travelDate: "2026-11-08",
    createdAt: "2026-11-10T18:30:00Z",
    verified: true,
    bn: {
      guestName: "সাদিয়া আফরিন",
      guestLocation: "বনানী, ঢাকা",
      tourTitle: "কক্সবাজার — ডে লং ট্যুর (২ রাত ১ দিন)",
      hostedByName: "আসিফ উল্লাহ",
      comment:
        "বৃহস্পতিবার রাতে সায়েদাবাদ থেকে ৳৯৯৯ ইভেন্ট ফি + ৳৬০০ খাবার/হিমছড়ি অটো প্যাকেজে (মোট ৳১,৬০০) ঘুরে এলাম। সম্পূর্ণ স্বচ্ছ হিসাব আর দারুণ পরিবেশ।",
    },
  },
  {
    id: "rev-3",
    guestName: "Tasnim Sultana",
    guestLocation: "Dhanmondi, Dhaka",
    tourId: "tour-marayong-coxs-relax",
    tourTitle: "Marayong Tong Pahar → Cox's Bazar Relax Tour",
    tourCategory: "relax",
    hostedById: "team-shahadat",
    hostedByName: "Shahadat",
    rating: 5,
    comment:
      "Hilltop camping at Marayong Tong with night BBQ plus a full day at Cox's Bazar for ৳2,900 total (with Dhaka bus). Shahadat bhai handled everything smoothly!",
    travelDate: "2026-11-21",
    createdAt: "2026-11-24T14:20:00Z",
    verified: true,
    bn: {
      guestName: "তাসনিম সুলতানা",
      guestLocation: "ধানমন্ডি, ঢাকা",
      tourTitle: "মারায়ন তং পাহাড় → কক্সবাজার (৩ রাত ২ দিন)",
      hostedByName: "শাহাদাত",
      comment:
        "মারায়ন তং পাহাড়ে তাবু ক্যাম্পিং, রাতের BBQ আর পরদিন কক্সবাজার—বাস ভাড়াসহ মোট ২,৯০০ টাকায় অসাধারণ ডাবল মজা! শাহাদাত ভাই দারুণ কো-অর্ডিনেট করেছেন।",
    },
  },
  {
    id: "rev-4",
    guestName: "Ariful Islam Chowdhury",
    guestLocation: "Mirpur DOHS, Dhaka",
    tourId: "tour-rangamati-day",
    tourTitle: "Rangamati Kaptai Lake & Shuvolong Day-Long Tour",
    tourCategory: "day-long",
    hostedById: "team-foysal",
    hostedByName: "Foysal",
    rating: 5,
    comment:
      "Reserved our office group through Foysal bhai. Kaptai Lake reserve trawler, Shuvolong Waterfall 2, and Hanging Bridge all covered in ৳1,600 total!",
    travelDate: "2026-10-25",
    createdAt: "2026-10-28T11:45:00Z",
    verified: true,
    bn: {
      guestName: "আরিফুল ইসলাম চৌধুরী",
      guestLocation: "মিরপুর ডিওএইচএস, ঢাকা",
      tourTitle: "রাঙ্গামাটি — ডে লং ট্যুর (২ রাত ১ দিন)",
      hostedByName: "ফয়সাল",
      comment:
        "ফয়সাল ভাইয়ের মাধ্যমে আমাদের গ্রুপের বুকিং দিয়েছিলাম। কাপ্তাই লেক রিজার্ভ ট্রলার, শুভলং ঝরনা ২ ও ঝুলন্ত ব্রিজ সবই মোট ১,৬০০ টাকার মধ্যে দারুণভাবে সম্পন্ন হয়েছে।",
    },
  },
  {
    id: "rev-5",
    guestName: "Nafisa Rahman",
    guestLocation: "Bashundhara R/A, Dhaka",
    tourId: "tour-mirinja-coxs-relax",
    tourTitle: "Mirinja Valley → Cox's Bazar Relax Tour",
    tourCategory: "relax",
    hostedById: "team-tarek",
    hostedByName: "Tarek Hasan",
    rating: 4.9,
    comment:
      "Mirinja Valley morning clouds and Jhumghor BBQ night followed by Cox's Bazar beach! Great budget arrangement.",
    travelDate: "2026-11-01",
    createdAt: "2026-11-03T16:00:00Z",
    verified: true,
    bn: {
      guestName: "নাফিসা রহমান",
      guestLocation: "বসুন্ধরা আবাসিক এলাকা, ঢাকা",
      tourTitle: "মিরিঞ্জা ভ্যালি → কক্সবাজার (৩ রাত ২ দিন)",
      hostedByName: "তারেক হাসান",
      comment:
        "মিরিঞ্জা ভ্যালির ঝুমঘর আর মেঘের সাথে রাতের BBQ পার্টি, তারপর কক্সবাজার সমুদ্র! কম বাজেটে চমৎকার ভ্রমণ অভিজ্ঞতা।",
    },
  },
  {
    id: "rev-6",
    guestName: "Shafiqur Rahman",
    guestLocation: "Jatrabari, Dhaka",
    tourId: "tour-jaflong-day",
    tourTitle: "Sylhet Jaflong & Lalakhal Day-Long Tour",
    tourCategory: "day-long",
    hostedById: "team-asif",
    hostedByName: "Asif Ullah",
    rating: 5,
    comment:
      "Visited Tea Garden, Jaflong Zero Point, Lalakhal boat ride & Mazar on Friday and returned Dhaka Saturday 5 AM sharp!",
    travelDate: "2026-11-15",
    createdAt: "2026-11-18T12:15:00Z",
    verified: true,
    bn: {
      guestName: "শফিকুর রহমান",
      guestLocation: "যাত্রাবাড়ী, ঢাকা",
      tourTitle: "জাফলং ও লালাখাল — ডে লং ট্যুর (২ রাত ১ দিন)",
      hostedByName: "আসিফ উল্লাহ",
      comment:
        "শুক্রবার সকালে পৌঁছে চা-বাগান, জাফলং জিরো পয়েন্ট, লালাখাল বোট ও মাজার ঘুরে শনিবার ভোর ৫টায় ঠিক সময়েই ঢাকায় ফিরেছি।",
    },
  },
];

export const SEED_BOOKINGS: ManualBooking[] = [
  {
    id: "bk-101",
    bookingCode: "TB-2612-1041",
    guestName: "Mehedi Hasan Shuvo",
    phone: "01715-482910",
    address: "House 18, Road 6, Dhanmondi, Dhaka",
    bookedThroughType: "volunteer",
    bookedThroughId: "team-asif",
    bookedThroughName: "আসিফ উল্লাহ (Volunteer)",
    tourId: "tour-coxs-day",
    tourTitle: "কক্সবাজার — ডে লং ট্যুর (২ রাত ১ দিন)",
    tourSlug: "coxs-bazar-day-long-budget-tour",
    tourCategory: "day-long",
    batchDate: "2026-12-10",
    guestsCount: 3,
    pickupPoint: "সায়েদাবাদ, ঢাকা",
    pricePerGuest: 999,
    totalAmountBdt: 2997,
    notes: "এক্সট্রা ৬০০ টাকা প্যাকেজসহ ৩ জনের বুকিং।",
    status: "confirmed",
    createdAt: "2026-12-01T10:25:00Z",
  },
  {
    id: "bk-102",
    bookingCode: "TB-2612-1042",
    guestName: "Fariha Tabassum",
    phone: "01824-903112",
    address: "Sector 11, Road 14, Uttara, Dhaka",
    bookedThroughType: "admin",
    bookedThroughId: "team-shahadat",
    bookedThroughName: "শাহাদাত (Admin)",
    tourId: "tour-marayong-coxs-relax",
    tourTitle: "মারায়ন তং পাহাড় → কক্সবাজার (৩ রাত ২ দিন)",
    tourSlug: "marayong-tong-pahar-coxs-bazar-relax",
    tourCategory: "relax",
    batchDate: "2026-12-10",
    guestsCount: 2,
    pickupPoint: "সায়েদাবাদ, ঢাকা",
    pricePerGuest: 1900,
    totalAmountBdt: 3800,
    notes: "ঢাকা বাস ভাড়াসহ যুক্ত হবেন।",
    status: "pending",
    createdAt: "2026-12-02T08:40:00Z",
  },
  {
    id: "bk-103",
    bookingCode: "TB-2612-1043",
    guestName: "Imran Kabir",
    phone: "01911-664201",
    address: "Block C, Bashundhara R/A, Dhaka",
    bookedThroughType: "volunteer",
    bookedThroughId: "team-asif",
    bookedThroughName: "আসিফ উল্লাহ (Volunteer)",
    tourId: "tour-bandarban-adventure",
    tourTitle: "ফুল অ্যাডভেঞ্চার ট্যুর — বান্দরবান (থানচি • রেমাক্রি • নাফাকুম)",
    tourSlug: "bandarban-full-adventure-thanchi-nafakhum",
    tourCategory: "adventure",
    batchDate: "2026-12-03",
    guestsCount: 2,
    pickupPoint: "ঢাকা, সায়েদাবাদ বাস টার্মিনাল",
    pricePerGuest: 6500,
    totalAmountBdt: 13000,
    notes: "BRAC Bank-এ বুকিং মানি ২,৫০০ করে পাঠানো হয়েছে।",
    status: "confirmed",
    createdAt: "2026-12-02T11:15:00Z",
  },
  {
    id: "bk-104",
    bookingCode: "TB-2612-1044",
    guestName: "Samira Chowdhury",
    phone: "01678-221940",
    address: "Mirpur 10, Avenue 3, Dhaka",
    bookedThroughType: "admin",
    bookedThroughId: "team-foysal",
    bookedThroughName: "ফয়সাল (Admin)",
    tourId: "tour-rangamati-day",
    tourTitle: "রাঙ্গামাটি — ডে লং ট্যুর (২ রাত ১ দিন)",
    tourSlug: "rangamati-day-long-budget-tour",
    tourCategory: "day-long",
    batchDate: "2026-12-10",
    guestsCount: 4,
    pickupPoint: "সায়েদাবাদ, ঢাকা",
    pricePerGuest: 999,
    totalAmountBdt: 3996,
    status: "completed",
    createdAt: "2026-11-29T15:05:00Z",
  },
];

export const SEED_SITE_STATS: SiteOverviewStats = {
  totalHappyGuests: 16350,
  totalToursCompleted: 700,
  averageRating: 4.97,
  activeModeratorsAndAdmins: 12,
};
