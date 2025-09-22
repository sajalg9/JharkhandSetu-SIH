import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Camera, Users, Clock, Mountain, Compass, Zap } from "lucide-react";
import { getDistrictsByTourismType } from "@/data/districtsData";
import { tourismDestinations } from "@/data/jharkhnadTourismData";

const AdventureTourism = () => {
  // Get adventure-focused districts
  const adventureDistricts = getDistrictsByTourismType('adventure');
  
  // Get adventure destinations from tourism data
  const adventureDestinations = tourismDestinations.filter(dest => dest.category === 'adventure');

  // Featured adventure attractions
  const featuredAttractions = [
    {
      id: 1,
      name: "Trikut Hills (Trikut Pahar)",
      location: "Deoghar",
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/36/91/bd/deoghar-ropeway-at-trikut.jpg",
      description: "Three-peaked hill from the Ramayana offering excellent trekking and ropeway adventure",
      highlights: ["Ropeway Ride", "Hill Trekking", "Panoramic Views", "Religious Significance"],
      bestTime: "October - March",
      difficulty: "Moderate",
      duration: "4-6 hours",
      activities: ["Trekking", "Ropeway", "Photography", "Rock Climbing"]
    },
    {
      id: 2,
      name: "Parasnath Hills",
      location: "Giridih",
      image: "https://jharkhand.sbs/images/23953905-854a-40f5-b512-a22003829f77.jpg",
      description: "Highest peak in Jharkhand offering challenging treks and sacred Jain pilgrimage sites",
      highlights: ["Highest Peak", "Challenging Trek", "Jain Temples", "Wildlife Spotting"],
      bestTime: "November - February",
      difficulty: "Difficult",
      duration: "8-10 hours",
      activities: ["Mountain Trekking", "Pilgrimage Walk", "Bird Watching", "Camping"]
    },
    {
      id: 3,
      name: "Massanjore Dam Adventure",
      location: "Dumka",
      image: "https://jharkhand.sbs/images/places/324231134_183657027598723_50202459.jpeg",
      description: "Scenic dam offering water sports, boating, and eco-cottage experiences",
      highlights: ["Water Sports", "Boat Rides", "Eco Cottages", "Sunset Views"],
      bestTime: "October - April",
      difficulty: "Easy",
      duration: "2-3 days",
      activities: ["Boating", "Fishing", "Eco Stay", "Water Sports"]
    },
    {
      id: 4,
      name: "Canary Hill",
      location: "Hazaribagh",
      image: "https://jharkhand.sbs/images/canary-hill.png",
      description: "Scenic hill station perfect for trekking, nature walks, and adventure camping",
      highlights: ["Hill Station", "Nature Trails", "Adventure Camping", "Wildlife Safari"],
      bestTime: "October - March",
      difficulty: "Easy to Moderate",
      duration: "1-2 days",
      activities: ["Hill Trekking", "Camping", "Wildlife Safari", "Nature Photography"]
    }
  ];

  // Adventure activities
  const adventureActivities = [
    {
      name: "Mountain Trekking",
      icon: Mountain,
      description: "Explore Jharkhand's highest peaks and scenic hills",
      locations: ["Parasnath Hills", "Trikut Hills", "Canary Hill"],
      difficulty: "Easy to Difficult"
    },
    {
      name: "Water Sports",
      icon: Zap,
      description: "Enjoy boating, fishing, and water activities",
      locations: ["Massanjore Dam", "Dimna Lake", "Konar Dam"],
      difficulty: "Easy to Moderate"
    },
    {
      name: "Wildlife Safari",
      icon: Compass,
      description: "Adventure through national parks and wildlife sanctuaries",
      locations: ["Hazaribagh National Park", "Betla National Park", "Dalma Sanctuary"],
      difficulty: "Easy"
    },
    {
      name: "Rock Climbing",
      icon: Mountain,
      description: "Challenge yourself on natural rock formations",
      locations: ["Trikut Hills", "Parasnath Hills", "Rock Garden Ranchi"],
      difficulty: "Moderate to Difficult"
    }
  ];

  // Adventure activities
  const adventureActivities = [
    {
      name: "Mountain Trekking",
      icon: Mountain,
      description: "Explore Jharkhand's highest peaks and scenic hills",
      locations: ["Parasnath Hills", "Trikut Hills", "Canary Hill"],
      difficulty: "Easy to Difficult"
    },
    {
      name: "Water Sports",
      icon: Zap,
      description: "Enjoy boating, fishing, and water activities",
      locations: ["Massanjore Dam", "Dimna Lake", "Konar Dam"],
      difficulty: "Easy to Moderate"
    },
    {
      name: "Wildlife Safari",
      icon: Compass,
      description: "Adventure through national parks and wildlife sanctuaries",
      locations: ["Hazaribagh National Park", "Betla National Park", "Dalma Sanctuary"],
      difficulty: "Easy"
    },
    {
      name: "Rock Climbing",
      icon: Mountain,
      description: "Challenge yourself on natural rock formations",
      locations: ["Trikut Hills", "Parasnath Hills", "Rock Garden Ranchi"],
      difficulty: "Moderate to Difficult"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <Mountain className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Adventure & Trekking Tourism
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Embark on thrilling adventures through Jharkhand's majestic hills, scenic dams, and wilderness areas
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-white">
            <div className="flex items-center gap-2">
              <Mountain className="w-5 h-5" />
              <span>Hill Trekking</span>
            </div>
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5" />
              <span>Wildlife Adventures</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              <span>Water Sports</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Adventure Destinations */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Adventure <span className="text-blue-600">Destinations</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the most exciting adventure spots across Jharkhand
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
                    <Badge className="bg-blue-600 text-white">
                      {attraction.difficulty}
                    </Badge>
                  </div>
                  <div className="absolute top-4 left-4">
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
                    <p className="text-sm opacity-90">{attraction.duration}</p>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Mountain className="w-4 h-4 text-blue-600" />
                    <span className="font-semibold text-blue-600">{attraction.difficulty} Level</span>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">{attraction.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Compass className="w-4 h-4 text-blue-600" />
                      Adventure Highlights
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {attraction.highlights.map((highlight, index) => (
                        <div
                          key={index}
                          className="bg-blue-50 text-blue-700 rounded-lg px-3 py-2 text-sm text-center font-medium"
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
                        <Badge key={index} variant="outline" className="text-blue-600 border-blue-200">
                          {activity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <Mountain className="w-4 h-4 mr-2" />
                    Start Adventure
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Adventure Activities */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Adventure <span className="text-blue-600">Activities</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose your adventure from a variety of thrilling activities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {adventureActivities.map((activity, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 text-center">
                <CardContent className="p-6">
                  <div className="mb-4 flex justify-center">
                    <activity.icon className="w-12 h-12 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-blue-600">{activity.name}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">{activity.description}</p>
                  
                  <div className="mb-4">
                    <Badge className="bg-blue-100 text-blue-700 mb-2">
                      {activity.difficulty}
                    </Badge>
                    <div className="text-xs text-muted-foreground">
                      <div className="font-semibold mb-1">Available at:</div>
                      {activity.locations.slice(0, 2).map((location, idx) => (
                        <div key={idx}>{location}</div>
                      ))}
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full text-blue-600 border-blue-200 hover:bg-blue-50" size="sm">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Adventure Districts */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-100 to-cyan-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Adventure <span className="text-blue-600">Districts</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Districts offering the best adventure tourism opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {adventureDistricts.slice(0, 6).map((district) => (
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
                    <span>Alt: Variable</span>
                    <span>Climate: Pleasant</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {district.attractions?.slice(0, 2).map((attraction, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {attraction}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="w-full text-blue-600 border-blue-200 hover:bg-blue-50" size="sm">
                    <Compass className="w-3 h-3 mr-2" />
                    Plan Adventure
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button className="bg-blue-600 hover:bg-blue-700" size="lg">
              <Mountain className="w-5 h-5 mr-2" />
              Explore All Adventures
            </Button>
          </div>
        </div>
      </section>

      {/* Safety Guidelines */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Adventure <span className="text-blue-600">Safety Guidelines</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Essential safety tips for a memorable and secure adventure experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <Compass className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold mb-2">Proper Equipment</h3>
              <p className="text-sm text-muted-foreground">Always carry appropriate gear, first aid kit, and navigation tools</p>
            </Card>
            <Card className="p-6 text-center">
              <Users className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold mb-2">Expert Guides</h3>
              <p className="text-sm text-muted-foreground">Trek with certified local guides familiar with terrain and weather</p>
            </Card>
            <Card className="p-6 text-center">
              <Clock className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold mb-2">Weather Check</h3>
              <p className="text-sm text-muted-foreground">Monitor weather conditions and plan activities accordingly</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Book your adventure tour and experience the thrill of Jharkhand's mountains, hills, and wilderness
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <Clock className="w-5 h-5 mr-2" />
              Book Adventure
            </Button>
            <Button variant="secondary" size="lg" className="bg-white/20 text-white hover:bg-white/30">
              <Camera className="w-5 h-5 mr-2" />
              Adventure Packages
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdventureTourism;
