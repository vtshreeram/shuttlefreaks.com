import type { CategorySlug } from "./categories";

export interface Listing {
  id: string;
  name: string;
  title: string;
  category: CategorySlug;
  city: string;
  region: string;
  specializations: string[];
  rating: number;
  reviewCount: number;
  verified: boolean;
  avatar: string;
  cover: string;
  gallery: string[];
  about: string;
  services: string[];
  experience: string;
  languages: string[];
  phone: string;
  whatsapp: string;
  email: string;
  priceFrom?: number;
  isHiring?: boolean;
  role?: string;
  joinedAt: string;
}

const AVATARS = [
  "https://i.pravatar.cc/400?img=11",
  "https://i.pravatar.cc/400?img=12",
  "https://i.pravatar.cc/400?img=13",
  "https://i.pravatar.cc/400?img=14",
  "https://i.pravatar.cc/400?img=15",
  "https://i.pravatar.cc/400?img=16",
  "https://i.pravatar.cc/400?img=17",
  "https://i.pravatar.cc/400?img=18",
  "https://i.pravatar.cc/400?img=19",
  "https://i.pravatar.cc/400?img=20",
  "https://i.pravatar.cc/400?img=21",
  "https://i.pravatar.cc/400?img=22",
  "https://i.pravatar.cc/400?img=23",
  "https://i.pravatar.cc/400?img=24",
  "https://i.pravatar.cc/400?img=25",
  "https://i.pravatar.cc/400?img=26",
  "https://i.pravatar.cc/400?img=27",
  "https://i.pravatar.cc/400?img=28",
  "https://i.pravatar.cc/400?img=29",
  "https://i.pravatar.cc/400?img=30",
  "https://i.pravatar.cc/400?img=31",
  "https://i.pravatar.cc/400?img=32",
  "https://i.pravatar.cc/400?img=33",
  "https://i.pravatar.cc/400?img=34",
];

const COVERS = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80",
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1600&q=80",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&q=80",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=80",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&q=80",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80",
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1600&q=80",
  "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1600&q=80",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80",
];

function pickCover(i: number) {
  return COVERS[i % COVERS.length];
}

