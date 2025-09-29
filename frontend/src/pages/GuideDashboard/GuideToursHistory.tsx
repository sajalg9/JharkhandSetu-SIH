import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Clock, 
  IndianRupee,
  Star,
  MessageCircle,
  Eye,
  Filter,
  Search,
  TrendingUp,
  Award,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Hardcoded tour history data (reviews moved to GuideReviews component)
const tourHistory = [
  {
    id: 'TH001',
    destination: 'Netarhat Hill Station',
    location: 'Netarhat, Jharkhand',
    date: '2024-01-15',
    duration: '2 Days',
    tourists: [
      { name: 'Rahul Sharma', email: 'rahul@email.com', phone: '+91 9876543210' },
      { name: 'Priya Gupta', email: 'priya@email.com', phone: '+91 9876543211' },
      { name: 'Amit Kumar', email: 'amit@email.com', phone: '+91 9876543212' },
      { name: 'Sneha Singh', email: 'sneha@email.com', phone: '+91 9876543213' }
    ],
    totalEarning: 12500,
    status: 'completed',
    rating: 4.8,
    reviewCount: 2,
    services: ['Transportation', 'Accommodation', 'Meals', 'Photography'],
    image: '/netarhat-bg.jpg'
  },
  {
    id: 'TH002',
    destination: 'Hundru Falls Adventure',
    location: 'Hundru Falls, Ranchi',
    date: '2024-02-10',
    duration: '1 Day',
    tourists: [
      { name: 'Vikash Yadav', email: 'vikash@email.com', phone: '+91 9876543214' },
      { name: 'Anita Devi', email: 'anita@email.com', phone: '+91 9876543215' }
    ],
    totalEarning: 3500,
    status: 'completed',
    rating: 4.9,
    reviewCount: 2,
    services: ['Transportation', 'Safety Equipment', 'Refreshments'],
    image: '/hundru-falls.jpg'
  },
  {
    id: 'TH003',
    destination: 'Parasnath Temple Trek',
    location: 'Parasnath Hill, Giridih',
    date: '2024-03-05',
    duration: '1 Day',
    tourists: [
      { name: 'Ravi Verma', email: 'ravi@email.com', phone: '+91 9876543216' },
      { name: 'Sunita Kumari', email: 'sunita@email.com', phone: '+91 9876543217' },
      { name: 'Deepak Singh', email: 'deepak@email.com', phone: '+91 9876543218' },
      { name: 'Kavita Sharma', email: 'kavita@email.com', phone: '+91 9876543219' },
      { name: 'Manoj Kumar', email: 'manoj@email.com', phone: '+91 9876543220' },
      { name: 'Asha Devi', email: 'asha@email.com', phone: '+91 9876543221' }
    ],
    totalEarning: 8400,
    status: 'completed',
    rating: 4.7,
    reviewCount: 3,
    services: ['Transportation', 'Trekking Guide', 'Breakfast', 'Temple Entry'],
    image: '/parasnath-bg.jpg'
  },
  {
    id: 'TH004',
    destination: 'Chandil Dam Boating',
    location: 'Chandil Dam, Seraikela',
    date: '2024-01-28',
    duration: 'Half Day',
    tourists: [
      { name: 'Sanjay Gupta', email: 'sanjay@email.com', phone: '+91 9876543222' },
      { name: 'Neha Agarwal', email: 'neha@email.com', phone: '+91 9876543223' },
      { name: 'Rohit Jha', email: 'rohit@email.com', phone: '+91 9876543224' }
    ],
    totalEarning: 2800,
    status: 'completed',
    rating: 4.6,
    reviewCount: 2,
    services: ['Boating', 'Photography', 'Refreshments'],
    image: '/chandil-bg.jpg'
  },
  {
    id: 'TH005',
    destination: 'Tribal Village Cultural Tour',
    location: 'Khunti District',
    date: '2024-02-20',
    duration: '1 Day',
    tourists: [
      { name: 'Dr. Rajesh Mishra', email: 'rajesh.dr@email.com', phone: '+91 9876543225' },
      { name: 'Pooja Pandey', email: 'pooja@email.com', phone: '+91 9876543226' }
    ],
    totalEarning: 4200,
    status: 'completed',
    rating: 4.9,
    reviewCount: 2,
    services: ['Cultural Guide', 'Village Entry', 'Traditional Lunch', 'Craft Workshop'],
    image: '/tribal-crafts.jpg'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'ongoing':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'cancelled':
      return 'bg-red-100 text-red-800 border-red-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle className="h-4 w-4" />;
    case 'ongoing':
      return <AlertCircle className="h-4 w-4" />;
    case 'cancelled':
      return <XCircle className="h-4 w-4" />;
    default:
      return <AlertCircle className="h-4 w-4" />;
  }
};

const GuideToursHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTour, setSelectedTour] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview');

  const filteredTours = tourHistory.filter(tour => {
    const matchesSearch = tour.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tour.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || tour.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStats = () => {
    const totalTours = tourHistory.length;
    const totalEarnings = tourHistory.reduce((sum, tour) => sum + tour.totalEarning, 0);
    const averageRating = tourHistory.reduce((sum, tour) => sum + tour.rating, 0) / totalTours;
    const totalTourists = tourHistory.reduce((sum, tour) => sum + tour.tourists.length, 0);
    const totalReviews = tourHistory.reduce((sum, tour) => sum + tour.reviewCount, 0);

    return {
      totalTours,
      totalEarnings,
      averageRating: averageRating.toFixed(1),
      totalTourists,
      totalReviews
    };
  };

  const stats = getStats();

  const renderStarRating = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < Math.floor(rating)
            ? 'text-yellow-500 fill-current'
            : index < rating
            ? 'text-yellow-500 fill-current opacity-50'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tours History</h1>
          <p className="text-gray-600 mt-1">Track your completed tours and earnings</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.totalTours}</div>
            <div className="text-sm text-gray-600">Total Tours</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">₹{stats.totalEarnings.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Total Earnings</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">{stats.averageRating}</div>
            <div className="text-sm text-gray-600">Avg Rating</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{stats.totalTourists}</div>
            <div className="text-sm text-gray-600">Total Tourists</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-indigo-600">{stats.totalReviews}</div>
            <div className="text-sm text-gray-600">Total Reviews</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search by destination or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="ongoing">Ongoing</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tours List */}
      <div className="grid gap-6">
        {filteredTours.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No tours found</h3>
              <p className="text-gray-500">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Try adjusting your search or filter criteria'
                  : "You haven't completed any tours yet."}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredTours.map((tour) => (
            <Card key={tour.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="flex flex-col lg:flex-row">
                  {/* Image */}
                  <div className="lg:w-48 h-48 lg:h-auto">
                    <img
                      src={tour.image}
                      alt={tour.destination}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold text-gray-900">
                            {tour.destination}
                          </h3>
                          <Badge className={`${getStatusColor(tour.status)} border`}>
                            {getStatusIcon(tour.status)}
                            <span className="ml-1 capitalize">{tour.status}</span>
                          </Badge>
                        </div>
                        <div className="flex items-center text-gray-600 mb-2">
                          <MapPin className="h-4 w-4 mr-1" />
                          {tour.location}
                        </div>
                        <div className="text-sm text-gray-500">
                          Tour ID: {tour.id} • Date: {new Date(tour.date).toLocaleDateString()}
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">
                          ₹{tour.totalEarning.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-500">
                          Earned
                        </div>
                      </div>
                    </div>

                    {/* Tour Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-4 py-4 border-y border-gray-100">
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-2 text-blue-500" />
                        <div>
                          <div className="font-medium">{new Date(tour.date).toLocaleDateString()}</div>
                          <div>Duration: {tour.duration}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="h-4 w-4 mr-2 text-green-500" />
                        <div>
                          <div className="font-medium">{tour.tourists.length} Tourists</div>
                          <div>Guided</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-600">
                        <Star className="h-4 w-4 mr-2 text-yellow-500" />
                        <div>
                          <div className="font-medium">{tour.rating}/5</div>
                          <div>{tour.reviewCount} Reviews</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-600">
                        <MessageCircle className="h-4 w-4 mr-2 text-purple-500" />
                        <div>
                          <div className="font-medium">Rating</div>
                          <div className="flex">
                            {renderStarRating(tour.rating)}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Services */}
                    <div className="mb-4">
                      <div className="text-sm font-medium text-gray-700 mb-2">Services Provided:</div>
                      <div className="flex flex-wrap gap-2">
                        {tour.services.map((service, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-500">
                        {tour.reviewCount} customer review{tour.reviewCount !== 1 ? 's' : ''}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedTour(tour)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Tour Details Modal */}
      {selectedTour && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedTour.destination}</h2>
                  <p className="text-gray-600">{selectedTour.location}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedTour(null)}
                >
                  ✕
                </Button>
              </div>
              
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="tourists">Tourists</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-6">
                  <div className="space-y-6">
                    <img
                      src={selectedTour.image}
                      alt={selectedTour.destination}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">Tour Details</h4>
                        <div className="space-y-2 text-sm">
                          <div><strong>Date:</strong> {new Date(selectedTour.date).toLocaleDateString()}</div>
                          <div><strong>Duration:</strong> {selectedTour.duration}</div>
                          <div><strong>Tourists:</strong> {selectedTour.tourists.length}</div>
                          <div><strong>Status:</strong> <span className="capitalize">{selectedTour.status}</span></div>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-2">Earnings & Rating</h4>
                        <div className="space-y-2 text-sm">
                          <div><strong>Total Earning:</strong> ₹{selectedTour.totalEarning.toLocaleString()}</div>
                          <div><strong>Rating:</strong> {selectedTour.rating}/5</div>
                          <div><strong>Reviews:</strong> {selectedTour.reviewCount}</div>
                          <div className="flex">
                            {renderStarRating(selectedTour.rating)}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Services Provided</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedTour.services.map((service, index) => (
                          <div key={index} className="flex items-center text-sm">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                            {service}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="tourists" className="mt-6">
                  <div>
                    <h4 className="font-semibold mb-4">Tourist Details ({selectedTour.tourists.length})</h4>
                    <div className="space-y-3">
                      {selectedTour.tourists.map((tourist, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h5 className="font-medium text-gray-900">{tourist.name}</h5>
                              <p className="text-sm text-gray-600">{tourist.email}</p>
                              <p className="text-sm text-gray-600">{tourist.phone}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>


              </Tabs>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GuideToursHistory;