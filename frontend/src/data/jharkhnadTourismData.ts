// Tourism data extracted from jharkhand.sbs website
export interface TourismDestination {
  id: number;
  name: string;
  location: string;
  image: string;
  rating: number;
  duration: string;
  description: string;
  highlights: string[];
  category: 'nature' | 'heritage' | 'religious' | 'adventure' | 'cultural' | 'water';
  sourceUrl?: string;
}

export interface CulturalExperience {
  id: number;
  title: string;
  description: string;
  duration: string;
  participants: string;
  season: string;
  location: string;
  highlights: string[];
  price: string;
  category: 'cultural' | 'tribal' | 'religious' | 'nature';
}

export interface EmergencyContact {
  title: string;
  number: string;
  type: 'emergency' | 'tourism' | 'transport';
}

// Real destinations from jharkhand.sbs
export const tourismDestinations: TourismDestination[] = [
  {
    id: 1,
    name: "Baba Baidyanath Dham",
    location: "Deoghar",
    image: "https://baidyanathnagri.com/wp-content/uploads/2022/01/bababaidyabathdham-1.jpg",
    rating: 4.9,
    duration: "1-2 Days",
    description: "One of India's 12 Jyotirlingas and a major Shiva pilgrimage site, attracting millions of devotees annually.",
    highlights: ["Jyotirlinga Temple", "Sacred Rituals", "Pilgrimage Experience", "Spiritual Atmosphere"],
    category: 'religious',
    sourceUrl: "https://jharkhand.sbs/place/baidyanath-temple"
  },
  {
    id: 2,
    name: "Trikut Hills (Trikut Pahar)",
    location: "Deoghar",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Trikut_Hills.jpg/500px-Trikut_Hills.jpg",
    rating: 4.7,
    duration: "1 Day",
    description: "Three-peaked hill from the Ramayana, offering excellent trekking opportunities and panoramic views.",
    highlights: ["Ropeway Ride", "Trekking", "Panoramic Views", "Ramayana Connection"],
    category: 'adventure',
    sourceUrl: "https://jharkhand.sbs/place/trikut-hill"
  },
  {
    id: 3,
    name: "Naulakha Mandir",
    location: "Deoghar",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/01/Naulakha_Temple.jpg",
    rating: 4.6,
    duration: "Half Day",
    description: "Majestic Radha-Krishna temple built in 1940, resembling Belur Math with beautiful architecture.",
    highlights: ["Temple Architecture", "Radha-Krishna Worship", "Belur Math Style", "Peaceful Environment"],
    category: 'religious',
    sourceUrl: "https://jharkhand.sbs/place/naulakha-mandir"
  },
  {
    id: 4,
    name: "Massanjore Dam",
    location: "Dumka",
    image: "https://jharkhand.sbs/images/places/324231134_183657027598723_50202459.jpeg",
    rating: 4.5,
    duration: "1-2 Days",
    description: "A scenic dam surrounded by hills and forests, perfect for picnics and nature outings.",
    highlights: ["Scenic Beauty", "Boating", "Picnic Spots", "Photography"],
    category: 'nature',
    sourceUrl: "https://jharkhand.sbs/place/massanjore-dam"
  },
  {
    id: 5,
    name: "Sita Fall",
    location: "Damodar River",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Sita_falls_054.jpg/500px-Sita_falls_054.jpg",
    rating: 4.4,
    duration: "Half Day",
    description: "A picturesque waterfall on the Damodar River, ideal for nature lovers and photography enthusiasts.",
    highlights: ["Waterfall", "Natural Beauty", "Photography", "Peaceful Environment"],
    category: 'nature',
    sourceUrl: "https://jharkhand.sbs/place/sita-fall"
  },
  {
    id: 6,
    name: "Luguburu Ghantabari",
    location: "Lugu Hill",
    image: "https://cdn.s3waas.gov.in/s3a760880003e7ddedfef56acb3b09697f/uploads/bfi_thumb/2021020465-p2d4m7anwt1027dhhps3clkd68k9i1v3vub21ypjt6.jpg",
    rating: 4.3,
    duration: "Half Day",
    description: "A sacred tribal site at the foothills of Lugu Hill, known for its cultural and spiritual significance.",
    highlights: ["Tribal Heritage", "Sacred Site", "Cultural Significance", "Hill Views"],
    category: 'cultural',
    sourceUrl: "https://jharkhand.sbs/place/luguburu-ghantabari"
  },
  {
    id: 7,
    name: "Malooti Temples",
    location: "Heritage Site",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Temples_of_Maluti.JPG/500px-Temples_of_Maluti.JPG",
    rating: 4.2,
    duration: "1 Day",
    description: "A heritage site with terracotta temples showcasing unique Bengal-style architecture.",
    highlights: ["Terracotta Art", "Bengal Architecture", "Heritage Site", "Ancient Temples"],
    category: 'heritage',
    sourceUrl: "https://jharkhand.sbs/place/malooti-temples"
  },
  {
    id: 8,
    name: "Chechaka Dham",
    location: "Chechakeshwar",
    image: "https://images.news18.com/ibnkhabar/uploads/2022/12/2291793_HYP_0_FEATUREIMG_20221221_233408.jpg",
    rating: 4.4,
    duration: "Half Day",
    description: "A revered Shiva temple known as Mini Baba Dham, popular among local devotees.",
    highlights: ["Shiva Temple", "Religious Significance", "Local Pilgrimage", "Peaceful Atmosphere"],
    category: 'religious',
    sourceUrl: "https://jharkhand.sbs/place/chechaka-dham"
  },
  {
    id: 9,
    name: "Massanjore Eco Cottages",
    location: "Massanjore Dam",
    image: "https://indianmasterminds.com/wp-content/uploads/2025/02/Massanjore-eco-cottage-2-scaled.jpg",
    rating: 4.6,
    duration: "1-3 Days",
    description: "Eco-friendly wooden cottages overlooking Massanjore Dam, offering a sustainable retreat amidst nature.",
    highlights: ["Eco-friendly Stay", "Dam Views", "Sustainable Tourism", "Nature Retreat"],
    category: 'adventure',
    sourceUrl: "https://jharkhand.sbs/place/massanjore-eco-cottages"
  }
];

