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

// Comprehensive tourism destinations across Jharkhand
export const tourismDestinations: TourismDestination[] = [
  // NATURE & WILDLIFE DESTINATIONS
  {
    id: 1,
    name: "Betla National Park",
    location: "Latehar",
    image: "https://currentaffairs.adda247.com/wp-content/uploads/multisite/sites/5/2025/07/23111157/In-Which-State-is-Betla-National-Park-Located.png",
    rating: 4.5,
    duration: "2-3 Days",
    description: "Home to tigers, elephants, and diverse wildlife in the Chota Nagpur plateau. One of Jharkhand's premier wildlife destinations.",
    highlights: ["Tiger Safari", "Elephant Spotting", "Wildlife Photography", "Nature Trails", "Birding"],
    category: 'nature'
  },
  {
    id: 2,
    name: "Hundru Falls",
    location: "Ranchi",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Hundru_Falls%2C_Jharkhand%2C_India_4.jpg/500px-Hundru_Falls%2C_Jharkhand%2C_India_4.jpg",
    rating: 4.7,
    duration: "Half Day",
    description: "A spectacular 98-meter waterfall formed by the Subarnarekha River, surrounded by lush green forests.",
    highlights: ["98m High Waterfall", "Subarnarekha River", "Photography", "Picnicking", "Natural Pool"],
    category: 'nature'
  },
  {
    id: 3,
    name: "Dalma Wildlife Sanctuary",
    location: "Jamshedpur",
    image: "https://d3sftlgbtusmnv.cloudfront.net/blog/wp-content/uploads/2024/09/Dalma-Wildlife-Sanctuary-Cover-Photo-840x425.jpg",
    rating: 4.3,
    duration: "1-2 Days",
    description: "Famous for wild elephants and offering panoramic views. Known for elephant migration corridor.",
    highlights: ["Elephant Herds", "Hill Views", "Trekking", "Wildlife Safari", "Tribal Villages"],
    category: 'nature'
  },
  {
    id: 4,
    name: "Dassam Falls",
    location: "Ranchi",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Dassam_falls.jpg/500px-Dassam_falls.jpg",
    rating: 4.6,
    duration: "Half Day",
    description: "A beautiful cascade falling from 144 feet, perfect for adventure enthusiasts and nature lovers.",
    highlights: ["144 feet Cascade", "Rock Climbing", "Photography", "Natural Beauty", "Monsoon Spectacle"],
    category: 'nature'
  },
  {
    id: 5,
    name: "Hazaribagh Wildlife Sanctuary",
    location: "Hazaribagh",
    image: "https://images.unsplash.com/photo-1549366021-9f761d040a94?w=800&h=600&fit=crop&crop=center",
    rating: 4.2,
    duration: "1-2 Days",
    description: "Rich biodiversity with sambhar, nilgai, and various bird species in deciduous forests.",
    highlights: ["Sambhar Deer", "Bird Watching", "Jeep Safari", "Forest Trails", "Nature Photography"],
    category: 'nature'
  },
  {
    id: 6,
    name: "Jonha Falls (Gautamdhara)",
    location: "Ranchi",
    image: "https://www.oyorooms.com/travel-guide/wp-content/uploads/2019/03/Jonha-Falls.jpg",
    rating: 4.4,
    duration: "Half Day",
    description: "A sacred waterfall where Buddha is believed to have bathed, surrounded by dense forests.",
    highlights: ["Sacred Waterfall", "Buddha Connection", "Temple Visit", "Natural Pool", "Spiritual Ambiance"],
    category: 'nature'
  },
  {
    id: 7,
    name: "Massanjore Dam",
    location: "Dumka",
    image: "https://www.india.com/wp-content/uploads/2016/04/Massanjore-Dam.jpg",
    rating: 4.5,
    duration: "1-2 Days",
    description: "A scenic dam surrounded by hills and forests, perfect for picnics and water activities.",
    highlights: ["Scenic Beauty", "Boating", "Picnic Spots", "Photography", "Hill Views"],
    category: 'nature'
  },

  // RELIGIOUS & SPIRITUAL DESTINATIONS
  {
    id: 8,
    name: "Baba Baidyanath Dham",
    location: "Deoghar",
    image: "https://static.theprint.in/wp-content/uploads/2020/08/baidyanath-temple.jpg",
    rating: 4.9,
    duration: "1-2 Days",
    description: "One of India's 12 Jyotirlingas and a major Shiva pilgrimage site, attracting millions of devotees annually.",
    highlights: ["Jyotirlinga Temple", "Sacred Rituals", "Pilgrimage Experience", "Spiritual Atmosphere", "Annual Kanwar Yatra"],
    category: 'religious'
  },
  {
    id: 9,
    name: "Naulakha Mandir",
    location: "Deoghar",
    image: "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=800&h=600&fit=crop&crop=center",
    rating: 4.6,
    duration: "Half Day",
    description: "Majestic Radha-Krishna temple built in 1940, resembling Belur Math with beautiful architecture.",
    highlights: ["Temple Architecture", "Radha-Krishna Worship", "Belur Math Style", "Peaceful Environment", "Cultural Heritage"],
    category: 'religious'
  },
  {
    id: 10,
    name: "Chechaka Dham",
    location: "Chechakeshwar",
    image: "https://images.unsplash.com/photo-1588916903452-559d5bd4c3d2?w=800&h=600&fit=crop&crop=center",
    rating: 4.4,
    duration: "Half Day",
    description: "A revered Shiva temple known as Mini Baba Dham, popular among local devotees.",
    highlights: ["Shiva Temple", "Religious Significance", "Local Pilgrimage", "Peaceful Atmosphere", "Traditional Rituals"],
    category: 'religious'
  },
  {
    id: 11,
    name: "Parasnath Hill (Shikharji)",
    location: "Giridih",
    image: "https://www.jaintourism.org/images/parasnath-hill-jharkhand.jpg",
    rating: 4.8,
    duration: "2-3 Days",
    description: "Highest peak in Jharkhand and holiest Jain pilgrimage site with 24 temples dedicated to Tirthankaras.",
    highlights: ["Jain Pilgrimage", "Highest Peak", "24 Temples", "Spiritual Trek", "Panoramic Views"],
    category: 'religious'
  },
  {
    id: 12,
    name: "Rajrappa Temple",
    location: "Ramgarh",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=600&fit=crop&crop=center",
    rating: 4.3,
    duration: "Half Day",
    description: "Ancient temple dedicated to Goddess Chinnamasta, located at the confluence of rivers Bhera and Damodar.",
    highlights: ["Goddess Chinnamasta", "River Confluence", "Tantric Temple", "Ancient Architecture", "Religious Festivals"],
    category: 'religious'
  },

  // CULTURAL & TRIBAL DESTINATIONS
  {
    id: 13,
    name: "Luguburu Ghantabari",
    location: "Lugu Hill",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop&crop=center",
    rating: 4.3,
    duration: "Half Day",
    description: "A sacred tribal site at the foothills of Lugu Hill, known for its cultural and spiritual significance.",
    highlights: ["Tribal Heritage", "Sacred Site", "Cultural Significance", "Hill Views", "Traditional Practices"],
    category: 'cultural'
  },
  {
    id: 14,
    name: "Tribal Research Institute Museum",
    location: "Ranchi",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=center",
    rating: 4.1,
    duration: "2-3 Hours",
    description: "Comprehensive museum showcasing the rich cultural heritage of Jharkhand's tribal communities.",
    highlights: ["Tribal Artifacts", "Cultural Heritage", "Traditional Crafts", "Educational Tours", "Art Collections"],
    category: 'cultural'
  },
  {
    id: 15,
    name: "Saranda Forest (Ho Tribal Area)",
    location: "West Singhbhum",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop&crop=center",
    rating: 4.4,
    duration: "2-3 Days",
    description: "Dense sal forest inhabited by Ho tribal community, known for traditional lifestyle and iron ore mining heritage.",
    highlights: ["Ho Tribal Culture", "Sal Forest", "Traditional Lifestyle", "Iron Ore Heritage", "Forest Trekking"],
    category: 'cultural'
  },

  // ADVENTURE & TREKKING DESTINATIONS
  {
    id: 16,
    name: "Trikut Hills (Trikut Pahar)",
    location: "Deoghar",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/c4/7c/5c/trikut-pahar.jpg",
    rating: 4.7,
    duration: "1 Day",
    description: "Three-peaked hill from the Ramayana, offering excellent trekking opportunities and ropeway rides.",
    highlights: ["Ropeway Ride", "Trekking", "Panoramic Views", "Ramayana Connection", "Adventure Sports"],
    category: 'adventure'
  },
  {
    id: 17,
    name: "Netarhat Hill Station",
    location: "Latehar",
    image: "https://www.holidify.com/images/cmsuploads/compressed/shutterstock_1041804734_20190325170428.jpg",
    rating: 4.6,
    duration: "2-3 Days",
    description: "Queen of Chotanagpur, famous for sunrise and sunset views, cool climate, and dense forests.",
    highlights: ["Sunrise Point", "Sunset Views", "Cool Climate", "Forest Trails", "Photography"],
    category: 'adventure'
  },
  {
    id: 18,
    name: "Massanjore Eco Cottages",
    location: "Massanjore Dam",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop&crop=center",
    rating: 4.6,
    duration: "1-3 Days",
    description: "Eco-friendly wooden cottages overlooking Massanjore Dam, offering sustainable adventure tourism.",
    highlights: ["Eco-friendly Stay", "Dam Views", "Sustainable Tourism", "Nature Retreat", "Adventure Activities"],
    category: 'adventure'
  },
  {
    id: 19,
    name: "Rock Garden (Ranchi)",
    location: "Ranchi",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&h=600&fit=crop&crop=center",
    rating: 4.2,
    duration: "2-3 Hours",
    description: "Artificial garden with waterfalls, rock formations, and adventure activities for families.",
    highlights: ["Artificial Waterfalls", "Rock Formations", "Adventure Activities", "Family Fun", "Boating"],
    category: 'adventure'
  },
  {
    id: 20,
    name: "Chandil Dam",
    location: "Seraikela-Kharsawan",
    image: "https://www.eastmojo.com/wp-content/uploads/2021/02/Chandil-Dam.jpg",
    rating: 4.3,
    duration: "1 Day",
    description: "Multi-purpose dam offering water sports, boating, and scenic beauty with surrounding hills.",
    highlights: ["Water Sports", "Boating", "Scenic Beauty", "Dam Engineering", "Hill Views"],
    category: 'adventure'
  },

  // HISTORICAL & HERITAGE DESTINATIONS
  {
    id: 21,
    name: "Malooti Temples",
    location: "Maluti",
    image: "https://www.euttaranchal.com/tourism/photos/maluti-temple-2153710.jpg",
    rating: 4.2,
    duration: "1 Day",
    description: "A heritage village with 108 terracotta temples showcasing unique Bengal-style architecture from 17th-19th century.",
    highlights: ["Terracotta Art", "Bengal Architecture", "Heritage Village", "Ancient Temples", "Archaeological Significance"],
    category: 'heritage'
  },
  {
    id: 22,
    name: "Jagannath Temple (Ranchi)",
    location: "Ranchi",
    image: "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=800&h=600&fit=crop&crop=center",
    rating: 4.4,
    duration: "2-3 Hours",
    description: "Replica of famous Puri Jagannath Temple, built in 1691, showcasing Kalinga architecture.",
    highlights: ["Kalinga Architecture", "Historical Temple", "Annual Rath Yatra", "Cultural Heritage", "Religious Festivals"],
    category: 'heritage'
  },
  {
    id: 23,
    name: "Palamu Fort",
    location: "Daltonganj",
    image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=800&h=600&fit=crop&crop=center",
    rating: 4.0,
    duration: "2-3 Hours",
    description: "Ancient fort built by Chero kings in 16th century, showcasing medieval architecture and history.",
    highlights: ["Medieval Architecture", "Chero Dynasty", "Historical Ruins", "Archaeological Site", "Scenic Location"],
    category: 'heritage'
  },
  {
    id: 24,
    name: "Sun Temple (Bundu)",
    location: "Bundu",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&h=600&fit=crop&crop=center",
    rating: 4.1,
    duration: "2-3 Hours",
    description: "Ancient Sun temple with unique architecture, built on a hilltop offering panoramic views.",
    highlights: ["Sun Worship", "Hilltop Temple", "Ancient Architecture", "Panoramic Views", "Religious Heritage"],
    category: 'heritage'
  },
  {
    id: 25,
    name: "Itkhori",
    location: "Chatra",
    image: "https://images.unsplash.com/photo-1588916903452-559d5bd4c3d2?w=800&h=600&fit=crop&crop=center",
    rating: 4.3,
    duration: "Half Day",
    description: "Ancient temple complex with archaeological remains dating back to 9th-12th century.",
    highlights: ["Ancient Temples", "Archaeological Remains", "Historical Sculptures", "Medieval Period", "Religious Heritage"],
    category: 'heritage'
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
