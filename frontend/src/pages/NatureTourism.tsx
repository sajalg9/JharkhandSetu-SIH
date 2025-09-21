import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Camera, Users, Clock, TreePine, Fish, Mountain } from "lucide-react";
import { getDistrictsByTourismType } from "@/data/districtsData";
import { tourismDestinations } from "@/data/jharkhnadTourismData";

const NatureTourism = () => {
  // Get nature-focused districts
  const natureDistricts = getDistrictsByTourismType('nature');
  
  // Get nature destinations from tourism data
  const natureDestinations = tourismDestinations.filter(dest => dest.category === 'nature');

  // Featured nature attractions
  const featuredAttractions = [
    {
      id: 1,
      name: "Hazaribagh National Park",
      location: "Hazaribagh",
      image: "https://jharkhand.sbs/images/canary-hill.png",
      description: "Famous wildlife sanctuary with tigers, leopards, and diverse flora and fauna",
      highlights: ["Tiger Safari", "Wildlife Photography", "Bird Watching", "Nature Trails"],
      bestTime: "October - March",
      activities: ["Wildlife Safari", "Bird Watching", "Photography"]
    },
    {
      id: 2,
      name: "Dalma Wildlife Sanctuary",
      location: "East Singhbhum",
      image: "https://jharkhand.sbs/images/Dimna-Lake-Jharkhand.jpg",
      description: "Elephant sanctuary with lush green forests and diverse wildlife",
      highlights: ["Elephant Sighting", "Trekking", "Nature Walks", "Peaceful Environment"],
      bestTime: "November - February",
      activities: ["Elephant Safari", "Trekking", "Nature Photography"]
    },
    {
      id: 3,
      name: "Baghmunda Waterfall",
      location: "Gumla",
      image: "https://jharkhand.sbs/images/baghmunda-waterfall.jpg",
      description: "Spectacular waterfall surrounded by dense forests and rocky terrain",
      highlights: ["Waterfall Trek", "Natural Pool", "Rock Climbing", "Adventure Sports"],
      bestTime: "July - October",
      activities: ["Waterfall Trekking", "Rock Climbing", "Swimming"]
    },
    {
      id: 4,
      name: "Betla National Park",
      location: "Palamu",
      image: "https://jharkhand.sbs/images/Palamu.jpg",
      description: "One of the first tiger reserves with rich biodiversity and scenic landscapes",
      highlights: ["Tiger Reserve", "Jeep Safari", "Forest Lodge", "Wildlife Research"],
      bestTime: "October - April",
      activities: ["Tiger Safari", "Jungle Stay", "Wildlife Research"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <TreePine className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Nature & Wildlife Tourism
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Discover Jharkhand's pristine forests, magnificent waterfalls, and diverse wildlife sanctuaries
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-white">
            <div className="flex items-center gap-2">
              <Mountain className="w-5 h-5" />
              <span>National Parks</span>
            </div>
            <div className="flex items-center gap-2">
              <Fish className="w-5 h-5" />
              <span>Wildlife Sanctuaries</span>
            </div>
            <div className="flex items-center gap-2">
              <TreePine className="w-5 h-5" />
              <span>Dense Forests</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Attractions */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Featured <span className="text-green-600">Nature Destinations</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore the most spectacular natural attractions across Jharkhand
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
                    <Badge className="bg-green-600 text-white">
                      {attraction.bestTime}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{attraction.location}</span>
                    </div>
                    <h3 className="text-xl font-bold">{attraction.name}</h3>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4">{attraction.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Camera className="w-4 h-4 text-green-600" />
                      Highlights
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {attraction.highlights.map((highlight, index) => (
                        <div
                          key={index}
                          className="bg-green-50 text-green-700 rounded-lg px-3 py-2 text-sm text-center font-medium"
                        >
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Activities</h4>
                    <div className="flex flex-wrap gap-2">
                      {attraction.activities.map((activity, index) => (
                        <Badge key={index} variant="outline" className="text-green-600 border-green-200">
                          {activity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    <MapPin className="w-4 h-4 mr-2" />
                    Explore Destination
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Nature Districts */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Nature-Rich <span className="text-green-600">Districts</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover districts known for their natural beauty and wildlife
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {natureDistricts.slice(0, 6).map((district) => (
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
                    <p className="text-sm opacity-90">{district.area} sq km</p>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <p className="text-muted-foreground mb-3 text-sm">{district.description}</p>
                  
                  <div className="flex justify-between text-xs text-muted-foreground mb-3">
                    <span>Villages: {district.villages.toLocaleString()}</span>
                    <span>Blocks: {district.blocks}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {district.attractions?.slice(0, 2).map((attraction, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {attraction}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="w-full text-green-600 border-green-200 hover:bg-green-50" size="sm">
                    <Users className="w-3 h-3 mr-2" />
                    Explore District
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button className="bg-green-600 hover:bg-green-700" size="lg">
              <TreePine className="w-5 h-5 mr-2" />
              View All Nature Districts
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Explore Jharkhand's Natural Wonders?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Book your nature adventure and discover the untouched beauty of Jharkhand's forests and wildlife
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" className="bg-white text-green-600 hover:bg-gray-100">
              <Clock className="w-5 h-5 mr-2" />
              Plan Your Visit
            </Button>
            <Button variant="secondary" size="lg" className="bg-white/20 text-white hover:bg-white/30">
              <Camera className="w-5 h-5 mr-2" />
              Photography Tours
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NatureTourism;