import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, AlertCircle, MapPin, Clock, Shield, Hospital, Car, Users, Globe } from 'lucide-react';

const EmergencySupport: React.FC = () => {
  const emergencyNumbers = [
    {
      service: "Tourist Helpline Jharkhand",
      number: "1363",
      description: "24/7 tourism assistance and information",
      icon: Phone,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      available: "24/7"
    },
    {
      service: "Police Emergency",
      number: "100",
      description: "Immediate police assistance",
      icon: Shield,
      color: "text-red-600",
      bgColor: "bg-red-100",
      available: "24/7"
    },
    {
      service: "Medical Emergency",
      number: "108",
      description: "Ambulance and medical emergency services",
      icon: Hospital,
      color: "text-green-600",
      bgColor: "bg-green-100",
      available: "24/7"
    },
    {
      service: "Fire Brigade",
      number: "101",
      description: "Fire emergency and rescue services",
      icon: AlertCircle,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
      available: "24/7"
    },
    {
      service: "Road Accident Helpline",
      number: "1073",
      description: "Road accident emergency assistance",
      icon: Car,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      available: "24/7"
    },
    {
      service: "Women Helpline",
      number: "181",
      description: "Emergency assistance for women in distress",
      icon: Users,
      color: "text-pink-600",
      bgColor: "bg-pink-100",
      available: "24/7"
    }
  ];

  const emergencyServices = [
    {
      title: "Nearest Hospitals",
      icon: Hospital,
      color: "text-green-600",
      bgColor: "bg-green-100",
      locations: [
        { name: "RIMS Hospital", address: "Bariatu, Ranchi", distance: "2.5 km", phone: "0651-2451070" },
        { name: "Medica Superspecialty Hospital", address: "Murhuma, Ranchi", distance: "3.2 km", phone: "0651-3040400" },
        { name: "Raj Hospital", address: "Harmu, Ranchi", distance: "4.1 km", phone: "0651-2361401" }
      ]
    },
    {
      title: "Police Stations",
      icon: Shield,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      locations: [
        { name: "Kotwali Police Station", address: "Main Road, Ranchi", distance: "1.8 km", phone: "0651-2562626" },
        { name: "Lalpur Police Station", address: "Lalpur, Ranchi", distance: "2.7 km", phone: "0651-2461234" },
        { name: "Doranda Police Station", address: "Doranda, Ranchi", distance: "3.5 km", phone: "0651-2461567" }
      ]
    },
    {
      title: "Tourist Assistance Centers",
      icon: MapPin,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      locations: [
        { name: "Jharkhand Tourism Office", address: "Engineering College, Ranchi", distance: "2.1 km", phone: "0651-2446456" },
        { name: "Tourist Information Center", address: "Railway Station, Ranchi", distance: "5.2 km", phone: "0651-2562789" },
        { name: "Airport Tourist Desk", address: "Birsa Munda Airport", distance: "8.5 km", phone: "0651-2781234" }
      ]
    }
  ];

  const safetyTips = [
    "Always carry a copy of your identification documents",
    "Share your travel itinerary with family or friends",
    "Keep emergency contact numbers saved in your phone",
    "Avoid traveling alone in isolated areas, especially at night",
    "Stay in touch with your accommodation about your whereabouts",
    "Keep some cash for emergencies as card services may not be available everywhere",
    "Be aware of local customs and dress appropriately",
    "Carry a basic first aid kit for minor injuries",
    "Stay hydrated and protect yourself from extreme weather",
    "Trust your instincts - if something feels wrong, seek help immediately"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white">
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
              <AlertCircle className="w-4 h-4 inline mr-2" />
              Emergency Ready
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Emergency Support
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto leading-relaxed text-white/90">
              Your safety is our priority. Access 24/7 emergency helplines and tourism assistance 
              from official Jharkhand sources
            </p>
            
            {/* Emergency Alert */}
            <div className="bg-red-600/30 backdrop-blur-sm border border-white/30 rounded-2xl p-6 max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-3 mb-4">
                <AlertCircle className="w-8 h-8 text-white" />
                <span className="text-2xl font-bold">Emergency? Call 112</span>
              </div>
              <p className="text-white/90">
                For immediate emergency assistance, dial 112 - the unified emergency number for India
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Emergency Numbers */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Emergency Contact Numbers
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Save these important numbers in your phone for quick access during emergencies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {emergencyNumbers.map((emergency, index) => {
              const Icon = emergency.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`${emergency.bgColor} p-3 rounded-lg`}>
                      <Icon className={`w-6 h-6 ${emergency.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{emergency.service}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{emergency.available}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4 text-sm">{emergency.description}</p>
                  
                  <a
                    href={`tel:${emergency.number}`}
                    className={`block w-full text-center py-3 px-4 rounded-lg font-bold text-white transition-colors ${emergency.color.replace('text-', 'bg-').replace('-600', '-600')} hover:${emergency.color.replace('text-', 'bg-').replace('-600', '-700')}`}
                  >
                    Call {emergency.number}
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* Emergency Services Locations */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Emergency Services Near You
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Find the nearest emergency services and assistance centers
            </p>
          </div>

          <div className="space-y-8">
            {emergencyServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`${service.bgColor} p-3 rounded-lg`}>
                      <Icon className={`w-8 h-8 ${service.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">{service.title}</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {service.locations.map((location, locationIndex) => (
                      <div key={locationIndex} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <h4 className="font-semibold text-lg mb-2">{location.name}</h4>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>{location.address}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Car className="w-4 h-4" />
                            <span>{location.distance}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            <a href={`tel:${location.phone}`} className="text-blue-600 hover:underline">
                              {location.phone}
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Safety Tips */}
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-8 mb-16">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-orange-100 p-3 rounded-lg">
              <Shield className="w-8 h-8 text-orange-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Safety Tips for Travelers</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {safetyTips.map((tip, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="bg-orange-200 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                </div>
                <p className="text-gray-700">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What to Do in Emergency */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            What to Do in an Emergency
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-600">1</span>
              </div>
              <h3 className="font-semibold text-lg mb-3">Stay Calm</h3>
              <p className="text-gray-600">Take a deep breath and assess the situation. Panic can cloud judgment.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">2</span>
              </div>
              <h3 className="font-semibold text-lg mb-3">Call for Help</h3>
              <p className="text-gray-600">Dial the appropriate emergency number based on the type of emergency.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">3</span>
              </div>
              <h3 className="font-semibold text-lg mb-3">Follow Instructions</h3>
              <p className="text-gray-600">Listen carefully to emergency operators and follow their guidance.</p>
            </div>
          </div>
          
          <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <Globe className="w-6 h-6 text-blue-600" />
              <h3 className="font-semibold text-lg">Additional Resources</h3>
            </div>
            <ul className="space-y-2 text-gray-700">
              <li>• Embassy/Consulate contact information for international visitors</li>
              <li>• Travel insurance emergency contact numbers</li>
              <li>• Hotel/accommodation emergency contacts</li>
              <li>• Local emergency services in regional languages</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencySupport;