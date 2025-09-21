import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingBag, Heart, Verified } from "lucide-react";
import tribalCrafts from "@/assets/tribal-crafts.jpg";

const LocalMarketplace = () => {
  const products = [
    {
      id: 1,
      name: "Sohrai Wall Art",
      artisan: "Dulari Devi",
      village: "Hazaribagh",
      price: "₹2,500",
      rating: 4.9,
      image: tribalCrafts,
      category: "Traditional Art",
      verified: true
    },
    {
      id: 2,
      name: "Dokra Metal Craft",
      artisan: "Ram Kumar",
      village: "Chaibasa",
      price: "₹1,800",
      rating: 4.8,
      image: tribalCrafts,
      category: "Metal Work",
      verified: true
    },
    {
      id: 3,
      name: "Tribal Textile",
      artisan: "Sumitra Kumari",
      village: "Gumla",
      price: "₹3,200",
      rating: 4.7,
      image: tribalCrafts,
      category: "Handloom",
      verified: true
    },
    {
      id: 4,
      name: "Bamboo Handicraft",
      artisan: "Birsa Munda",
      village: "Khunti",
      price: "₹950",
      rating: 4.9,
      image: tribalCrafts,
      category: "Bamboo Craft",
      verified: true
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Authentic <span className="text-tertiary">Tribal Marketplace</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Support local artisans and take home authentic pieces of Jharkhand's rich cultural heritage
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product) => (
            <Card key={product.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="secondary" className="bg-white/90 text-foreground">
                    {product.category}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3 flex gap-2">
                  {product.verified && (
                    <div className="bg-primary/90 backdrop-blur-sm rounded-full p-1.5">
                      <Verified className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <button className="bg-white/90 backdrop-blur-sm rounded-full p-1.5 hover:bg-white transition-colors">
                    <Heart className="w-4 h-4 text-foreground hover:text-red-500" />
                  </button>
                </div>
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <span className="text-sm font-medium">{product.rating}</span>
                </div>
              </div>
              
              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                
                <div className="text-sm text-muted-foreground mb-3">
                  <p className="font-medium">By {product.artisan}</p>
                  <p>{product.village} Village</p>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-primary">{product.price}</span>
                </div>
                
                <Button variant="tertiary" className="w-full">
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="sunset" size="lg">
            <ShoppingBag className="w-5 h-5" />
            Explore Full Marketplace
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LocalMarketplace;