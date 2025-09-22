import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Camera, Users, Clock, Music, Palette, Globe } from "lucide-react";
import { getDistrictsByTourismType } from "@/data/districtsData";
import { culturalExperiences } from "@/data/jharkhnadTourismData";

const CulturalTourism = () => {
  // Get cultural-focused districts
  const culturalDistricts = getDistrictsByTourismType('cultural');

  // Featured cultural attractions
  const featuredAttractions = [
    {
      id: 1,
      name: "Luguburu Ghantabari",
      location: "Lugu Hill",
      image: "https://cdn.s3waas.gov.in/s3a760880003e7ddedfef56acb3b09697f/uploads/2018/04/2018052568-1024x682.jpg",
      description: "Sacred tribal site at the foothills of Lugu Hill, known for its cultural and spiritual significance",
      highlights: ["Tribal Rituals", "Sacred Grove", "Cultural Heritage", "Hill Views"],
      bestTime: "October - March",
      tribe: "Santhal Community",
      significance: "Sacred Tribal Site",
      activities: ["Cultural Tours", "Tribal Interaction", "Traditional Music"]
    },
    {
      id: 2,
      name: "Birsa Munda Memorial",
      location: "Khunti",
      image: "https://jharkhand.sbs/images/110-feet-high-pillar.jpeg",
      description: "Memorial dedicated to tribal freedom fighter Birsa Munda, the legendary leader of tribal resistance",
      highlights: ["Freedom Fighter Memorial", "Tribal History", "Cultural Museum", "Educational Tours"],
      bestTime: "Year Round",
      tribe: "Munda Community",
      significance: "Tribal Freedom Fighter",
      activities: ["Historical Tours", "Cultural Education", "Museum Visits"]
    },
    {
      id: 3,
      name: "Saraikela Palace",
      location: "Saraikela Kharsawan",
      image: "https://jharkhand.sbs/images/Seraikela-Palace.jpg",
      description: "Royal heritage palace showcasing traditional Chhau dance and royal cultural traditions",
      highlights: ["Royal Palace", "Chhau Dance", "Traditional Arts", "Cultural Programs"],
      bestTime: "November - February",
      tribe: "Royal Heritage",
      significance: "Cultural Palace",
      activities: ["Chhau Dance Shows", "Palace Tours", "Cultural Workshops"]
    },
    {
      id: 4,
      name: "Tribal Villages of Simdega",
      location: "Simdega",
      image: "https://jharkhand.sbs/images/2018052546-olw6vuniqrwk8ykogjwtfcxe3qte4j46zjdfdprvre.jpg",
      description: "Authentic tribal villages preserving ancient customs, crafts, and traditional way of life",
      highlights: ["Traditional Crafts", "Village Life", "Tribal Customs", "Handloom Weaving"],
      bestTime: "October - April",
      tribe: "Multiple Tribal Communities",
      significance: "Living Tribal Heritage",
      activities: ["Village Stays", "Craft Learning", "Cultural Immersion"]
    }
  ];

  // Tribal communities information
  const tribalCommunities = [
    {
      name: "Santhal",
      population: "2.8 Million",
      districts: ["Dumka", "Sahebganj", "Pakur"],
      specialties: ["Traditional Music", "Santhal Dance", "Agriculture"],
      festivals: ["Sohrai", "Karam", "Baha"]
    },
    {
      name: "Munda",
      population: "1.2 Million", 
      districts: ["Khunti", "Ranchi", "West Singhbhum"],
      specialties: ["Iron Working", "Traditional Medicine", "Forest Knowledge"],
      festivals: ["Sarhul", "Karma", "Sohrai"]
    },
    {
      name: "Oraon",
      population: "1.8 Million",
      districts: ["Lohardaga", "Gumla", "Simdega"],
      specialties: ["Traditional Agriculture", "Folk Tales", "Herbal Medicine"],
      festivals: ["Sarhul", "Karam", "Jitiya"]
    },
    {
      name: "Ho",
      population: "1.0 Million",
      districts: ["East Singhbhum", "West Singhbhum"],
      specialties: ["Metal Crafts", "Traditional Hunting", "Tribal Art"],
      festivals: ["Maghe", "Kolom", "Batauli"]
    }
  ];

  // Tribal communities information
  const tribalCommunities = [
    {
      name: "Santhal",
      population: "2.8 Million",
      districts: ["Dumka", "Sahebganj", "Pakur"],
      specialties: ["Traditional Music", "Santhal Dance", "Agriculture"],
      festivals: ["Sohrai", "Karam", "Baha"]
    },
    {
      name: "Munda",
      population: "1.2 Million", 
      districts: ["Khunti", "Ranchi", "West Singhbhum"],
      specialties: ["Iron Working", "Traditional Medicine", "Forest Knowledge"],
      festivals: ["Sarhul", "Karma", "Sohrai"]
    },
    {
      name: "Oraon",
      population: "1.8 Million",
      districts: ["Lohardaga", "Gumla", "Simdega"],
      specialties: ["Traditional Agriculture", "Folk Tales", "Herbal Medicine"],
      festivals: ["Sarhul", "Karam", "Jitiya"]
    },
    {
      name: "Ho",
      population: "1.0 Million",
      districts: ["East Singhbhum", "West Singhbhum"],
      specialties: ["Metal Crafts", "Traditional Hunting", "Tribal Art"],
      festivals: ["Maghe", "Kolom", "Batauli"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <Music className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Cultural & Tribal Tourism
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Immerse yourself in the rich tribal heritage, traditional arts, and vibrant culture of Jharkhand's indigenous communities
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-white">
            <div className="flex items-center gap-2">
              <Music className="w-5 h-5" />
              <span>Traditional Music</span>
            </div>
            <div className="flex items-center gap-2">
              <Palette className="w-5 h-5" />
              <span>Tribal Arts</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              <span>Living Heritage</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cultural Sites */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Cultural <span className="text-purple-600">Heritage Sites</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover authentic tribal culture and heritage sites across Jharkhand
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {featuredAttractions.map((attraction) => (
              <Card key={attraction.id} className="group overflow-hidden hover:shadow-2xl transition-all duration-500">
                <div className="relative overflow-hidden">
                  <img
                    src={attraction.image}
                    alt={attraction.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-purple-600 text-white">
                      {attraction.bestTime}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{attraction.location}</span>
                    </div>
                    <h3 className="text-xl font-bold">{attraction.name}</h3>
                    <p className="text-sm opacity-90">{attraction.tribe}</p>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Globe className="w-4 h-4 text-purple-600" />
                    <span className="font-semibold text-purple-600">{attraction.significance}</span>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">{attraction.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Palette className="w-4 h-4 text-purple-600" />
                      Highlights
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {attraction.highlights.map((highlight, index) => (
                        <div
                          key={index}
                          className="bg-purple-50 text-purple-700 rounded-lg px-3 py-2 text-sm text-center font-medium"
                        >
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Cultural Activities</h4>
                    <div className="flex flex-wrap gap-2">
                      {attraction.activities.map((activity, index) => (
                        <Badge key={index} variant="outline" className="text-purple-600 border-purple-200">
                          {activity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    <Music className="w-4 h-4 mr-2" />
                    Experience Culture
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tribal Communities */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Indigenous <span className="text-purple-600">Communities</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Learn about the diverse tribal communities that call Jharkhand home
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {tribalCommunities.map((community, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-purple-600">{community.name}</h3>
                    <Badge variant="secondary">{community.population}</Badge>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Primary Districts</h4>
                    <div className="flex flex-wrap gap-2">
                      {community.districts.map((district, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {district}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Cultural Specialties</h4>
                    <div className="grid grid-cols-1 gap-1">
                      {community.specialties.map((specialty, idx) => (
                        <div key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                          <Palette className="w-3 h-3 text-purple-600" />
                          {specialty}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Traditional Festivals</h4>
                    <div className="flex flex-wrap gap-2">
                      {community.festivals.map((festival, idx) => (
                        <Badge key={idx} className="bg-purple-100 text-purple-700 text-xs">
                          {festival}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full text-purple-600 border-purple-200 hover:bg-purple-50">
                    <Users className="w-4 h-4 mr-2" />
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Experiences */}
      <section className="py-20 px-4 bg-gradient-to-br from-purple-100 to-pink-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Cultural <span className="text-purple-600">Experiences</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Authentic cultural experiences to connect with tribal heritage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {culturalExperiences.map((experience) => (
              <Card key={experience.id} className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-4">
                  <h3 className="font-bold mb-2 text-purple-600">{experience.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{experience.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-xs">
                      <Clock className="w-3 h-3 text-purple-600" />
                      <span>{experience.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <Users className="w-3 h-3 text-purple-600" />
                      <span>{experience.participants}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <MapPin className="w-3 h-3 text-purple-600" />
                      <span>{experience.location}</span>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-lg font-bold text-purple-600 mb-2">{experience.price}</div>
                    <Button size="sm" className="w-full bg-purple-600 hover:bg-purple-700">
                      Book Experience
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Districts */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Cultural <span className="text-purple-600">Districts</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Districts preserving rich tribal heritage and cultural traditions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {culturalDistricts.slice(0, 6).map((district) => (
              <Card key={district.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={district.image}
                    alt={district.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-lg font-bold">{district.name}</h3>
                    <p className="text-sm opacity-90">{district.villages.toLocaleString()} villages</p>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <p className="text-muted-foreground mb-3 text-sm">{district.description}</p>
                  
                  <div className="flex justify-between text-xs text-muted-foreground mb-3">
                    <span>Pop: {(district.population / 1000000).toFixed(1)}M</span>
                    <span>Area: {district.area} sq km</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {district.attractions?.slice(0, 2).map((attraction, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {attraction}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="w-full text-purple-600 border-purple-200 hover:bg-purple-50" size="sm">
                    <Globe className="w-3 h-3 mr-2" />
                    Explore Culture
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button className="bg-purple-600 hover:bg-purple-700" size="lg">
              <Music className="w-5 h-5 mr-2" />
              View All Cultural Sites
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Experience Living Tribal Heritage
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Connect with indigenous communities and experience authentic tribal culture, traditions, and way of life
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
              <Users className="w-5 h-5 mr-2" />
              Cultural Tours
            </Button>
            <Button variant="secondary" size="lg" className="bg-white/20 text-white hover:bg-white/30">
              <Palette className="w-5 h-5 mr-2" />
              Art Workshops
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CulturalTourism;
