import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Camera, Users, Clock, Heart, Star, Flame } from "lucide-react";
import { getDistrictsByTourismType } from "@/data/districtsData";
import { tourismDestinations } from "@/data/jharkhnadTourismData";

const ReligiousTourism = () => {
  // Get religious-focused districts
  const religiousDistricts = getDistrictsByTourismType('religious');
  
  // Get religious destinations from tourism data
  const religiousDestinations = tourismDestinations.filter(dest => dest.category === 'religious');

  // Featured religious attractions
  const featuredAttractions = [
   {
      id: 1,
      name: "Baba Baidyanath Dham",
      location: "Deoghar",
      image: "https://baidyanathnagri.com/wp-content/uploads/2022/01/bababaidyabathdham-1.jpg",
      description: "One of the 12 sacred Jyotirlingas of Lord Shiva, attracting millions of pilgrims annually",
      highlights: ["Jyotirlinga Temple", "Kanwar Yatra", "Sacred Rituals", "Spiritual Atmosphere"],
      bestTime: "October - March",
      significance: "12th Jyotirlinga",
      deity: "Lord Shiva",
      festivals: ["Shivaratri", "Shravan Month", "Kanwar Yatra"]
    },
    {
      id: 2,
      name: "Naulakha Mandir",
      location: "Deoghar",
      image: "https://upload.wikimedia.org/wikipedia/commons/0/01/Naulakha_Temple.jpg",
      description: "Beautiful Radha-Krishna temple built in 1940, resembling the architecture of Belur Math",
      highlights: ["Radha-Krishna Worship", "Beautiful Architecture", "Peaceful Environment", "Cultural Programs"],
      bestTime: "Year Round",
      significance: "Radha-Krishna Temple",
      deity: "Radha-Krishna",
      festivals: ["Janmashtami", "Radhashtami", "Holi"]
    },
    {
      id: 3,
      name: "Chechaka Dham",
      location: "Chechakeshwar",
      image: "https://images.news18.com/ibnkhabar/uploads/2022/12/2291793_HYP_0_FEATUREIMG_20221221_233408.jpg",
      description: "Revered Shiva temple known as Mini Baba Dham, popular among local devotees",
      highlights: ["Shiva Temple", "Local Pilgrimage", "Religious Ceremonies", "Peaceful Atmosphere"],
      bestTime: "October - March",
      significance: "Mini Baba Dham",
      deity: "Lord Shiva",
      festivals: ["Shivaratri", "Sawan Month", "Monday Fast"]
    },
    {
      id: 4,
      name: "Parasnath Hills",
      location: "Giridih",
      image: "https://jharkhand.sbs/images/23953905-854a-40f5-b512-a22003829f77.jpg",
      description: "Sacred Jain pilgrimage site with multiple temples on the highest peak of Jharkhand",
      highlights: ["Jain Temples", "Highest Peak", "Pilgrimage Trek", "Panoramic Views"],
      bestTime: "October - February",
      significance: "Jain Pilgrimage",
      deity: "Jain Tirthankaras",
      festivals: ["Paryushan", "Diwali", "Mahavir Jayanti"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <Flame className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Religious & Spiritual Tourism
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Embark on a spiritual journey through Jharkhand's sacred temples, ancient shrines, and holy sites
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-white">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5" />
              <span>Sacred Temples</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5" />
              <span>Jyotirlingas</span>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5" />
              <span>Pilgrimage Sites</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Religious Sites */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Sacred <span className="text-orange-600">Religious Sites</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the most revered temples and spiritual destinations across Jharkhand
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
                    <Badge className="bg-orange-600 text-white">
                      {attraction.bestTime}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{attraction.location}</span>
                    </div>
                    <h3 className="text-xl font-bold">{attraction.name}</h3>
                    <p className="text-sm opacity-90">{attraction.significance}</p>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Flame className="w-4 h-4 text-orange-600" />
                    <span className="font-semibold text-orange-600">{attraction.deity}</span>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">{attraction.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Star className="w-4 h-4 text-orange-600" />
                      Highlights
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {attraction.highlights.map((highlight, index) => (
                        <div
                          key={index}
                          className="bg-orange-50 text-orange-700 rounded-lg px-3 py-2 text-sm text-center font-medium"
                        >
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Major Festivals</h4>
                    <div className="flex flex-wrap gap-2">
                      {attraction.festivals.map((festival, index) => (
                        <Badge key={index} variant="outline" className="text-orange-600 border-orange-200">
                          {festival}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button className="w-full bg-orange-600 hover:bg-orange-700">
                    <Heart className="w-4 h-4 mr-2" />
                    Visit Temple
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Religious Districts */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Spiritual <span className="text-orange-600">Districts</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore districts known for their religious significance and spiritual heritage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {religiousDistricts.slice(0, 6).map((district) => (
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
                    <span>Population: {district.population.toLocaleString()}</span>
                    <span>Temples: Multiple</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {district.attractions?.slice(0, 2).map((attraction, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {attraction}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button variant="outline" className="w-full text-orange-600 border-orange-200 hover:bg-orange-50" size="sm">
                    <Users className="w-3 h-3 mr-2" />
                    Explore District
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button className="bg-orange-600 hover:bg-orange-700" size="lg">
              <Flame className="w-5 h-5 mr-2" />
              View All Religious Sites
            </Button>
          </div>
        </div>
      </section>

      {/* Pilgrimage Information */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-100 to-red-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Plan Your <span className="text-orange-600">Spiritual Journey</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Essential information for pilgrims and spiritual seekers visiting Jharkhand's sacred sites
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6">
              <Clock className="w-8 h-8 text-orange-600 mx-auto mb-4" />
              <h3 className="font-bold mb-2">Best Time to Visit</h3>
              <p className="text-sm text-muted-foreground">October to March for comfortable weather and major festivals</p>
            </Card>
            <Card className="p-6">
              <Heart className="w-8 h-8 text-orange-600 mx-auto mb-4" />
              <h3 className="font-bold mb-2">Dress Code</h3>
              <p className="text-sm text-muted-foreground">Modest clothing recommended. Remove shoes before entering temples</p>
            </Card>
            <Card className="p-6">
              <Star className="w-8 h-8 text-orange-600 mx-auto mb-4" />
              <h3 className="font-bold mb-2">Festival Seasons</h3>
              <p className="text-sm text-muted-foreground">Shivaratri, Shravan month, and Kanwar Yatra are peak pilgrimage times</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Begin Your Spiritual Pilgrimage
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Connect with your inner self at Jharkhand's most sacred temples and spiritual destinations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
              <Clock className="w-5 h-5 mr-2" />
              Plan Pilgrimage
            </Button>
            <Button variant="secondary" size="lg" className="bg-white/20 text-white hover:bg-white/30">
              <Heart className="w-5 h-5 mr-2" />
              Temple Guide
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReligiousTourism;
