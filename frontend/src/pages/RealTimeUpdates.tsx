import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, AlertCircle, Wifi, Cloud, Bus, Train, Car, Phone } from 'lucide-react';

const RealTimeUpdates: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [weather, setWeather] = useState({
    location: 'Ranchi, Jharkhand',
    temperature: '28°C',
    condition: 'Partly Cloudy',
    humidity: '65%',
    windSpeed: '12 km/h'
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const transportUpdates = [
    {
      type: 'Bus',
      icon: Bus,
      route: 'Ranchi - Jamshedpur',
      status: 'On Time',
      nextDeparture: '2:30 PM',
      platform: 'Platform 3',
      statusColor: 'text-green-600'
    },
    {
      type: 'Train',
      icon: Train,
      route: 'Ranchi - Kolkata Express',
      status: 'Delayed 15 min',
      nextDeparture: '3:45 PM',
      platform: 'Platform 1',
      statusColor: 'text-yellow-600'
    },
    {
      type: 'Flight',
      icon: Car,
      route: 'Ranchi - Delhi',
      status: 'Boarding',
      nextDeparture: '4:15 PM',
      platform: 'Gate A2',
      statusColor: 'text-blue-600'
    }
  ];

  const emergencyContacts = [
    { name: 'Tourist Helpline', number: '1363', icon: Phone },
    { name: 'Police', number: '100', icon: Phone },
    { name: 'Medical Emergency', number: '108', icon: Phone },
    { name: 'Fire Brigade', number: '101', icon: Phone }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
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
              <Clock className="w-4 h-4 inline mr-2" />
              Live Updates
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Real-time Updates
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto leading-relaxed text-white/90">
              Stay informed with live transport information, weather updates, and location-based recommendations 
              from official Jharkhand sources
            </p>
            
            {/* Live Time Display */}
            <div className="bg-white/10 backdrop-blur-sm px-8 py-4 rounded-2xl border border-white/20 inline-block">
              <div className="text-3xl font-bold">
                {currentTime.toLocaleTimeString()}
              </div>
              <div className="text-sm opacity-80">
                {currentTime.toLocaleDateString('en-IN', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Weather Information */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Cloud className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Current Weather</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{weather.temperature}</div>
              <div className="text-gray-600">{weather.location}</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-800 mb-2">{weather.condition}</div>
              <div className="text-gray-600">Condition</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-800 mb-2">{weather.humidity}</div>
              <div className="text-gray-600">Humidity</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-800 mb-2">{weather.windSpeed}</div>
              <div className="text-gray-600">Wind Speed</div>
            </div>
          </div>
        </div>

        {/* Transport Updates */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-green-100 p-3 rounded-lg">
              <Bus className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Transport Updates</h2>
          </div>
          
          <div className="space-y-4">
            {transportUpdates.map((update, index) => {
              const Icon = update.icon;
              return (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-gray-100 p-2 rounded-lg">
                        <Icon className="w-6 h-6 text-gray-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800">{update.route}</div>
                        <div className="text-sm text-gray-600">{update.platform}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-semibold ${update.statusColor}`}>{update.status}</div>
                      <div className="text-sm text-gray-600">Next: {update.nextDeparture}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Location-based Recommendations */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-purple-100 p-3 rounded-lg">
              <MapPin className="w-8 h-8 text-purple-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Location-based Recommendations</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-3">Nearby Attractions</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Tagore Hill - 2.5 km away</li>
                <li>• Rock Garden - 3.1 km away</li>
                <li>• Kanke Dam - 8.2 km away</li>
                <li>• Pahari Mandir - 12.5 km away</li>
              </ul>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-3">Local Services</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• ATM - 300m away</li>
                <li>• Tourist Information Center - 1.2 km</li>
                <li>• Hospital - 2.8 km away</li>
                <li>• Police Station - 1.5 km away</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-red-100 p-3 rounded-lg">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Emergency Contacts</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {emergencyContacts.map((contact, index) => {
              const Icon = contact.icon;
              return (
                <a
                  key={index}
                  href={`tel:${contact.number}`}
                  className="bg-white border border-red-200 rounded-lg p-4 text-center hover:shadow-md transition-shadow group"
                >
                  <div className="bg-red-100 p-3 rounded-lg w-fit mx-auto mb-3 group-hover:bg-red-200 transition-colors">
                    <Icon className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="font-semibold text-gray-800">{contact.name}</div>
                  <div className="text-xl font-bold text-red-600">{contact.number}</div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Network Status */}
        <div className="bg-white rounded-xl shadow-lg p-8 mt-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Wifi className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Network & Connectivity</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-green-600 text-2xl font-bold mb-2">Good</div>
              <div className="text-gray-600">Internet Connectivity</div>
            </div>
            <div className="text-center">
              <div className="text-green-600 text-2xl font-bold mb-2">4G+</div>
              <div className="text-gray-600">Mobile Network</div>
            </div>
            <div className="text-center">
              <div className="text-blue-600 text-2xl font-bold mb-2">Available</div>
              <div className="text-gray-600">Free WiFi Zones</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealTimeUpdates;