export type CategorySlug =
  | "hotels-restaurants"
  | "content-creators"
  | "dmcs-transport"
  | "job-seekers";

export interface Category {
  slug: CategorySlug;
  label: string;
  shortLabel: string;
  description: string;
  emoji: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: "hotels-restaurants",
    shortLabel: "Hotels",
    label: "Hotels & Restaurants",
    description:
      "Source local suppliers, hire trained staff, and book marketing collaborations with verified creators.",
    emoji: "🏨",
  },
  {
    slug: "content-creators",
    shortLabel: "Creators",
    label: "Content Creators",
    description:
      "Get discovered by hotel & restaurant owners who have dedicated marketing budgets waiting.",
    emoji: "🎬",
  },
  {
    slug: "dmcs-transport",
    shortLabel: "DMCs",
    label: "DMCs & Transport",
    description:
      "Connect with travel agents and operators looking for shuttles, car rentals, and niche ground services.",
    emoji: "🚐",
  },
  {
    slug: "job-seekers",
    shortLabel: "Jobs",
    label: "Job Seekers",
    description:
      "Browse verified hospitality openings — front office, F&B, kitchen, transport and travel-trade roles.",
    emoji: "💼",
  },
];

export const CITIES = [
  "Goa",
  "Jaipur",
  "Udaipur",
  "Manali",
  "Leh",
  "Rishikesh",
  "Kochi",
  "Munnar",
  "Andaman",
  "Varanasi",
  "Mumbai",
  "Bengaluru",
  "Delhi",
  "Pune",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Shimla",
];

export const SPECIALIZATIONS: Record<CategorySlug, string[]> = {
  "hotels-restaurants": [
    "Boutique Hotel",
    "Resort",
    "Beach Shack",
    "Heritage Property",
    "Fine Dining",
    "Cafe",
    "Bakery",
    "Cocktail Bar",
  ],
  "content-creators": [
    "Travel Reels",
    "Food Photography",
    "Hotel Videography",
    "Drone Operator",
    "Influencer Marketing",
    "Copywriter",
  ],
  "dmcs-transport": [
    "Shuttle Service",
    "Car Rental",
    "Tempo Traveller",
    "Luxury Coach",
    "Adventure Tours",
    "Airport Transfer",
    "Wedding Transport",
  ],
  "job-seekers": [
    "Front Office",
    "F&B Service",
    "Chef",
    "Housekeeping",
    "Tour Manager",
    "Driver",
    "Travel Consultant",
  ],
};