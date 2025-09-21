// District data extracted from jharkhand.sbs/districts
export interface District {
  id: number;
  name: string;
  area: number; // in sq km
  blocks: number;
  population: number;
  villages: number;
  image: string;
  exploreUrl: string;
  description?: string;
  attractions?: string[];
  tourismType: ('nature' | 'heritage' | 'religious' | 'adventure' | 'cultural')[];
}

// All 24 districts of Jharkhand with real data from jharkhand.sbs
export const jharkhnadDistricts: District[] = [
  {
    id: 1,
    name: "Bokaro",
    area: 2883,
    blocks: 9,
    population: 2062336,
    villages: 1290,
    image: "https://jharkhand.sbs/images/Bokaro.jpg",
    exploreUrl: "https://jharkhand.sbs/district/bokaro",
    description: "Known for steel production and modern urban development",
    attractions: ["Steel Plant", "City Park", "Garga Dam"],
    tourismType: ['heritage', 'nature']
  },
  {
    id: 2,
    name: "Chatra",
    area: 3706,
    blocks: 12,
    population: 1042886,
    villages: 1470,
    image: "https://jharkhand.sbs/images/2018041993.jpg",
    exploreUrl: "https://jharkhand.sbs/district/chatra",
    description: "Rich in mineral resources with scenic landscapes",
    attractions: ["Hunting Lodge", "Kunda Hills", "Kolhua Hills"],
    tourismType: ['nature', 'adventure']
  },
  {
    id: 3,
    name: "Deoghar",
    area: 2479,
    blocks: 10,
    population: 1491294,
    villages: 2284,
    image: "https://jharkhand.sbs/images/baba-baidyanath-dham-deoghar-odisha-1-attr-hero.jpeg",
    exploreUrl: "https://jharkhand.sbs/district/deoghar",
    description: "Sacred pilgrimage destination famous for Baidyanath Temple",
    attractions: ["Baidyanath Temple", "Naulakha Mandir", "Trikut Hills", "Tapovan"],
    tourismType: ['religious', 'adventure']
  },
  {
    id: 4,
    name: "Dhanbad",
    area: 2040,
    blocks: 8,
    population: 2684487,
    villages: 1142,
    image: "https://jharkhand.sbs/images/pexels-vikashkr50-17971746.jpg",
    exploreUrl: "https://jharkhand.sbs/district/dhanbad",
    description: "Coal capital of India with industrial heritage",
    attractions: ["Coal Mines", "Maithon Dam", "Topchanchi Lake"],
    tourismType: ['heritage', 'nature']
  },
  {
    id: 5,
    name: "Dumka",
    area: 3716,
    blocks: 10,
    population: 1321096,
    villages: 2656,
    image: "https://jharkhand.sbs/images/DJI_0495-1536x2048.jpg",
    exploreUrl: "https://jharkhand.sbs/district/dumka",
    description: "Headquarters of Santhal Pargana with rich tribal culture",
    attractions: ["Massanjore Dam", "Maluti Temples", "Basukinath Temple"],
    tourismType: ['cultural', 'heritage', 'nature']
  },
  {
    id: 6,
    name: "East Singhbhum",
    area: 3533,
    blocks: 11,
    population: 2291032,
    villages: 1813,
    image: "https://jharkhand.sbs/images/Dimna-Lake-Jharkhand.jpg",
    exploreUrl: "https://jharkhand.sbs/district/jamshedpur",
    description: "Home to Jamshedpur, India's first planned industrial city",
    attractions: ["Dimna Lake", "Jubilee Park", "Dalma Wildlife Sanctuary", "XLRI"],
    tourismType: ['nature', 'heritage', 'adventure']
  },
  {
    id: 7,
    name: "Garhwa",
    area: 4093,
    blocks: 19,
    population: 1322784,
    villages: 1534,
    image: "https://jharkhand.sbs/images/Garhwa_fort-_temple.jpg",
    exploreUrl: "https://jharkhand.sbs/district/garhwa",
    description: "Historical district with ancient forts and temples",
    attractions: ["Garhwa Fort", "Ancient Temples", "Fossil Park"],
    tourismType: ['heritage', 'cultural']
  },
  {
    id: 8,
    name: "Giridih",
    area: 4853,
    blocks: 13,
    population: 2445203,
    villages: 2811,
    image: "https://jharkhand.sbs/images/23953905-854a-40f5-b512-a22003829f77.jpg",
    exploreUrl: "https://jharkhand.sbs/district/giridih",
    description: "Known for its hills and natural beauty",
    attractions: ["Parasnath Hills", "Jain Temples", "Usri Falls"],
    tourismType: ['religious', 'nature', 'adventure']
  },
  {
    id: 9,
    name: "Godda",
    area: 2110,
    blocks: 9,
    population: 1312951,
    villages: 2269,
    image: "https://jharkhand.sbs/images/bio-diversity-park-godda-godda-block-road-godda-parks-d6umZ8ygoQ.jpg",
    exploreUrl: "https://jharkhand.sbs/district/godda",
    description: "Rich biodiversity and natural parks",
    attractions: ["Biodiversity Park", "Meenakshi Temple", "Poraiyahat"],
    tourismType: ['nature', 'religious']
  },
  {
    id: 10,
    name: "Gumla",
    area: 5327,
    blocks: 12,
    population: 1025656,
    villages: 968,
    image: "https://jharkhand.sbs/images/baghmunda-waterfall.jpg",
    exploreUrl: "https://jharkhand.sbs/district/gumla",
    description: "Home to beautiful waterfalls and tribal culture",
    attractions: ["Baghmunda Waterfall", "Tribal Villages", "Angrabadi Temple"],
    tourismType: ['nature', 'cultural', 'adventure']
  },
  {
    id: 11,
    name: "Hazaribagh",
    area: 4301,
    blocks: 16,
    population: 1734005,
    villages: 1533,
    image: "https://jharkhand.sbs/images/canary-hill.png",
    exploreUrl: "https://jharkhand.sbs/district/hazaribagh",
    description: "Famous for National Park and scenic beauty",
    attractions: ["Hazaribagh National Park", "Canary Hill", "Konar Dam"],
    tourismType: ['nature', 'adventure']
  },
  {
    id: 12,
    name: "Jamtara",
    area: 1801,
    blocks: 6,
    population: 791042,
    villages: 1181,
    image: "https://jharkhand.sbs/images/jampat.jpg",
    exploreUrl: "https://jharkhand.sbs/district/jamtara",
    description: "Small district with natural beauty",
    attractions: ["Jampat Hills", "Rural Tourism", "Local Crafts"],
    tourismType: ['nature', 'cultural']
  },
  {
    id: 13,
    name: "Khunti",
    area: 2535,
    blocks: 6,
    population: 531885,
    villages: 673,
    image: "https://jharkhand.sbs/images/110-feet-high-pillar.jpeg",
    exploreUrl: "https://jharkhand.sbs/district/khunti",
    description: "Birthplace of tribal leader Birsa Munda",
    attractions: ["Birsa Munda Memorial", "110 feet High Pillar", "Tribal Heritage"],
    tourismType: ['cultural', 'heritage']
  },
  {
    id: 14,
    name: "Koderma",
    area: 1654,
    blocks: 6,
    population: 716259,
    villages: 577,
    image: "https://jharkhand.sbs/images/Radha-Krishna-Temple-koderma.jpeg",
    exploreUrl: "https://jharkhand.sbs/district/kodarma",
    description: "Known for mica mining and temples",
    attractions: ["Radha Krishna Temple", "Mica Mines", "Baba Dham"],
    tourismType: ['religious', 'heritage']
  },
  {
    id: 15,
    name: "Latehar",
    area: 3651,
    blocks: 9,
    population: 726978,
    villages: 923,
    image: "https://jharkhand.sbs/images/9ffc869f0419cc62a4e18896dc9b388b_1000x1000.jpg",
    exploreUrl: "https://jharkhand.sbs/district/latehar",
    description: "Forest-rich district with wildlife",
    attractions: ["Palamau Tiger Reserve", "Dense Forests", "Wildlife Sanctuary"],
    tourismType: ['nature', 'adventure']
  },
  {
    id: 16,
    name: "Lohardaga",
    area: 1491,
    blocks: 5,
    population: 461790,
    villages: 353,
    image: "https://jharkhand.sbs/images/27-no.-pool-bridge.jpeg",
    exploreUrl: "https://jharkhand.sbs/district/lohardaga",
    description: "Known for its bridges and colonial architecture",
    attractions: ["27 No. Pool Bridge", "Colonial Buildings", "Tribal Culture"],
    tourismType: ['heritage', 'cultural']
  },
  {
    id: 17,
    name: "Pakur",
    area: 1805,
    blocks: 6,
    population: 900422,
    villages: 1331,
    image: "https://jharkhand.sbs/images/methodist-church-of-pakur-pakur-churches-tl3fgpympc.jpg",
    exploreUrl: "https://jharkhand.sbs/district/pakur",
    description: "Rich Christian heritage and tribal culture",
    attractions: ["Methodist Church", "Christian Heritage", "Tribal Villages"],
    tourismType: ['heritage', 'cultural', 'religious']
  },
  {
    id: 18,
    name: "Palamu",
    area: 5043,
    blocks: 21,
    population: 1939869,
    villages: 2382,
    image: "https://jharkhand.sbs/images/Palamu.jpg",
    exploreUrl: "https://jharkhand.sbs/district/palamu",
    description: "Home to Betla National Park and historical sites",
    attractions: ["Betla National Park", "Palamu Fort", "Wildlife Safari"],
    tourismType: ['nature', 'heritage', 'adventure']
  },
  {
    id: 19,
    name: "Ramgarh",
    area: 1360,
    blocks: 6,
    population: 949443,
    villages: 351,
    image: "https://jharkhand.sbs/images/1707898054_213633-3-days-tour-to-jharkhand-slider-image.jpeg",
    exploreUrl: "https://jharkhand.sbs/district/ramgarh",
    description: "Hill station with pleasant climate",
    attractions: ["Hill Station", "Pleasant Climate", "Scenic Views"],
    tourismType: ['nature', 'adventure']
  },
  {
    id: 20,
    name: "Ranchi",
    area: 5097,
    blocks: 18,
    population: 2912022,
    villages: 1678,
    image: "https://jharkhand.sbs/images/2018040392-1024x678.jpg",
    exploreUrl: "https://jharkhand.sbs/district/ranchi",
    description: "Capital city with waterfalls and urban attractions",
    attractions: ["Hundru Falls", "Rock Garden", "Tagore Hill", "Ranchi Lake"],
    tourismType: ['nature', 'heritage', 'adventure']
  },
  {
    id: 21,
    name: "Sahebganj",
    area: 2099,
    blocks: 9,
    population: 1032815,
    villages: 1437,
    image: "https://jharkhand.sbs/images/jami-masjid.jpg",
    exploreUrl: "https://jharkhand.sbs/district/sahebganj",
    description: "River port town with Islamic heritage",
    attractions: ["Jami Masjid", "River Ganges", "Boat Rides"],
    tourismType: ['heritage', 'religious']
  },
  {
    id: 22,
    name: "Saraikela Kharsawan",
    area: 2657,
    blocks: 9,
    population: 1063458,
    villages: 828,
    image: "https://jharkhand.sbs/images/Seraikela-Palace.jpg",
    exploreUrl: "https://jharkhand.sbs/district/saraikela-kharsawan",
    description: "Royal heritage with beautiful palaces",
    attractions: ["Saraikela Palace", "Royal Heritage", "Traditional Dance"],
    tourismType: ['heritage', 'cultural']
  },
  {
    id: 23,
    name: "Simdega",
    area: 3761,
    blocks: 10,
    population: 599578,
    villages: 451,
    image: "https://jharkhand.sbs/images/2018052546-olw6vuniqrwk8ykogjwtfcxe3qte4j46zjdfdprvre.jpg",
    exploreUrl: "https://jharkhand.sbs/district/simdega",
    description: "Tribal heartland with rich cultural heritage",
    attractions: ["Tribal Culture", "Traditional Crafts", "Jungle Safaris"],
    tourismType: ['cultural', 'nature']
  },
  {
    id: 24,
    name: "West Singhbhum",
    area: 5291,
    blocks: 18,
    population: 1501619,
    villages: 1720,
    image: "https://jharkhand.sbs/images/tourist-places-in-chaibasa5.png",
    exploreUrl: "https://jharkhand.sbs/district/west-singhbhum",
    description: "Mining district with natural attractions",
    attractions: ["Chaibasa", "Iron Ore Mines", "Tribal Culture"],
    tourismType: ['heritage', 'cultural', 'nature']
  }
];

// Helper functions to get districts by tourism type
export const getDistrictsByTourismType = (type: 'nature' | 'heritage' | 'religious' | 'adventure' | 'cultural') => {
  return jharkhnadDistricts.filter(district => district.tourismType.includes(type));
};

export const getTotalStats = () => {
  return {
    totalDistricts: jharkhnadDistricts.length,
    totalPopulation: jharkhnadDistricts.reduce((sum, district) => sum + district.population, 0),
    totalArea: jharkhnadDistricts.reduce((sum, district) => sum + district.area, 0),
    totalVillages: jharkhnadDistricts.reduce((sum, district) => sum + district.villages, 0),
    totalBlocks: jharkhnadDistricts.reduce((sum, district) => sum + district.blocks, 0)
  };
};