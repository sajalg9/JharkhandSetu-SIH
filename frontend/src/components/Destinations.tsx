import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, Star, Camera } from "lucide-react";
import { tourismDestinations } from "@/data/jharkhnadTourismData";
import { useNavigate } from "react-router-dom";
import hundruFalls from "@/assets/hundru-falls.jpg";

const Destinations = () => {
  const navigate = useNavigate();
  
  // Function to get route based on destination category
  const getCategoryRoute = (category: string) => {
    switch (category.toLowerCase()) {
      case 'nature':
      case 'wildlife':
        return '/tourism/nature';
      case 'heritage':
      case 'historical':
        return '/tourism/heritage';
      case 'religious':
      case 'spiritual':
        return '/tourism/religious';
      case 'cultural':
      case 'tribal':
        return '/tourism/cultural';
      case 'adventure':
        return '/tourism/adventure';
      default:
        return '/hidden-gems';
    }
  };
  
  // Get featured destinations from real jharkhand.sbs data
  const destinations = tourismDestinations.slice(0, 4).map(dest => ({
    ...dest,
    // Fallback to local image if external image fails
    image: dest.image || hundruFalls
  }));

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Explore <span className="text-primary">Hidden Gems</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From mystical waterfalls to sacred temples, discover the diverse beauty of Jharkhand
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          {destinations.map((destination) => (
            <Card key={destination.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <span className="text-sm font-medium">{destination.rating}</span>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{destination.location}</span>
                  </div>
                  <h3 className="text-xl font-bold">{destination.name}</h3>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {destination.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Camera className="w-4 h-4" />
                    Photography
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-4">{destination.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {destination.highlights.map((highlight, index) => (
                    <span
                      key={index}
                      className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
                
                <Button 
                  variant="forest" 
                  className="w-full"
                  onClick={() => navigate(getCategoryRoute(destination.category))}
                >
                  Explore Destination
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button 
            variant="hero" 
            size="lg"
            onClick={() => {
              // Scroll to top immediately
              window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'instant'
              });
              
              navigate('/hidden-gems');
              
              // Ensure scroll to top after navigation
              setTimeout(() => {
                window.scrollTo(0, 0);
              }, 100);
            }}
          >
            <MapPin className="w-5 h-5" />
            Explore Hidden Gems
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Destinations;