const HOTELS_RAW: Omit<Listing, "id" | "avatar" | "cover" | "gallery">[] = [
  {
    name: "Anaya Hospitality",
    title: "Beachfront Boutique Resort — North Goa",
    category: "hotels-restaurants",
    city: "Goa",
    region: "North Goa",
    specializations: ["Boutique Hotel", "Resort", "Beach Shack"],
    rating: 4.8,
    reviewCount: 214,
    verified: true,
    about:
      "An 18-room boutique resort on Candolim beach, family-run since 2014. We host destination weddings, long-stay guests, and partner with creators for seasonal campaigns.",
    services: [
      "Wedding buyouts",
      "Long-stay packages",
      "Creator collaborations",
      "B2B travel-agent rates",
    ],
    experience: "10+ years",
    languages: ["English", "Hindi", "Konkani", "Portuguese"],
    phone: "+91 9822012345",
    whatsapp: "+91 9822012345",
    email: "hello@anayahospitality.in",
    priceFrom: 4500,
    joinedAt: "2024-03-12",
  },
  {
    name: "The Royal Haveli",
    title: "Heritage Property — Udaipur Old City",
    category: "hotels-restaurants",
    city: "Udaipur",
    region: "Rajasthan",
    specializations: ["Heritage Property", "Fine Dining"],
    rating: 4.9,
    reviewCount: 387,
    verified: true,
    about:
      "Restored 19th-century haveli with 12 suites overlooking Lake Pichola. Award-winning rooftop restaurant serving Mewari cuisine.",
    services: ["Heritage stays", "Curated dinners", "Cultural performances"],
    experience: "15+ years",
    languages: ["English", "Hindi", "French"],
    phone: "+91 9414078901",
    whatsapp: "+91 9414078901",
    email: "stay@royalhaveli.com",
    priceFrom: 8500,
    joinedAt: "2024-01-22",
  },
  {
    name: "Pine Crest Cafe",
    title: "Mountain Cafe & Bakehouse — Manali",
    category: "hotels-restaurants",
    city: "Manali",
    region: "Himachal Pradesh",
    specializations: ["Cafe", "Bakery"],
    rating: 4.6,
    reviewCount: 156,
    verified: true,
    about:
      "Wood-fired pizza, sourdough bakes, and specialty coffee at 6,500 ft. Open since 2018. Famous for our apple-cinnamon galette.",
    services: ["All-day breakfast", "Wood-fired pizza", "Custom celebration cakes"],
    experience: "6+ years",
    languages: ["English", "Hindi"],
    phone: "+91 9418012345",
    whatsapp: "+91 9418012345",
    email: "hello@pinecrest.in",
    joinedAt: "2024-05-08",
  },
  {
    name: "Coastal Tide Resort",
    title: "Beach Resort with Private Shack — Gokarna",
    category: "hotels-restaurants",
    city: "Goa",
    region: "South Goa",
    specializations: ["Resort", "Beach Shack"],
    rating: 4.7,
    reviewCount: 198,
    verified: true,
    about:
      "Beachfront cottages on Half Moon Bay. Yoga deck, organic kitchen, and private shack access for guests.",
    services: ["Yoga retreats", "Surf lessons", "Private shack events"],
    experience: "8+ years",
    languages: ["English", "Hindi", "Kannada"],
    phone: "+91 9448012345",
    whatsapp: "+91 9448012345",
    email: "stay@coastaltide.in",
    priceFrom: 3800,
    joinedAt: "2024-02-18",
  },
  {
    name: "Masala Library Kitchen",
    title: "Modern Indian Fine Dining — Mumbai",
    category: "hotels-restaurants",
    city: "Mumbai",
    region: "Maharashtra",
    specializations: ["Fine Dining", "Cocktail Bar"],
    rating: 4.9,
    reviewCount: 542,
    verified: true,
    about:
      "Award-winning tasting menu celebrating regional Indian cuisine. 14-seat chef's counter, 600-label wine list.",
    services: ["Tasting menus", "Private dining", "Sommelier evenings"],
    experience: "12+ years",
    languages: ["English", "Hindi", "Marathi"],
    phone: "+91 9820011223",
    whatsapp: "+91 9820011223",
    email: "reserve@masalalibrary.in",
    priceFrom: 4500,
    joinedAt: "2024-04-02",
  },
  {
    name: "Backpacker Panda Hostel",
    title: "Social Hostel — Jaipur Old City",
    category: "hotels-restaurants",
    city: "Jaipur",
    region: "Rajasthan",
    specializations: ["Boutique Hotel"],
    rating: 4.4,
    reviewCount: 89,
    verified: false,
    about:
      "20-bed social hostel with co-work space, rooftop cafe, and curated walking tours.",
    services: ["Dorm beds", "Private rooms", "Walking tours"],
    experience: "3+ years",
    languages: ["English", "Hindi"],
    phone: "+91 9982012345",
    whatsapp: "+91 9982012345",
    email: "hi@backpackerpanda.in",
    priceFrom: 650,
    joinedAt: "2024-06-19",
  },
];

