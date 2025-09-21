import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Camera, Users, Clock, Crown, Castle, Scroll } from "lucide-react";
import { getDistrictsByTourismType } from "@/data/districtsData";
import { tourismDestinations } from "@/data/jharkhnadTourismData";

const HeritageTourism = () => {
  // Get heritage-focused districts
  const heritageDistricts = getDistrictsByTourismType('heritage');
  
  // Get heritage destinations from tourism data
  const heritageDestinations = tourismDestinations.filter(dest => dest.category === 'heritage');

  // Featured heritage attractions
  const featuredAttractions = [
    {
      id: 1,
      name: "Malooti Temples",
      location: "Dumka",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Temples_of_Maluti.JPG/250px-Temples_of_Maluti.JPG",
      description: "Ancient terracotta temples showcasing unique Bengal-style architecture with intricate carvings",
      highlights: ["Terracotta Art", "Bengal Architecture", "Ancient Craftsmanship", "Historical Significance"],
      bestTime: "November - February",
      period: "17th-18th Century",
      architecture: "Bengal Style",
      significance: "Archaeological Heritage"
    },
    {
      id: 2,
      name: "Saraikela Palace",
      location: "Saraikela Kharsawan",
      image: "https://jharkhand.sbs/images/Seraikela-Palace.jpg",
      description: "Royal palace showcasing princely heritage and traditional Chhau dance culture",
      highlights: ["Royal Architecture", "Chhau Dance Heritage", "Royal Museum", "Traditional Arts"],
      bestTime: "October - March",
      period: "19th Century",
      architecture: "Indo-European",
      significance: "Royal Heritage"
    },
    {
      id: 3,
      name: "Garhwa Fort",
      location: "Garhwa",
      image: "https://jharkhand.sbs/images/Garhwa_fort-_temple.jpg",
      description: "Ancient fort complex with historical temples showcasing medieval architecture",
      highlights: ["Ancient Fort", "Historical Temples", "Medieval Architecture", "Archaeological Site"],
      bestTime: "October - March",
      period: "Medieval Period",
      architecture: "Hindu-Islamic",
      significance: "Historical Monument"
    },
    {
      id: 4,
      name: "Palamu Fort",
      location: "Palamu",
      image: "https://jharkhand.sbs/images/Palamu.jpg",
      description: "Historic fort complex showcasing Mughal and local architectural influences",
      highlights: ["Mughal Architecture", "Historic Fortifications", "Archaeological Remains", "Strategic Location"],
      bestTime: "November - February",
      period: "16th-17th Century",
      architecture: "Mughal Style",
      significance: "Military Heritage"
    }
  ];

  // Heritage categories
  const heritageCategories = [
    {
      name: "Royal Palaces",
      icon: Crown,
      description: "Explore magnificent palaces of former princely states",
      examples: ["Saraikela Palace", "Royal Heritage Sites"],
      count: "5+ Sites"
    },
    {
      name: "Ancient Forts",
      icon: Castle,
      description: "Discover strategic fortifications and military architecture",
      examples: ["Garhwa Fort", "Palamu Fort", "Historic Fortifications"],
      count: "8+ Sites"
    },
    {
      name: "Temple Architecture",
      icon: Scroll,
      description: "Marvel at ancient temple complexes and religious architecture",
      examples: ["Malooti Temples", "Basukinath Temple", "Ancient Shrines"],
      count: "15+ Sites"
    },
    {
      name: "Colonial Heritage",
      icon: Castle,
      description: "Experience British-era buildings and industrial heritage",
      examples: ["Jamshedpur Heritage", "Colonial Buildings", "Mining History"],
      count: "10+ Sites"
    }
  ];

  // Historical periods timeline
  const historicalPeriods = [
    {
      period: "Ancient Period",
      timeframe: "Before 1000 CE",
      features: ["Early settlements", "Tribal kingdoms", "Ancient temples"],
      examples: ["Archaeological sites", "Rock art", "Ancient sculptures"]
    },
    {
      period: "Medieval Period", 
      timeframe: "1000-1500 CE",
      features: ["Fort constructions", "Hindu-Islamic synthesis", "Regional kingdoms"],
      examples: ["Garhwa Fort", "Medieval temples", "Historical inscriptions"]
    },
    {
      period: "Mughal Period",
      timeframe: "1500-1750 CE", 
      features: ["Mughal architecture", "Administrative centers", "Trade routes"],
      examples: ["Palamu Fort", "Mughal monuments", "Historical records"]
    },
    {
      period: "Colonial Period",
      timeframe: "1750-1947 CE",
      features: ["British administration", "Industrial development", "Modern infrastructure"],
      examples: ["Jamshedpur city", "Railway heritage", "Colonial buildings"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-r from-amber-600 to-orange-600">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <Castle className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Historical & Heritage Tourism
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Journey through time and explore Jharkhand's rich historical legacy, ancient forts, royal palaces, and architectural marvels
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-white">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5" />
              <span>Royal Palaces</span>
            </div>
            <div className="flex items-center gap-2">
              <Castle className="w-5 h-5" />
              <span>Ancient Forts</span>
            </div>
            <div className="flex items-center gap-2">
              <Scroll className="w-5 h-5" />
              <span>Heritage Sites</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Heritage Sites */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Heritage <span className="text-amber-600">Monuments</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the architectural grandeur and historical significance of Jharkhand's heritage sites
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
                    <Badge className="bg-amber-600 text-white">
                      {attraction.bestTime}
                    </Badge>
                  </div>
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-orange-600 text-white">
                      {attraction.period}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{attraction.location}</span>
                    </div>
                    <h3 className="text-xl font-bold">{attraction.name}</h3>
                    <p className="text-sm opacity-90">{attraction.architecture}</p>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Crown className="w-4 h-4 text-amber-600" />
                    <span className="font-semibold text-amber-600">{attraction.significance}</span>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">{attraction.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Castle className="w-4 h-4 text-amber-600" />
                      Heritage Highlights
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {attraction.highlights.map((highlight, index) => (
                        <div
                          key={index}
                          className="bg-amber-50 text-amber-700 rounded-lg px-3 py-2 text-sm text-center font-medium"
                        >
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-semibold">Period:</span>
                        <div className="text-muted-foreground">{attraction.period}</div>
                      </div>
                      <div>
                        <span className="font-semibold">Style:</span>
                        <div className="text-muted-foreground">{attraction.architecture}</div>
                      </div>
                    </div>
                  </div>
                  
                  <Button className="w-full bg-amber-600 hover:bg-amber-700">
                    <Crown className="w-4 h-4 mr-2" />
                    Explore Heritage
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Categories */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Heritage <span className="text-amber-600">Categories</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore different types of historical and architectural heritage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {heritageCategories.map((category, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 text-center">
                <CardContent className="p-6">
                  <div className="mb-4 flex justify-center">
                    <category.icon className="w-12 h-12 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-amber-600">{category.name}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">{category.description}</p>
                  
                  <div className="mb-4">
                    <Badge className="bg-amber-100 text-amber-700 mb-2">
                      {category.count}
                    </Badge>
                    <div className="text-xs text-muted-foreground">
                      <div className="font-semibold mb-1">Examples:</div>
                      {category.examples.slice(0, 2).map((example, idx) => (
                        <div key={idx}>{example}</div>
                      ))}
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full text-amber-600 border-amber-200 hover:bg-amber-50" size="sm">
                    Explore Category
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section className="py-20 px-4 bg-gradient-to-br from-amber-100 to-orange-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Historical <span className="text-amber-600">Timeline</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Journey through the different historical periods of Jharkhand
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {historicalPeriods.map((period, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <h3 className="text-lg font-bold text-amber-600 mb-2">{period.period}</h3>
                    <Badge variant="outline" className="text-amber-600 border-amber-200">
                      {period.timeframe}
                    </Badge>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 text-sm">Key Features:</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {period.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Scroll className="w-3 h-3 text-amber-600" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-sm">Examples:</h4>
                    <div className="space-y-1">
                      {period.examples.slice(0, 2).map((example, idx) => (
                        <div key={idx} className="text-xs text-muted-foreground">
                          {example}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Districts */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Heritage <span className="text-amber-600">Districts</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Districts rich in historical monuments and architectural heritage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {heritageDistricts.slice(0, 6).map((district) => (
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
                    <p className="text-sm opacity-90">Heritage District</p>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <p className="text-muted-foreground mb-3 text-sm">{district.description}</p>
                  
                  <div className="flex justify-between text-xs text-muted-foreground mb-3">
                    <span>Est: Historical</span>
                    <span>Heritage: Rich</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {district.attractions?.slice(0, 2).map((attraction, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {attraction}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="w-full text-amber-600 border-amber-200 hover:bg-amber-50" size="sm">
                    <Castle className="w-3 h-3 mr-2" />
                    Explore Heritage
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button className="bg-amber-600 hover:bg-amber-700" size="lg">
              <Crown className="w-5 h-5 mr-2" />
              View All Heritage Sites
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-amber-600 to-orange-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Discover Jharkhand's Royal Legacy
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Step back in time and explore the magnificent heritage sites, royal palaces, and ancient monuments of Jharkhand
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" className="bg-white text-amber-600 hover:bg-gray-100">
              <Clock className="w-5 h-5 mr-2" />
              Heritage Tours
            </Button>
            <Button variant="secondary" size="lg" className="bg-white/20 text-white hover:bg-white/30">
              <Camera className="w-5 h-5 mr-2" />
              Historical Guide
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeritageTourism;
