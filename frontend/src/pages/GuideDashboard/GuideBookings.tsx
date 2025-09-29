import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Phone, 
  MessageCircle, 
  Check, 
  X, 
  Star,
  DollarSign,
  AlertCircle,
  RefreshCw
} from 'lucide-react';

// Booking interface
interface GuideBooking {
  id: string;
  guideId: string;
  guideName: string;
  guideImage: string;
  touristName: string;
  touristId: string;
  date: string;
  duration: string;
  specialRequests: string;
  price: number;
  status: 'pending' | 'accepted' | 'rejected' | 'completed' | 'cancelled';
  createdAt: string;
  location: string;
  paymentStatus: 'paid' | 'pending' | 'refunded';
}

const GuideBookings = () => {
  const [bookings, setBookings] = useState<GuideBooking[]>([]);
  const [activeTab, setActiveTab] = useState('pending');
  const [refreshKey, setRefreshKey] = useState(0);

  // Load bookings from localStorage
  useEffect(() => {
    const loadBookings = () => {
      const savedBookings = localStorage.getItem('jharkhand-setu-guide-bookings');
      if (savedBookings) {
        const allBookings = JSON.parse(savedBookings);
        // In a real app, filter by current guide's ID
        setBookings(allBookings);
      }
    };

    loadBookings();
    
    // Set up interval to refresh bookings every 5 seconds to catch new bookings
    const interval = setInterval(loadBookings, 5000);
    
    return () => clearInterval(interval);
  }, [refreshKey]);

  // Handle booking action
  const handleBookingAction = (bookingId: string, action: 'accept' | 'reject') => {
    const updatedBookings = bookings.map(booking => 
      booking.id === bookingId 
        ? { ...booking, status: action === 'accept' ? 'accepted' as const : 'rejected' as const }
        : booking
    );
    
    setBookings(updatedBookings);
    localStorage.setItem('jharkhand-setu-guide-bookings', JSON.stringify(updatedBookings));
  };

  // Complete booking
  const completeBooking = (bookingId: string) => {
    const updatedBookings = bookings.map(booking => 
      booking.id === bookingId 
        ? { ...booking, status: 'completed' as const }
        : booking
    );
    
    setBookings(updatedBookings);
    localStorage.setItem('jharkhand-setu-guide-bookings', JSON.stringify(updatedBookings));
  };

  // Filter bookings by status
  const getBookingsByStatus = (status: string) => {
    switch (status) {
      case 'pending':
        return bookings.filter(b => b.status === 'pending');
      case 'active':
        return bookings.filter(b => b.status === 'accepted');
      case 'completed':
        return bookings.filter(b => b.status === 'completed');
      case 'cancelled':
        return bookings.filter(b => b.status === 'rejected' || b.status === 'cancelled');
      default:
        return bookings;
    }
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'rejected':
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Format duration
  const formatDuration = (duration: string) => {
    switch (duration) {
      case 'half-day':
        return 'Half Day (4 hours)';
      case 'full-day':
        return 'Full Day (8 hours)';
      case 'multi-day':
        return 'Multi Day Tour';
      default:
        return duration;
    }
  };

  // Render booking card
  const renderBookingCard = (booking: GuideBooking) => (
    <Card key={booking.id} className="mb-4 hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
              {booking.touristName.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{booking.touristName}</h3>
              <p className="text-sm text-gray-500 flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                {booking.location}
              </p>
              <p className="text-xs text-gray-400">
                Booked on {new Date(booking.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
          
          <div className="text-right">
            <Badge className={getStatusColor(booking.status)}>
              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
            </Badge>
            <p className="text-lg font-bold text-gray-900 mt-2">₹{booking.price.toLocaleString()}</p>
            <Badge variant="outline" className="text-xs">
              {booking.paymentStatus === 'paid' ? '✓ Paid' : 'Payment Pending'}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="space-y-2">
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="w-4 h-4 mr-2" />
              <span><strong>Date:</strong> {formatDate(booking.date)}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="w-4 h-4 mr-2" />
              <span><strong>Duration:</strong> {formatDuration(booking.duration)}</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center text-sm text-gray-600">
              <User className="w-4 h-4 mr-2" />
              <span><strong>Tourist ID:</strong> {booking.touristId}</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <DollarSign className="w-4 h-4 mr-2" />
              <span><strong>Payment:</strong> {booking.paymentStatus}</span>
            </div>
          </div>
        </div>

        {booking.specialRequests && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-700 mb-1">Special Requests:</h4>
            <p className="text-sm text-gray-600">{booking.specialRequests}</p>
          </div>
        )}

        {/* Action buttons based on status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Phone className="w-4 h-4 mr-1" />
              Contact
            </Button>
            <Button variant="outline" size="sm">
              <MessageCircle className="w-4 h-4 mr-1" />
              Message
            </Button>
          </div>
          
          <div className="flex items-center space-x-2">
            {booking.status === 'pending' && (
              <>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleBookingAction(booking.id, 'reject')}
                  className="text-red-600 border-red-200 hover:bg-red-50"
                >
                  <X className="w-4 h-4 mr-1" />
                  Reject
                </Button>
                <Button 
                  size="sm"
                  onClick={() => handleBookingAction(booking.id, 'accept')}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Check className="w-4 h-4 mr-1" />
                  Accept
                </Button>
              </>
            )}
            
            {booking.status === 'accepted' && (
              <Button 
                size="sm"
                onClick={() => completeBooking(booking.id)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Check className="w-4 h-4 mr-1" />
                Mark Complete
              </Button>
            )}
            
            {booking.status === 'completed' && (
              <div className="flex items-center text-green-600">
                <Check className="w-4 h-4 mr-1" />
                <span className="text-sm">Completed</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
            <p className="text-gray-600 mt-2">Manage your tour bookings and requests</p>
          </div>
          <Button 
            variant="outline"
            onClick={() => setRefreshKey(prev => prev + 1)}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Pending</p>
                  <p className="text-3xl font-bold text-yellow-600">
                    {getBookingsByStatus('pending').length}
                  </p>
                </div>
                <AlertCircle className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Active</p>
                  <p className="text-3xl font-bold text-green-600">
                    {getBookingsByStatus('active').length}
                  </p>
                </div>
                <Check className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Completed</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {getBookingsByStatus('completed').length}
                  </p>
                </div>
                <Star className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Earnings</p>
                  <p className="text-3xl font-bold text-purple-600">
                    ₹{bookings
                      .filter(b => b.status === 'completed' || b.status === 'accepted')
                      .reduce((sum, b) => sum + b.price, 0)
                      .toLocaleString()}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Booking Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="pending">
              Pending ({getBookingsByStatus('pending').length})
            </TabsTrigger>
            <TabsTrigger value="active">
              Active ({getBookingsByStatus('active').length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed ({getBookingsByStatus('completed').length})
            </TabsTrigger>
            <TabsTrigger value="cancelled">
              Cancelled ({getBookingsByStatus('cancelled').length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending">
            <div className="space-y-4">
              {getBookingsByStatus('pending').length > 0 ? (
                getBookingsByStatus('pending').map(renderBookingCard)
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <AlertCircle className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">No Pending Bookings</h3>
                    <p className="text-gray-500">New booking requests will appear here</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="active">
            <div className="space-y-4">
              {getBookingsByStatus('active').length > 0 ? (
                getBookingsByStatus('active').map(renderBookingCard)
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <Check className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">No Active Bookings</h3>
                    <p className="text-gray-500">Accepted bookings will appear here</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="completed">
            <div className="space-y-4">
              {getBookingsByStatus('completed').length > 0 ? (
                getBookingsByStatus('completed').map(renderBookingCard)
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <Star className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">No Completed Tours</h3>
                    <p className="text-gray-500">Completed tours will appear here</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="cancelled">
            <div className="space-y-4">
              {getBookingsByStatus('cancelled').length > 0 ? (
                getBookingsByStatus('cancelled').map(renderBookingCard)
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <X className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">No Cancelled Bookings</h3>
                    <p className="text-gray-500">Cancelled bookings will appear here</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default GuideBookings;