export type TravelCategory =
  | 'Beach'
  | 'Honeymoon'
  | 'Family'
  | 'Adventure'
  | 'City Breaks'
  | 'Cultural'
  | 'Luxury'
  | 'Backpacking'
  | 'International'
  | 'Wellness';

export interface Destination {
  id: string;
  name: string;
  country: string;
  tagline: string;
  description: string;
  image: string;
  startingPrice: number;
  packageCount: number;
  rating: number;
  highlights: string[];
  bestSeason: string;
  featured?: boolean;
}

export interface DayItinerary {
  day: number;
  title: string;
  description: string;
  mealsIncluded: string[];
  activities: string[];
  accommodation: string;
}

export interface Package {
  id: string;
  destinationId: string;
  destinationName: string;
  country: string;
  title: string;
  subtitle: string;
  heroImage: string;
  gallery: string[];
  durationDays: number;
  durationNights: number;
  startingPrice: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  groupSize: string;
  bestSeason: string;
  travelType: TravelCategory;
  hotelRating: number; // e.g. 5 for 5-star
  included: string[];
  notIncluded: string[];
  itinerary: DayItinerary[];
  featured?: boolean;
  isDeal?: boolean;
  dealEndsInHours?: number;
}

export interface Hotel {
  id: string;
  name: string;
  destination: string;
  country: string;
  starRating: number;
  guestRating: number;
  pricePerNight: number;
  image: string;
  location: string;
  amenities: string[];
  description: string;
}

export interface Experience {
  id: string;
  title: string;
  destination: string;
  country: string;
  duration: string;
  price: number;
  rating: number;
  image: string;
  category: string;
  included: string[];
}

export interface TravelGuide {
  id: string;
  title: string;
  slug: string;
  coverImage: string;
  category: string;
  readTime: string;
  publishDate: string;
  author: string;
  summary: string;
  content: string[];
}

export interface Review {
  id: string;
  customerName: string;
  customerCountry: string;
  customerAvatar: string;
  packageName: string;
  rating: number;
  date: string;
  comment: string;
}

export interface CustomTripRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  destination: string;
  startDate: string;
  durationDays: number;
  travelersCount: number;
  budgetPerPerson: number;
  hotelPreference: string;
  activities: string[];
  specialNotes?: string;
  status: 'Pending' | 'In Review' | 'Quoted' | 'Confirmed';
  createdAt: string;
}

export interface Booking {
  id: string; // e.g. TRV-2026-847291
  packageId: string;
  packageTitle: string;
  destinationName: string;
  heroImage: string;
  travelDate: string;
  travelersCount: number;
  roomType: string;
  extras: string[];
  totalAmount: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  bookingDate: string;
  paymentMethod: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  memberSince: string;
}

export interface SearchFilterState {
  destination: string;
  travelType: string;
  minPrice: number;
  maxPrice: number;
  durationDays: number;
  rating: number;
  difficulty: string;
}

export interface AIPlannerInput {
  destination: string;
  startDate: string;
  durationDays: number;
  travelGroup: 'Solo' | 'Couple' | 'Family' | 'Friends' | 'Business';
  budgetLevel: 'Budget ($)' | 'Balanced ($$)' | 'Luxury ($$$)' | 'Ultra Luxury ($$$$)';
  interests: string[];
}

export interface GeneratedItinerary {
  tripTitle: string;
  destination: string;
  durationDays: number;
  estimatedBudget: string;
  recommendedHotels: string[];
  dailyPlan: {
    day: number;
    theme: string;
    morning: string;
    afternoon: string;
    evening: string;
    diningRecommendation: string;
  }[];
  insiderTips: string[];
  packingSuggestions: string[];
}
