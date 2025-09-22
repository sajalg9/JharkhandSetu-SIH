// AI Trip Planner Types and Interfaces

export interface TripPreferences {
  destination: string;
  startDate: string;
  endDate: string;
  duration: number;
  budget: {
    min: number;
    max: number;
    currency: string;
  };
  groupSize: number;
  groupType: 'solo' | 'couple' | 'family' | 'friends' | 'group';
  travelStyle: 'adventure' | 'cultural' | 'relaxation' | 'wildlife' | 'spiritual' | 'mixed';
  accommodationType: 'budget' | 'mid-range' | 'luxury' | 'mixed';
  transportMode: 'car' | 'train' | 'bus' | 'flight' | 'mixed';
  interests: string[];
  accessibility: boolean;
  dietaryRestrictions: string[];
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'ai' | 'system';
  content: string;
  timestamp: Date;
  isTyping?: boolean;
  attachments?: MessageAttachment[];
}

export interface MessageAttachment {
  type: 'itinerary' | 'map' | 'image' | 'document';
  content: any;
  title: string;
}

export interface DayItinerary {
  day: number;
  date: string;
  title: string;
  description: string;
  activities: Activity[];
  accommodation: AccommodationSuggestion;
  totalCost: number;
  travelDistance: number;
  weather: WeatherInfo;
}

export interface Activity {
  id: string;
  time: string;
  duration: number;
  title: string;
  description: string;
  location: Location;
  category: 'sightseeing' | 'adventure' | 'cultural' | 'religious' | 'food' | 'shopping' | 'rest';
  cost: {
    amount: number;
    currency: string;
    breakdown: CostBreakdown[];
  };
  difficulty: 'easy' | 'moderate' | 'challenging';
  tips: string[];
  bookingInfo?: BookingInfo;
  images: string[];
}

export interface Location {
  name: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  type: 'attraction' | 'restaurant' | 'accommodation' | 'transport';
  rating: number;
  reviews: number;
}

export interface AccommodationSuggestion {
  name: string;
  type: 'hotel' | 'resort' | 'homestay' | 'guesthouse' | 'hostel';
  location: Location;
  priceRange: {
    min: number;
    max: number;
    currency: string;
  };
  amenities: string[];
  rating: number;
  images: string[];
  bookingLink?: string;
  specialOffers?: string[];
}

export interface CostBreakdown {
  item: string;
  amount: number;
  currency: string;
  type: 'accommodation' | 'food' | 'transport' | 'activities' | 'shopping' | 'misc';
}

export interface BookingInfo {
  isBookingRequired: boolean;
  bookingLink?: string;
  contactInfo?: string;
  advanceBookingDays?: number;
  cancellationPolicy?: string;
}

export interface WeatherInfo {
  date: string;
  temperature: {
    min: number;
    max: number;
    unit: string;
  };
  condition: string;
  humidity: number;
  precipitation: number;
  windSpeed: number;
  advice: string;
}

export interface CompleteItinerary {
  id: string;
  title: string;
  description: string;
  preferences: TripPreferences;
  days: DayItinerary[];
  totalCost: {
    amount: number;
    currency: string;
    breakdown: CostBreakdown[];
  };
  highlights: string[];
  tips: string[];
  emergencyContacts: EmergencyContact[];
  localGuides: LocalGuide[];
  createdAt: Date;
  updatedAt: Date;
  isShared: boolean;
  shareId?: string;
}

export interface EmergencyContact {
  type: 'police' | 'hospital' | 'tourist-helpline' | 'fire' | 'embassy';
  name: string;
  phone: string;
  address?: string;
  available24x7: boolean;
}

export interface LocalGuide {
  id: string;
  name: string;
  experience: number;
  rating: number;
  specialties: string[];
  languages: string[];
  contact: {
    phone?: string;
    email?: string;
    whatsapp?: string;
  };
  priceRange: {
    min: number;
    max: number;
    currency: string;
    per: 'day' | 'hour' | 'trip';
  };
  reviews: GuideReview[];
  isVerified: boolean;
  image?: string;
}

export interface GuideReview {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: Date;
  tripType: string;
}