const CREATORS_RAW: Omit<Listing, "id" | "avatar" | "cover" | "gallery">[] = [
  {
    name: "Aarav Menon",
    title: "Travel Reels Creator — Goa & Konkan",
    category: "content-creators",
    city: "Goa",
    region: "Goa",
    specializations: ["Travel Reels", "Drone Operator"],
    rating: 4.9,
    reviewCount: 76,
    verified: true,
    about:
      "320K+ followers across Instagram & YouTube Shorts. I turn 3-night stays into viral-ready content. Drone-licensed, multilingual scripts.",
    services: ["3-night review stays", "Reels packages", "Drone add-ons"],
    experience: "5+ years",
    languages: ["English", "Hindi", "Malayalam"],
    phone: "+91 9920011223",
    whatsapp: "+91 9920011223",
    email: "aarav@menoncreates.com",
    joinedAt: "2024-02-04",
  },
  {
    name: "Priya Wadhwa",
    title: "Food Photographer & Stylist — Delhi NCR",
    category: "content-creators",
    city: "Delhi",
    region: "Delhi NCR",
    specializations: ["Food Photography", "Copywriter"],
    rating: 4.8,
    reviewCount: 142,
    verified: true,
    about:
      "Editorial food photographer with 12 years of restaurant-industry work. Published in Condé Nast Traveller, Eaten Magazine.",
    services: ["Menu shoots", "Behind-the-kitchen stories", "Launch campaigns"],
    experience: "12+ years",
    languages: ["English", "Hindi", "Punjabi"],
    phone: "+91 9911003344",
    whatsapp: "+91 9911003344",
    email: "studio@priyawadhwa.in",
    joinedAt: "2024-01-15",
  },
  {
    name: "Karan Studios",
    title: "Hotel Videography — Pan-India",
    category: "content-creators",
    city: "Bengaluru",
    region: "Karnataka",
    specializations: ["Hotel Videography", "Drone Operator"],
    rating: 4.7,
    reviewCount: 58,
    verified: true,
    about:
      "Two-person crew with cinema-grade kit. 200+ hotel films delivered across 14 states.",
    services: ["Brand films", "Room tours", "Wedding venue showcases"],
    experience: "7+ years",
    languages: ["English", "Hindi", "Kannada", "Tamil"],
    phone: "+91 9845012345",
    whatsapp: "+91 9845012345",
    email: "hello@karanstudios.in",
    joinedAt: "2024-03-29",
  },
  {
    name: "Meera Joshi",
    title: "Travel Influencer — Himalayas",
    category: "content-creators",
    city: "Manali",
    region: "Himachal Pradesh",
    specializations: ["Travel Reels", "Influencer Marketing"],
    rating: 4.6,
    reviewCount: 41,
    verified: true,
    about:
      "Solo female traveler, 145K followers, focused on slow travel & sustainable homestays.",
    services: ["Long-form reviews", "Newsletter features", "Story takeovers"],
    experience: "4+ years",
    languages: ["English", "Hindi"],
    phone: "+91 7018012345",
    whatsapp: "+91 7018012345",
    email: "hi@meerajoshi.in",
    joinedAt: "2024-04-21",
  },
  {
    name: "BandraBites",
    title: "Food Reels Channel — Mumbai",
    category: "content-creators",
    city: "Mumbai",
    region: "Maharashtra",
    specializations: ["Food Photography", "Travel Reels"],
    rating: 4.5,
    reviewCount: 92,
    verified: false,
    about:
      "Hyper-local food coverage of Bandra & Khar. 80K Instagram, average reel hits 200K+ views.",
    services: ["Restaurant features", "Menu drops", "Cafe reviews"],
    experience: "3+ years",
    languages: ["English", "Hindi", "Marathi"],
    phone: "+91 9820334455",
    whatsapp: "+91 9820334455",
    email: "hello@bandrabites.in",
    joinedAt: "2024-07-02",
  },
];

const DMCS_RAW: Omit<Listing, "id" | "avatar" | "cover" | "gallery">[] = [
  {
    name: "Himalayan Wheels",
    title: "Tempo Traveller & SUV Fleet — Manali",
    category: "dmcs-transport",
    city: "Manali",
    region: "Himachal Pradesh",
    specializations: ["Tempo Traveller", "Adventure Tours"],
    rating: 4.8,
    reviewCount: 312,
    verified: true,
    about:
      "18-vehicle fleet including 12-seater Tempo Travellers, 4x4 SUVs, and royal Enfields for Ladakh circuits.",
    services: ["SRT transfers", "Group tours", "Self-drive 4x4"],
    experience: "11+ years",
    languages: ["English", "Hindi"],
    phone: "+91 9418023456",
    whatsapp: "+91 9418024567",
    email: "book@himalayanwheels.in",
    joinedAt: "2024-01-09",
  },
  {
    name: "Goa Shuttle Co.",
    title: "Airport & City Shuttles — Goa",
    category: "dmcs-transport",
    city: "Goa",
    region: "Goa",
    specializations: ["Shuttle Service", "Airport Transfer"],
    rating: 4.7,
    reviewCount: 478,
    verified: true,
    about:
      "Hourly airport shuttles between Dabolim, Mopa, and 40+ partner hotels. Live tracking, fixed-price fares.",
    services: ["Airport transfers", "Hotel-to-beach shuttles", "Weddings transport"],
    experience: "9+ years",
    languages: ["English", "Hindi", "Konkani"],
    phone: "+91 8322345678",
    whatsapp: "+91 8322345679",
    email: "ride@goashuttle.in",
    joinedAt: "2024-02-25",
  },
  {
    name: "Royal Rides Varanasi",
    title: "Luxury Coach & Wedding Cars — UP",
    category: "dmcs-transport",
    city: "Varanasi",
    region: "Uttar Pradesh",
    specializations: ["Luxury Coach", "Wedding Transport"],
    rating: 4.6,
    reviewCount: 167,
    verified: true,
    about:
      "Vintage Ambassador fleet for baraats, 32-seater luxury coaches for wedding guests, and 24x7 city transfers.",
    services: ["Baraat cars", "Guest coaches", "City sightseeing"],
    experience: "14+ years",
    languages: ["English", "Hindi", "Bhojpuri"],
    phone: "+91 9839012345",
    whatsapp: "+91 9839012345",
    email: "book@royalrides.in",
    joinedAt: "2024-03-14",
  },
  {
    name: "Kerala Backwater DMC",
    title: "Houseboat & Resort DMC — Alleppey",
    category: "dmcs-transport",
    city: "Kochi",
    region: "Kerala",
    specializations: ["Luxury Coach", "Adventure Tours"],
    rating: 4.9,
    reviewCount: 203,
    verified: true,
    about:
      "B2B-only DMC. 22 premium houseboats, 8 resort partners, fully insured packages for foreign tour operators.",
    services: ["B2B itineraries", "FIT packages", "Group charters"],
    experience: "16+ years",
    languages: ["English", "Hindi", "Malayalam", "German"],
    phone: "+91 9447012345",
    whatsapp: "+91 9447012345",
    email: "ops@kbwdmc.com",
    joinedAt: "2024-01-30",
  },
  {
    name: "Andaman Ferry Connect",
    title: "Inter-Island Ferry & Speedboat Network",
    category: "dmcs-transport",
    city: "Andaman",
    region: "Andaman & Nicobar",
    specializations: ["Shuttle Service", "Airport Transfer"],
    rating: 4.5,
    reviewCount: 124,
    verified: false,
    about:
      "Daily ferries between Port Blair, Havelock, and Neil. Speedboat charters for private group transfers.",
    services: ["Ferry tickets", "Speedboat charters", "Hotel transfers"],
    experience: "6+ years",
    languages: ["English", "Hindi", "Tamil"],
    phone: "+91 9531812345",
    whatsapp: "+91 9531812345",
    email: "tickets@andamanferry.in",
    joinedAt: "2024-05-17",
  },
];

