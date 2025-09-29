import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  DollarSign, 
  Users, 
  Star, 
  TrendingUp, 
  MapPin,
  Clock,
  CheckCircle
} from 'lucide-react';

interface UserData {
  id?: string;
  username?: string;
  email?: string;
  profile?: {
    firstName?: string;
    lastName?: string;
    rating?: number;
    totalReviews?: number;
    specializations?: string[];
    experience?: number;
  };
  isVerified?: boolean;
}

interface GuideDashboardMainProps {
  userData: UserData;
}

const GuideDashboardMain: React.FC<GuideDashboardMainProps> = ({ userData }) => {
  const displayName = userData.profile?.firstName || userData.username || 'Guide';

  // Mock data for dashboard stats
  const dashboardStats = {
    totalBookings: 47,
    pendingBookings: 5,
    totalEarnings: 3250.50,
    monthlyEarnings: 680.00,
    activeClients: 23,
    averageRating: userData.profile?.rating || 4.8,
    totalReviews: userData.profile?.totalReviews || 42
  };

  // Mock recent bookings
  const recentBookings = [
    {
      id: 1,
      clientName: "Sarah Johnson",
      tour: "Historical City Walk",
      date: "2025-09-25",
      time: "10:00 AM",
      status: "confirmed",
      earnings: 125.00
    },
    {
      id: 2,
      clientName: "Mike Chen",
      tour: "Food & Culture Tour",
      date: "2025-09-24",
      time: "2:00 PM",
      status: "pending",
      earnings: 180.00
    },
    {
      id: 3,
      clientName: "Emma Wilson",
      tour: "Architecture Tour",
      date: "2025-09-23",
      time: "9:00 AM",
      status: "completed",
      earnings: 150.00
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-xl p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {displayName}!
        </h1>
        <p className="text-green-100 mb-4">
          Here's what's happening with your tours today.
        </p>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center">
            <CheckCircle className="w-4 h-4 mr-2" />
                        {userData.isVerified ? 'Verified Guide' : 'Pending Verification'}
          </div>
          <div className="flex items-center">
            <Star className="w-4 h-4 mr-2" />
            {dashboardStats.averageRating} Rating
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-2" />
            {dashboardStats.totalReviews} Reviews
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardStats.totalBookings}</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{"\u20B9"}{dashboardStats.monthlyEarnings}</div>
            <p className="text-xs text-muted-foreground">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardStats.activeClients}</div>
            <p className="text-xs text-muted-foreground">
              +7 new this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardStats.averageRating}</div>
            <p className="text-xs text-muted-foreground">
              Based on {dashboardStats.totalReviews} reviews
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              Recent Bookings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentBookings.map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm">{booking.clientName}</h4>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{booking.tour}</p>
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                      <MapPin className="w-3 h-3 mr-1" />
                      {booking.date} at {booking.time}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-green-600">{"\u20B9"}{booking.earnings}</div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Bookings
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                Create New Tour Package
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Users className="w-4 h-4 mr-2" />
                View Client Messages
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <DollarSign className="w-4 h-4 mr-2" />
                Request Payout
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Star className="w-4 h-4 mr-2" />
                Respond to Reviews
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Clock className="w-4 h-4 mr-2" />
                Update Availability
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {"\u20B9"}{dashboardStats.totalEarnings}
              </div>
              <div className="text-sm text-gray-600">Total Earnings</div>
              <div className="text-xs text-gray-500 mt-1">All time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {dashboardStats.pendingBookings}
              </div>
              <div className="text-sm text-gray-600">Pending Bookings</div>
              <div className="text-xs text-gray-500 mt-1">Require attention</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {userData.profile?.experience || 2}
              </div>
              <div className="text-sm text-gray-600">Years Experience</div>
              <div className="text-xs text-gray-500 mt-1">As a guide</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GuideDashboardMain;