// Real cultural experiences based on jharkhand.sbs data
export const culturalExperiences: CulturalExperience[] = [
  {
    id: 1,
    title: "Luguburu Ghantabari Tribal Experience",
    description: "Visit the sacred tribal site at Lugu Hill and learn about indigenous culture and spiritual practices",
    duration: "Full Day",
    participants: "5-15 people",
    season: "October-March",
    location: "Lugu Hill",
    highlights: ["Tribal Rituals", "Sacred Site Visit", "Cultural Stories", "Hill Trekking"],
    price: "₹2,500/person",
    category: 'tribal'
  },
  {
    id: 2,
    title: "Chechaka Dham Religious Journey",
    description: "Experience the spiritual atmosphere of Mini Baba Dham and participate in traditional worship",
    duration: "Half Day",
    participants: "2-20 people",
    season: "Year Round",
    location: "Chechakeshwar",
    highlights: ["Temple Worship", "Religious Ceremonies", "Spiritual Guidance", "Local Traditions"],
    price: "₹1,800/person",
    category: 'religious'
  },
  {
    id: 3,
    title: "Malooti Heritage Walk",
    description: "Explore the ancient terracotta temples and learn about Bengal-style architecture",
    duration: "Half Day",
    participants: "8-25 people",
    season: "November-February",
    location: "Malooti Temples",
    highlights: ["Terracotta Art", "Architecture Tour", "Historical Stories", "Photography"],
    price: "₹1,500/person",
    category: 'cultural'
  },
  {
    id: 4,
    title: "Massanjore Nature Retreat",
    description: "Stay in eco-cottages and experience sustainable tourism with nature activities",
    duration: "2-3 Days",
    participants: "2-8 people",
    season: "October-April",
    location: "Massanjore Dam",
    highlights: ["Eco-living", "Nature Walks", "Sustainable Practices", "Dam Activities"],
    price: "₹4,200/person",
    category: 'nature'
  }
];

// Emergency contacts from jharkhand.sbs
export const emergencyContacts: EmergencyContact[] = [
  {
    title: "Tourist Information Center",
    number: "0651-2400496",
    type: 'tourism'
  },
  {
    title: "Jharkhand Tourism Office",
    number: "0651-2331828",
    type: 'tourism'
  },
  {
    title: "Emergency Services",
    number: "112",
    type: 'emergency'
  },
  {
    title: "Police Helpline",
    number: "100",
    type: 'emergency'
  },
  {
    title: "Ambulance",
    number: "102",
    type: 'emergency'
  },
  {
    title: "Railway Enquiry",
    number: "139",
    type: 'transport'
  }
];

// Tourism categories from jharkhand.sbs
export const tourismCategories = [
  {
    name: "Nature & Wildlife",
    description: "Explore natural landscapes, waterfalls, and wildlife",
    destinations: tourismDestinations.filter(dest => dest.category === 'nature')
  },
  {
    name: "Religious & Spiritual",
    description: "Visit sacred temples and spiritual sites",
    destinations: tourismDestinations.filter(dest => dest.category === 'religious')
  },
  {
    name: "Cultural & Tribal",
    description: "Experience tribal heritage and cultural sites",
    destinations: tourismDestinations.filter(dest => dest.category === 'cultural')
  },
  {
    name: "Adventure & Trekking",
    description: "Enjoy trekking, adventure sports, and eco-tourism",
    destinations: tourismDestinations.filter(dest => dest.category === 'adventure')
  },
  {
    name: "Historical & Heritage",
    description: "Discover historical monuments and heritage sites",
    destinations: tourismDestinations.filter(dest => dest.category === 'heritage')
  }
];