const JOBS_RAW: Omit<Listing, "id" | "avatar" | "cover" | "gallery">[] = [
  {
    name: "Rohit Sharma",
    title: "Front Office Associate — 4 yrs exp",
    category: "job-seekers",
    city: "Goa",
    region: "Goa",
    specializations: ["Front Office"],
    rating: 4.7,
    reviewCount: 12,
    verified: true,
    about:
      "Front office associate with 4 years at 4-star beach resorts in Goa & Kerala. Proficient in Opera PMS, guest relations, upsell.",
    services: [
      "Guest check-in/check-out",
      "Opera PMS",
      "Upsell & loyalty programs",
    ],
    experience: "4 years",
    languages: ["English", "Hindi", "Konkani"],
    phone: "+91 9876543210",
    whatsapp: "+91 9876543210",
    email: "rohit.s@hospitalitymail.in",
    role: "Front Office Associate",
    joinedAt: "2024-06-01",
  },
  {
    name: "Anjali Nair",
    title: "Pastry Chef — 6 yrs exp, Mumbai-based",
    category: "job-seekers",
    city: "Mumbai",
    region: "Maharashtra",
    specializations: ["Chef"],
    rating: 4.9,
    reviewCount: 18,
    verified: true,
    about:
      "Pastry chef trained at Le Cordon Bleu London. Specialised in modern entremets, sugar art, and banquet dessert buffets.",
    services: ["Pastry kitchen ops", "Menu R&D", "Banquet buffets"],
    experience: "6 years",
    languages: ["English", "Hindi", "Malayalam"],
    phone: "+91 9987654321",
    whatsapp: "+91 9987654321",
    email: "anjalinair.pastry@gmail.com",
    role: "Pastry Chef",
    joinedAt: "2024-05-19",
  },
  {
    name: "Vikram Singh",
    title: "Tour Manager — Ladakh Specialist",
    category: "job-seekers",
    city: "Leh",
    region: "Ladakh",
    specializations: ["Tour Manager"],
    rating: 4.8,
    reviewCount: 27,
    verified: true,
    about:
      "Certified mountaineer, 8 seasons guiding group tours across Ladakh, Zanskar, Spiti. First-aid & high-altitude trained.",
    services: ["Group tour leading", "Itinerary planning", "Emergency response"],
    experience: "8 years",
    languages: ["English", "Hindi", "Ladakhi"],
    phone: "+91 9419012345",
    whatsapp: "+91 9419012345",
    email: "vikram@highaltitudeguides.in",
    role: "Tour Manager",
    joinedAt: "2024-04-04",
  },
  {
    name: "Sneha Kapoor",
    title: "Travel Consultant — Outbound FIT",
    category: "job-seekers",
    city: "Delhi",
    region: "Delhi NCR",
    specializations: ["Travel Consultant"],
    rating: 4.6,
    reviewCount: 9,
    verified: true,
    about:
      "5 years designing custom outbound itineraries for HNIs. Strong on Europe, Japan, South-East Asia. Galileo & Amadeus certified.",
    services: ["Custom FIT", "Visa assistance", "Cruise bookings"],
    experience: "5 years",
    languages: ["English", "Hindi", "French"],
    phone: "+91 9911556677",
    whatsapp: "+91 9911556677",
    email: "sneha.k@travelpro.in",
    role: "Travel Consultant",
    joinedAt: "2024-06-12",
  },
  {
    name: "Ravi Yadav",
    title: "Housekeeping Supervisor — 5 yrs",
    category: "job-seekers",
    city: "Jaipur",
    region: "Rajasthan",
    specializations: ["Housekeeping"],
    rating: 4.5,
    reviewCount: 7,
    verified: false,
    about:
      "Supervisor with 5 years in heritage properties. Trained in eco-friendly housekeeping, linen management, and team leadership.",
    services: ["Housekeeping supervision", "Staff training", "Inventory mgmt"],
    experience: "5 years",
    languages: ["Hindi", "English"],
    phone: "+91 9785012345",
    whatsapp: "+91 9785012345",
    email: "raviyadav.hk@gmail.com",
    role: "Housekeeping Supervisor",
    joinedAt: "2024-07-08",
  },
  {
    name: "Karthik Raj",
    title: "Tourist Vehicle Driver — Tamil Nadu",
    category: "job-seekers",
    city: "Chennai",
    region: "Tamil Nadu",
    specializations: ["Driver"],
    rating: 4.8,
    reviewCount: 34,
    verified: true,
    about:
      "Clean-licensed driver with own Innova Crysta. 9 years driving tour groups across Tamil Nadu, Kerala, Karnataka.",
    services: ["Outstation tours", "Airport transfers", "Wedding transport"],
    experience: "9 years",
    languages: ["Tamil", "English", "Hindi"],
    phone: "+91 9884012345",
    whatsapp: "+91 9884012345",
    email: "karthik.driver@outlook.com",
    role: "Tourist Vehicle Driver",
    joinedAt: "2024-03-22",
  },
];

function buildListings(): Listing[] {
  const all = [
    ...HOTELS_RAW.map((l, i) => ({ ...l, _i: i })),
    ...CREATORS_RAW.map((l, i) => ({ ...l, _i: i })),
    ...DMCS_RAW.map((l, i) => ({ ...l, _i: i })),
    ...JOBS_RAW.map((l, i) => ({ ...l, _i: i })),
  ];

  let counter = 0;
  return all.map((raw) => {
    const { _i, ...rest } = raw;
    const idx = counter++;
    return {
      ...rest,
      id: `${rest.category}-${idx + 1}`,
      avatar: AVATARS[idx % AVATARS.length],
      cover: pickCover(idx),
      gallery: [
        pickCover(idx + 1),
        pickCover(idx + 2),
        pickCover(idx + 3),
        pickCover(idx + 4),
      ],
    } satisfies Listing;
  });
}

export const LISTINGS: Listing[] = buildListings();

export function getListingById(id: string): Listing | undefined {
  return LISTINGS.find((l) => l.id === id);
}

export function getRelatedListings(id: string, limit = 3): Listing[] {
  const target = getListingById(id);
  if (!target) return [];
  return LISTINGS.filter(
    (l) => l.category === target.category && l.id !== target.id,
  ).slice(0, limit);
}