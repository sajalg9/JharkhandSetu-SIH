import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Camera, Users, Clock, Compass, Eye, Star, Sparkles } from "lucide-react";
import { getDistrictsByTourismType, jharkhnadDistricts } from "@/data/districtsData";

const HiddenGems = () => {
  // Featured hidden gems with detailed information
  const hiddenGems = [
   {
      id: 1,
      name: "Bhatatgarh Waterfall",
      location: "Latehar",
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/20/d8/92/f3/lodh-falls-are-the-highest.jpg",
      description: "A mystical cascade hidden deep in the forests, where crystal-clear water plunges through ancient rock formations",
      highlights: ["Pristine Natural Pool", "Ancient Rock Formations", "Tribal Legends", "Photography Paradise"],
      difficulty: "Moderate Trek",
      bestTime: "Post-Monsoon (Oct-Jan)",
      category: "Natural Wonder",
      secretLevel: "Very Hidden",
      accessibility: "4km Trek Required"
    },
    {
      id: 2,
      name: "Rajrappa Temple Complex",
      location: "Ramgarh",
      image: "https://content.jdmagicbox.com/v2/comp/mumbai/m8/9999p6553.6553.180317034541.l7m8/catalogue/rajrappa-mandir-complex-ramgarh-jharkhand-97ub8g0wjp.jpg",
      description: "Sacred confluence where ancient spirituality meets natural beauty, surrounded by dense forests and flowing rivers",
      highlights: ["Sacred Confluence", "Ancient Architecture", "Spiritual Energy", "River Views"],
      difficulty: "Easy Access",
      bestTime: "October - March",
      category: "Sacred Site",
      secretLevel: "Moderately Known",
      accessibility: "Road Accessible"
    },
    {
      id: 3,
      name: "Dimna Lake",
      location: "Jamshedpur",
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/e9/e6/7e/20190810-134734-01-largejpg.jpg",
      description: "A serene artificial lake surrounded by rolling hills, perfect for peaceful contemplation and water activities",
      highlights: ["Serene Waters", "Hill Views", "Boating", "Wildlife Spotting"],
      difficulty: "Easy",
      bestTime: "November - February",
      category: "Lake Paradise",
      secretLevel: "Local Favorite",
      accessibility: "Easy Drive"
    },
    {
      id: 4,
      name: "Kauleshwari Devi Temple",
      location: "Deoghar",
      image: "https://seawatersports.com/images/places/kauleshwari-devi-temple.png",
      description: "A mystical hilltop temple offering panoramic views and deep spiritual connection with nature",
      highlights: ["Hilltop Views", "Ancient Shrine", "Sunset Points", "Spiritual Retreat"],
      difficulty: "Moderate Climb",
      bestTime: "Winter Months",
      category: "Sacred Heights",
      secretLevel: "Hidden Treasure",
      accessibility: "Hill Climb Required"
    },
    {
      id: 5,
      name: "Koderma Rock Climbing Site",
      location: "Koderma",
      image: "https://www.seawatersports.com/images/activies/fuatures/rappelling.jpg",
      description: "Natural rock formations creating perfect climbing challenges amidst scenic landscapes",
      highlights: ["Rock Climbing", "Natural Formations", "Adventure Sports", "Scenic Views"],
      difficulty: "Challenging",
      bestTime: "October - March",
      category: "Adventure Zone",
      secretLevel: "Adventurer's Secret",
      accessibility: "Specialized Equipment Needed"
    },
    {
      id: 6,
      name: "Usri Falls",
      location: "Giridih",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Ushri_falls.JPG/1200px-Ushri_falls.JPG",
      description: "A hidden cascade flowing through rugged terrain, creating natural pools perfect for a refreshing dip",
      highlights: ["Natural Pools", "Rugged Beauty", "Swimming Spots", "Peaceful Ambiance"],
      difficulty: "Moderate Trek",
      bestTime: "Monsoon & Post-Monsoon",
      category: "Waterfall Wonder",
      secretLevel: "Off the Beaten Path",
      accessibility: "2km Trek"
    }
  ];

  // Categories of hidden gems
  const gemCategories = [
    {
      name: "Mystical Waterfalls",
      icon: Sparkles,
      description: "Secret cascades hidden in dense forests",
      count: "12+ Hidden Falls",
      examples: ["Bhatatgarh Falls", "Usri Falls", "Lodh Falls"]
    },
    {
      name: "Sacred Temples",
      icon: Star,
      description: "Ancient spiritual sites with divine energy",
      count: "20+ Sacred Sites",
      examples: ["Rajrappa Temple", "Kauleshwari Devi", "Basukinath Temple"]
    },
    {
      name: "Secret Lakes",
      icon: Eye,
      description: "Pristine water bodies away from crowds",
      count: "8+ Hidden Lakes",
      examples: ["Dimna Lake", "Maithon Dam", "Panchet Dam"]
    },
    {
      name: "Adventure Spots",
      icon: Compass,
      description: "Thrilling locations for outdoor enthusiasts",
      count: "15+ Adventure Sites",
      examples: ["Koderma Rocks", "Parasnath Hills", "Trikut Hills"]
    }
  ];

  // Exploration tips
  const explorationTips = [
    {
      title: "Best Time to Visit",
      description: "October to March offers perfect weather for exploration",
      icon: Clock
    },
    {
      title: "Local Guides",
      description: "Connect with tribal communities for authentic experiences",
      icon: Users
    },
    {
      title: "Photography",
      description: "Golden hour creates magical moments at these hidden spots",
      icon: Camera
    },
    {
      title: "Respect Nature",
      description: "Leave only footprints, take only memories",
      icon: MapPin
    }
  ];

  // Get some districts with lesser-known attractions
  const hiddenDistricts = jharkhnadDistricts.filter(district => 
    ['Latehar', 'Koderma', 'Giridih', 'Ramgarh', 'Pakur', 'Sahebganj'].includes(district.name)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <Sparkles className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Hidden <span className="text-amber-300">Gems</span>
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            From mystical waterfalls to sacred temples, discover the diverse beauty of Jharkhand's best-kept secrets
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span>Mystical Waterfalls</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5" />
              <span>Sacred Temples</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              <span>Secret Locations</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Hidden Gems */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Discover <span className="text-emerald-600">Secret</span> Destinations
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore Jharkhand's hidden treasures that few travelers have discovered
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {hiddenGems.map((gem) => (
              <Card key={gem.id} className="group overflow-hidden hover:shadow-2xl transition-all duration-500">
                <div className="relative overflow-hidden">
                  <img
                    src={gem.image}
                    alt={gem.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-emerald-600 text-white">
                      {gem.secretLevel}
                    </Badge>
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-teal-600 text-white">
                      {gem.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{gem.location}</span>
                    </div>
                    <h3 className="text-xl font-bold">{gem.name}</h3>
                    <p className="text-sm opacity-90">{gem.accessibility}</p>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span className="font-semibold text-emerald-600">{gem.difficulty}</span>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">{gem.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Star className="w-4 h-4 text-emerald-600" />
                      Hidden Highlights
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {gem.highlights.map((highlight, index) => (
                        <div
                          key={index}
                          className="bg-emerald-50 text-emerald-700 rounded-lg px-3 py-2 text-sm text-center font-medium"
                        >
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-semibold">Best Time:</span>
                        <div className="text-muted-foreground">{gem.bestTime}</div>
                      </div>
                      <div>
                        <span className="font-semibold">Access:</span>
                        <div className="text-muted-foreground">{gem.accessibility}</div>
                      </div>
                    </div>
                  </div>
                  
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                    <Compass className="w-4 h-4 mr-2" />
                    Explore Hidden Gem
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gem Categories */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Types of <span className="text-emerald-600">Hidden Gems</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover different categories of secret destinations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {gemCategories.map((category, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 text-center">
                <CardContent className="p-6">
                  <div className="mb-4 flex justify-center">
                    <category.icon className="w-12 h-12 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-emerald-600">{category.name}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">{category.description}</p>
                  
                  <div className="mb-4">
                    <Badge className="bg-emerald-100 text-emerald-700 mb-2">
                      {category.count}
                    </Badge>
                    <div className="text-xs text-muted-foreground">
                      <div className="font-semibold mb-1">Examples:</div>
                      {category.examples.slice(0, 2).map((example, idx) => (
                        <div key={idx}>{example}</div>
                      ))}
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full text-emerald-600 border-emerald-200 hover:bg-emerald-50" size="sm">
                    Discover Category
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Exploration Tips */}
      <section className="py-20 px-4 bg-gradient-to-br from-emerald-100 to-teal-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Exploration <span className="text-emerald-600">Tips</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Essential guidelines for discovering Jharkhand's hidden treasures
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {explorationTips.map((tip, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <tip.icon className="w-10 h-10 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-bold text-emerald-600 mb-3">{tip.title}</h3>
                  <p className="text-sm text-muted-foreground">{tip.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Hidden Districts */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Secret <span className="text-emerald-600">Districts</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Districts with hidden treasures waiting to be discovered
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hiddenDistricts.map((district) => (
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
                    <p className="text-sm opacity-90">Hidden District</p>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <p className="text-muted-foreground mb-3 text-sm">{district.description}</p>
                  
                  <div className="flex justify-between text-xs text-muted-foreground mb-3">
                    <span>Area: {district.area}</span>
                    <span>Hidden Gems: Many</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {district.attractions?.slice(0, 2).map((attraction, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {attraction}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="w-full text-emerald-600 border-emerald-200 hover:bg-emerald-50" size="sm">
                    <Eye className="w-3 h-3 mr-2" />
                    Discover Secrets
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button className="bg-emerald-600 hover:bg-emerald-700" size="lg">
              <Sparkles className="w-5 h-5 mr-2" />
              Explore All Hidden Gems
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Uncover Jharkhand's Best Kept Secrets
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join the exclusive community of explorers who have discovered these hidden treasures
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" className="bg-white text-emerald-600 hover:bg-gray-100">
              <Camera className="w-5 h-5 mr-2" />
              Photography Guide
            </Button>
            <Button variant="secondary" size="lg" className="bg-white/20 text-white hover:bg-white/30">
              <Users className="w-5 h-5 mr-2" />
              Join Explorer Community
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HiddenGems;
