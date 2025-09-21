import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Users, Clock, IndianRupee } from 'lucide-react';

const PlanTrip = () => {
  const [tripData, setTripData] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    travelers: 1,
    budget: '',
    tripType: 'leisure'
  });

  const popularDestinations = [
    { name: 'Ranchi', image: '🌲', description: 'Capital city with lakes and hills' },
    { name: 'Netarhat', image: '🏔️', description: 'Hill station with sunrise views' },
    { name: 'Betla National Park', image: '🐅', description: 'Wildlife sanctuary' },
    { name: 'Deoghar', image: '🛕', description: 'Religious destination' }
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Plan New Trip</h1>
      <p className="text-gray-600 mb-6">Plan your next adventure in Jharkhand</p>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trip Planning Form */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Trip Details</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Destination
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={tripData.destination}
                  onChange={(e) => setTripData({...tripData, destination: e.target.value})}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Where do you want to go?"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                value={tripData.startDate}
                onChange={(e) => setTripData({...tripData, startDate: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <input
                type="date"
                value={tripData.endDate}
                onChange={(e) => setTripData({...tripData, endDate: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Travelers
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <input
                  type="number"
                  min="1"
                  value={tripData.travelers}
                  onChange={(e) => setTripData({...tripData, travelers: parseInt(e.target.value)})}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Budget (₹)
              </label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <input
                  type="number"
                  value={tripData.budget}
                  onChange={(e) => setTripData({...tripData, budget: e.target.value})}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your budget"
                />
              </div>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trip Type
              </label>
              <select
                value={tripData.tripType}
                onChange={(e) => setTripData({...tripData, tripType: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="leisure">Leisure</option>
                <option value="adventure">Adventure</option>
                <option value="religious">Religious</option>
                <option value="business">Business</option>
                <option value="family">Family</option>
              </select>
            </div>
          </div>
          
          <Button className="w-full mt-6">
            Create Trip Plan
          </Button>
        </div>
        
        {/* Popular Destinations */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Popular Destinations</h3>
          <div className="space-y-3">
            {popularDestinations.map((place, index) => (
              <div 
                key={index} 
                className="p-3 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => setTripData({...tripData, destination: place.name})}
              >
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-3">{place.image}</span>
                  <h4 className="font-medium text-gray-900">{place.name}</h4>
                </div>
                <p className="text-sm text-gray-600">{place.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanTrip;
