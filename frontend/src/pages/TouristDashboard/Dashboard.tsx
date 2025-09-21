import React from 'react';
import { TrendingUp, MapPin, Users, Calendar } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { title: 'Total Trips', value: '12', icon: MapPin, color: 'bg-blue-500' },
    { title: 'Places Visited', value: '28', icon: TrendingUp, color: 'bg-green-500' },
    { title: 'Guides Met', value: '6', icon: Users, color: 'bg-purple-500' },
    { title: 'Upcoming Trips', value: '3', icon: Calendar, color: 'bg-orange-500' },
  ];

  const recentActivities = [
    { action: 'Visited Ranchi Lake', date: '2 days ago', type: 'visit' },
    { action: 'Added Betla National Park to wishlist', date: '5 days ago', type: 'wishlist' },
    { action: 'Booked guide for Netarhat', date: '1 week ago', type: 'booking' },
    { action: 'Reviewed Hotel Ashoka', date: '2 weeks ago', type: 'review' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Dashboard</h1>
      <p className="text-gray-600 mb-6">Welcome to your tourism dashboard!</p>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <div className={`p-3 rounded-full ${stat.color} text-white mr-4`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activities and Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.date}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  activity.type === 'visit' ? 'bg-green-100 text-green-800' :
                  activity.type === 'wishlist' ? 'bg-blue-100 text-blue-800' :
                  activity.type === 'booking' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-purple-100 text-purple-800'
                }`}>
                  {activity.type}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Recommended for You</h3>
          <div className="space-y-3">
            {[
              { name: 'Hundru Falls', reason: 'Based on your nature preferences' },
              { name: 'Jagannath Temple', reason: 'Popular in your area' },
              { name: 'Palamau Tiger Reserve', reason: 'Wildlife enthusiasts love this' }
            ].map((recommendation, index) => (
              <div key={index} className="p-3 border border-gray-200 rounded-md hover:bg-gray-50">
                <h4 className="font-medium text-gray-900">{recommendation.name}</h4>
                <p className="text-sm text-gray-600">{recommendation.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;