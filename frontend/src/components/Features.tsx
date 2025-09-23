import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { tourismCategories } from "@/data/jharkhnadTourismData";
import { useNavigate } from "react-router-dom";
import { 
  Brain, 
  MapPin, 
  Users, 
  ShoppingBag, 
  Shield, 
  MessageCircle,
  Smartphone,
  Globe,
  TreePine,
  Building,
  Heart,
  Mountain,
  Eye
} from "lucide-react";

const Features = () => {
  const navigate = useNavigate();

  // Map tourism categories to icons, colors, and routes
  const categoryConfig = {
    "Nature & Wildlife": { 
      icon: TreePine, 
      color: "text-primary", 
      bgColor: "bg-primary/10",
      route: "/tourism/nature"
    },
    "Historical & Heritage": { 
      icon: Building, 
      color: "text-secondary", 
      bgColor: "bg-secondary/10",
      route: "/tourism/heritage"
    },
    "Religious & Spiritual": { 
      icon: Heart, 
      color: "text-tertiary", 
      bgColor: "bg-tertiary/10",
      route: "/tourism/religious"
    },
    "Adventure & Trekking": { 
      icon: Mountain, 
      color: "text-accent", 
      bgColor: "bg-accent/10",
      route: "/tourism/adventure"
    },
    "Cultural & Tribal": { 
      icon: Users, 
      color: "text-primary", 
      bgColor: "bg-primary/10",
      route: "/tourism/cultural"
    }
  };

  const handleCategoryClick = (categoryName: string) => {
    // Scroll to top immediately
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
    
    const config = categoryConfig[categoryName];
    if (config?.route) {
      navigate(config.route);
    } else if (categoryName === "Hidden Gems") {
      navigate("/hidden-gems");
    } else if (categoryName === "Real-time Updates") {
      navigate("/real-time-updates");
    } else if (categoryName === "Sustainable Tourism") {
      navigate("/sustainable-tourism");
    } else if (categoryName === "Emergency Support") {
      navigate("/emergency-support");
    }
    
    // Ensure scroll to top after navigation
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  };

  const features = [
    ...tourismCategories.map(category => ({
      icon: categoryConfig[category.name]?.icon || MapPin,
      title: category.name,
      description: `${category.description}. Discover ${category.destinations.length} amazing destinations.`,
      color: categoryConfig[category.name]?.color || "text-primary",
      bgColor: categoryConfig[category.name]?.bgColor || "bg-primary/10",
      destinationCount: category.destinations.length,
      route: categoryConfig[category.name]?.route,
      isTourismCategory: true
    })),
    {
      icon: Smartphone,
      title: "Real-time Updates",
      description: "Live transport info, weather updates, and location-based recommendations from jharkhand.sbs",
      color: "text-tertiary",
      bgColor: "bg-tertiary/10",
      isTourismCategory: true
    },
    {
      icon: Globe,
      title: "Sustainable Tourism",
      description: "Eco-friendly travel options that benefit local communities and preserve heritage",
      color: "text-accent",
      bgColor: "bg-accent/10",
      isTourismCategory: true
    },
    {
      icon: Shield,
      title: "Emergency Support",
      description: "24/7 emergency helplines and tourism assistance from official Jharkhand sources",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      isTourismCategory: true
    }
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Types of <span className="text-primary">Tourism</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover diverse tourism experiences across the beautiful state of Jharkhand
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className={`group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 bg-card/50 backdrop-blur-sm ${feature.isTourismCategory ? 'cursor-pointer' : ''}`}
                onClick={() => feature.isTourismCategory && handleCategoryClick(feature.title)}
              >
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 mx-auto ${feature.bgColor} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-lg font-semibold">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 text-center">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                  {feature.isTourismCategory && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-3 text-xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCategoryClick(feature.title);
                      }}
                    >
                      Explore {feature.title}
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button variant="hero" size="lg">
            <Brain className="w-5 h-5" />
            Try AI Assistant
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Features;