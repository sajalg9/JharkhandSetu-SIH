import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Calendar, 
  Star, 
  TrendingUp, 
  MapPin,
  Clock,
  Award,
  MessageSquare,
  DollarSign,
  Eye,
  BookOpen,
  Camera
} from 'lucide-react';

const GuideDashboard = () => {
  const { currentUser } = useAuth();

  const guideStats = [
    {
      title: 'Total Tours',
      value: '47',
      icon: MapPin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      change: '+5 this month'
    },
    {
      title: 'Rating',
      value: currentUser?.profile?.rating?.toFixed(1) || '4.8',
      icon: Star,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      change: `${currentUser?.profile?.totalReviews || 23} reviews`
    },
    {
      title: 'Active Bookings',
      value: '8',
      icon: Calendar,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: 'Next: Tomorrow'
    },
    {
      title: 'Earnings',
      value: '₹18,500',
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      change: 'This month'
    }
  ];

  const upcomingTours = [
    {
      title: 'Hundru Falls Adventure',
      tourists: 6,
      date: 'Tomorrow, 9:00 AM',
      duration: '6 hours',
      status: 'confirmed',
      payment: '₹3,600'
    },
    {
      title: 'Tribal Village Cultural Tour',
      tourists: 4,
      date: 'Oct 25, 10:00 AM',
      duration: '8 hours',
      status: 'pending',
      payment: '₹4,800'
    },
    {
      title: 'Betla Wildlife Safari',
      tourists: 8,
      date: 'Oct 28, 6:00 AM',
      duration: '12 hours',
      status: 'confirmed',
      payment: '₹7,200'
    }
  ];

  const recentReviews = [
    {
      tourist: 'Priya Sharma',
      rating: 5,
      comment: 'Amazing guide! Very knowledgeable about local culture and history.',
      tour: 'Ranchi Heritage Walk',
      date: '2 days ago'
    },
    {
      tourist: 'Rahul Kumar',
      rating: 4,
      comment: 'Great experience at Hundru Falls. The guide was very helpful.',
      tour: 'Hundru Falls Adventure',
      date: '1 week ago'
    }
  ];

  const specializations = currentUser?.profile?.specializations || ['Cultural Tours', 'Adventure Tours', 'Wildlife Safari'];
  const languages = currentUser?.profile?.languages || ['Hindi', 'English', 'Odia'];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome, Guide {currentUser?.profile?.firstName || currentUser?.username}!
              </h1>
              <p className="text-gray-600">
                Manage your tours, connect with tourists, and showcase Jharkhand's beauty.
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <Award className="h-3 w-3 mr-1" />
                {currentUser?.profile?.experience || 3} Years Experience
              </Badge>
              {currentUser?.isVerified && (
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  Verified Guide
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {guideStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-3 rounded-full ${stat.bgColor}`}>
                      <IconComponent className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">{stat.change}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Tours */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Upcoming Tours
                </CardTitle>
                <CardDescription>
                  Your scheduled tours and bookings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingTours.map((tour, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{tour.title}</h3>
                        <Badge 
                          variant={tour.status === 'confirmed' ? 'default' : 'secondary'}
                          className={tour.status === 'confirmed' ? 'bg-green-100 text-green-800' : ''}
                        >
                          {tour.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {tour.tourists} tourists
                          </span>
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {tour.duration}
                          </span>
                        </div>
                        <span className="font-medium text-green-600">{tour.payment}</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{tour.date}</p>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4" variant="outline">
                  View All Tours
                </Button>
              </CardContent>
            </Card>

            {/* Recent Reviews */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Recent Reviews
                </CardTitle>
                <CardDescription>
                  What tourists are saying about your tours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentReviews.map((review, index) => (
                    <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-medium text-gray-900">{review.tourist}</p>
                          <p className="text-sm text-gray-600">{review.tour}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center mb-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating 
                                    ? 'text-yellow-400 fill-current' 
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-xs text-gray-500">{review.date}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 italic">"{review.comment}"</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Create New Tour
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Eye className="h-4 w-4 mr-2" />
                  View Profile
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Camera className="h-4 w-4 mr-2" />
                  Upload Photos
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Tour History
                </Button>
              </CardContent>
            </Card>

            {/* Guide Profile Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Specializations</p>
                    <div className="flex flex-wrap gap-2">
                      {specializations.map((spec, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {spec}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Languages</p>
                    <div className="flex flex-wrap gap-2">
                      {languages.map((lang, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">Profile Views</span>
                      <span className="text-sm text-gray-600">127 this week</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  This Month
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Tours Completed</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">New Reviews</span>
                    <span className="font-medium">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Response Rate</span>
                    <span className="font-medium text-green-600">98%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Repeat Customers</span>
                    <span className="font-medium">15%</span>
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

export default GuideDashboard;