export interface GeminiResponse {
  itinerary?: CompleteItinerary;
  message: string;
  suggestions?: string[];
  followUpQuestions?: string[];
  error?: string;
}

export interface AITripPlannerState {
  preferences: Partial<TripPreferences>;
  chatHistory: ChatMessage[];
  currentItinerary?: CompleteItinerary;
  isLoading: boolean;
  isTyping: boolean;
  error?: string;
  savedItineraries: CompleteItinerary[];
}

export interface JharkhandDestination {
  name: string;
  district: string;
  category: string[];
  bestSeason: string[];
  accessibility: 'easy' | 'moderate' | 'difficult';
  description: string;
  highlights: string[];
  nearbyAttractions: string[];
}

// Jharkhand-specific data
export const JHARKHAND_DESTINATIONS: JharkhandDestination[] = [
  {
    name: "Hundru Falls",
    district: "Ranchi",
    category: ["nature", "adventure", "photography"],
    bestSeason: ["monsoon", "winter"],
    accessibility: "moderate",
    description: "Spectacular 98m waterfall, perfect for nature lovers",
    highlights: ["Waterfall photography", "Trekking", "Natural pools"],
    nearbyAttractions: ["Jonha Falls", "Ranchi Lake", "Rock Garden"]
  },
  {
    name: "Betla National Park",
    district: "Latehar",
    category: ["wildlife", "nature", "safari"],
    bestSeason: ["winter", "spring"],
    accessibility: "easy",
    description: "Tiger reserve with diverse wildlife and ancient fort ruins",
    highlights: ["Tiger safari", "Palamau Fort", "Wildlife photography"],
    nearbyAttractions: ["Kechki", "Dalma Wildlife Sanctuary"]
  },
  {
    name: "Deoghar",
    district: "Deoghar",
    category: ["religious", "spiritual", "cultural"],
    bestSeason: ["winter", "monsoon"],
    accessibility: "easy",
    description: "Sacred city with ancient Baidyanath Temple",
    highlights: ["Baidyanath Jyotirlinga", "Naulakha Mandir", "Spiritual experience"],
    nearbyAttractions: ["Basukinath", "Trikut Pahar", "Mayurbhanj"]
  },
  {
    name: "Netarhat",
    district: "Latehar",
    category: ["hill-station", "nature", "relaxation"],
    bestSeason: ["winter", "summer"],
    accessibility: "moderate",
    description: "Hill station known as Queen of Chotanagpur",
    highlights: ["Sunset/Sunrise views", "Cool climate", "Magnolia Point"],
    nearbyAttractions: ["Koel View Point", "Upper Ghaghri Falls"]
  }
];

export const CULTURAL_EXPERIENCES = [
  "Tribal dance performances",
  "Traditional handicraft workshops",
  "Local cuisine experiences",
  "Village homestays",
  "Tribal art galleries",
  "Folk music sessions",
  "Traditional festivals",
  "Craft markets"
];

export const SEASONAL_RECOMMENDATIONS = {
  winter: {
    months: ["November", "December", "January", "February"],
    benefits: ["Pleasant weather", "Clear skies", "Perfect for sightseeing"],
    activities: ["Wildlife safari", "Trekking", "Cultural tours", "Photography"],
    clothing: ["Light woolens", "Jackets for early morning/evening"]
  },
  summer: {
    months: ["March", "April", "May"],
    benefits: ["Longer days", "Hill stations are pleasant"],
    activities: ["Hill station visits", "Indoor cultural activities"],
    clothing: ["Light cotton clothes", "Sun protection"]
  },
  monsoon: {
    months: ["June", "July", "August", "September"],
    benefits: ["Lush green landscapes", "Waterfalls at full glory"],
    activities: ["Waterfall visits", "Photography", "Spiritual tours"],
    clothing: ["Rainwear", "Waterproof shoes", "Quick-dry clothes"]
  },
  postMonsoon: {
    months: ["October"],
    benefits: ["Fresh air", "Green scenery", "Moderate weather"],
    activities: ["All outdoor activities", "Festival celebrations"],
    clothing: ["Light clothes", "Light jacket for evenings"]
  }
};