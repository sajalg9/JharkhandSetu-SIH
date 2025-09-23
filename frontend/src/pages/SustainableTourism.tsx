import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Leaf, Users, Heart, Recycle, TreePine, Award, Globe, Shield } from 'lucide-react';

const SustainableTourism: React.FC = () => {
  const sustainablePractices = [
    {
      icon: TreePine,
      title: "Eco-friendly Accommodations",
      description: "Stay at certified green hotels and eco-lodges that minimize environmental impact",
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      icon: Users,
      title: "Community-based Tourism",
      description: "Support local communities through authentic cultural experiences and homestays",
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      icon: Recycle,
      title: "Waste Reduction",
      description: "Follow reduce, reuse, recycle principles during your travels",
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      icon: Heart,
      title: "Cultural Preservation",
      description: "Respect and support the preservation of local traditions and heritage",
      color: "text-red-600",
      bgColor: "bg-red-100"
    }
  ];

  const greenDestinations = [
    {
      name: "Betla National Park",
      description: "Experience wildlife conservation efforts while supporting local communities",
      image: "/api/placeholder/400/250",
      certifications: ["Eco-certified", "Community-supported"]
    },
    {
      name: "Netarhat Hill Station",
      description: "Solar-powered accommodations and organic farming experiences",
      image: "/api/placeholder/400/250",
      certifications: ["Green certified", "Organic farming"]
    },
    {
      name: "Tribal Villages of Khunti",
      description: "Authentic cultural experiences that directly benefit indigenous communities",
      image: "/api/placeholder/400/250",
      certifications: ["Community-owned", "Cultural preservation"]
    }
  ];

  const tips = [
    "Use public transportation or shared rides when possible",
    "Choose local guides and services to support the economy",
    "Respect wildlife and maintain safe distances",
    "Buy souvenirs from local artisans and cooperatives",
    "Conserve water and energy during your stay",
    "Pack reusable items to minimize waste",
    "Learn about local customs before visiting",
    "Offset your carbon footprint when traveling by air"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 py-16">
          {/* Back Button */}
          <div className="mb-6">
            <Link
              to="/"
              className="inline-flex items-center text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </div>

          <div className="text-center">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-semibold mb-6 border border-white/30">
              <Leaf className="w-4 h-4 inline mr-2" />
              Eco-Friendly Travel
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Sustainable Tourism
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto leading-relaxed text-white/90">
              Explore Jharkhand responsibly with eco-friendly travel options that benefit local communities 
              and preserve our natural heritage for future generations
            </p>
            
            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 text-base">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <TreePine className="w-5 h-5" />
                <span className="font-medium">50+ Eco-certified Sites</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Users className="w-5 h-5" />
                <span className="font-medium">Community-owned Experiences</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Award className="w-5 h-5" />
                <span className="font-medium">Certified Green Practices</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Sustainable Practices */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Our Sustainable Practices
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We are committed to promoting responsible tourism that protects our environment 
              and supports local communities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sustainablePractices.map((practice, index) => {
              const Icon = practice.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className={`${practice.bgColor} p-4 rounded-lg w-fit mb-4`}>
                    <Icon className={`w-8 h-8 ${practice.color}`} />
                  </div>
                  <h3 className="font-semibold text-lg mb-3">{practice.title}</h3>
                  <p className="text-gray-600 text-sm">{practice.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Green Destinations */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Featured Green Destinations
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover certified sustainable destinations in Jharkhand
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {greenDestinations.map((destination, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-48 bg-gradient-to-br from-green-200 to-emerald-300 flex items-center justify-center">
                  <div className="text-center text-gray-600">
                    <Globe className="w-16 h-16 mx-auto mb-2" />
                    <div className="text-sm">Sustainable Destination</div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-xl mb-3">{destination.name}</h3>
                  <p className="text-gray-600 mb-4">{destination.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {destination.certifications.map((cert, certIndex) => (
                      <span 
                        key={certIndex}
                        className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Statistics */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Our Environmental Impact
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">85%</div>
              <div className="text-gray-600">Carbon Footprint Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">2,500+</div>
              <div className="text-gray-600">Local Jobs Created</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">75%</div>
              <div className="text-gray-600">Waste Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600 mb-2">15+</div>
              <div className="text-gray-600">Communities Supported</div>
            </div>
          </div>
        </div>

        {/* Sustainable Travel Tips */}
        <div className="bg-green-50 rounded-xl p-8 mb-16">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-green-100 p-3 rounded-lg">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Sustainable Travel Tips</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tips.map((tip, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="bg-green-200 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                </div>
                <p className="text-gray-700">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Partners */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Our Certifications & Partners
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-green-100 p-6 rounded-lg mb-4">
                <Award className="w-12 h-12 text-green-600 mx-auto" />
              </div>
              <h3 className="font-semibold mb-2">Green Tourism Certified</h3>
              <p className="text-sm text-gray-600">Officially recognized for sustainable practices</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-100 p-6 rounded-lg mb-4">
                <Globe className="w-12 h-12 text-blue-600 mx-auto" />
              </div>
              <h3 className="font-semibold mb-2">UN Global Compact</h3>
              <p className="text-sm text-gray-600">Supporting UN Sustainable Development Goals</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 p-6 rounded-lg mb-4">
                <Users className="w-12 h-12 text-purple-600 mx-auto" />
              </div>
              <h3 className="font-semibold mb-2">Community Partners</h3>
              <p className="text-sm text-gray-600">Working with local communities and NGOs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SustainableTourism;