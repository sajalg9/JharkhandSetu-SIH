import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  MapPin, 
  Calendar, 
  Star, 
  Heart, 
  TrendingUp, 
  Camera,
  Bookmark,
  Route,
  Mountain,
  TreePine
} from 'lucide-react';

const TouristDashboard = () => {
  const { currentUser } = useAuth();

  const quickStats = [
    {
      title: 'Places Visited',
      value: currentUser?.profile?.travelHistory?.length || 0,
      icon: MapPin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Bookings',
      value: '5',
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Wishlist',
      value: '12',
      icon: Heart,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      title: 'Reviews',
      value: '8',
      icon: Star,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    }
  ];

  const recentActivities = [
    {
      action: 'Visited',
      place: 'Hundru Falls',
      date: '2 days ago',
      rating: 5
    },
    {
      action: 'Booked',
      place: 'Tribal Village Tour',
      date: '1 week ago',
      rating: null
    },
    {
      action: 'Reviewed',
      place: 'Pahari Mandir',
      date: '2 weeks ago',
      rating: 4
    }
  ];

  const recommendedPlaces = [
    {
      name: 'Jagannath Temple',
      location: 'Ranchi',
      image: '/api/placeholder/300/200',
      rating: 4.5,
      type: 'Religious'
    },
    {
      name: 'Betla National Park',
      location: 'Palamau',
      image: '/api/placeholder/300/200',
      rating: 4.7,
      type: 'Nature'
    },
    {
      name: 'Rajrappa Falls',
      location: 'Ramgarh',
      image: '/api/placeholder/300/200',
      rating: 4.3,
      type: 'Adventure'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {currentUser?.profile?.firstName || currentUser?.username}!
          </h1>
          <p className="text-gray-600">
            Ready for your next adventure in Jharkhand? Explore amazing destinations and create unforgettable memories.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-full ${stat.bgColor}`}>
                      <IconComponent className={`h-6 w-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activities */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Recent Activities
                </CardTitle>
                <CardDescription>
                  Your latest travel experiences and bookings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 rounded-full">
                          <MapPin className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {activity.action} {activity.place}
                          </p>
                          <p className="text-sm text-gray-600">{activity.date}</p>
                        </div>
                      </div>
                      {activity.rating && (
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < activity.rating 
                                  ? 'text-yellow-400 fill-current' 
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recommended Places */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mountain className="h-5 w-5 mr-2" />
                  Recommended for You
                </CardTitle>
                <CardDescription>
                  Discover new places based on your interests
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recommendedPlaces.map((place, index) => (
                    <div key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                      <div className="h-32 bg-gradient-to-r from-green-400 to-blue-500"></div>
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 mb-1">{place.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{place.location}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                            {place.type}
                          </span>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                            <span className="text-sm text-gray-600">{place.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Camera className="h-4 w-4 mr-2" />
                  Share Experience
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Bookmark className="h-4 w-4 mr-2" />
                  Plan New Trip
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Route className="h-4 w-4 mr-2" />
                  Find Guide
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <TreePine className="h-4 w-4 mr-2" />
                  Explore Nature
                </Button>
              </CardContent>
            </Card>

            {/* Profile Completion */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Complete Your Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Profile Completion</span>
                    <span className="font-medium">65%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">
                    Add your interests and travel preferences to get better recommendations.
                  </p>
                  <Button variant="outline" size="sm" className="w-full mt-3">
                    Complete Profile
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Weather Widget */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Weather in Ranchi</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-1">24°C</div>
                  <p className="text-sm text-gray-600 mb-2">Partly Cloudy</p>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>High: 28°C</span>
                    <span>Low: 18°C</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TouristDashboard;