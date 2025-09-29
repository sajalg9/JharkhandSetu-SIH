import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  MapPin, 
  Star, 
  Shield, 
  Clock, 
  Users, 
  Phone, 
  MessageCircle,
  Heart,
  Filter,
  CheckCircle,
  Award,
  Globe,
  Camera,
  Mountain,
  Building,
  TreePine,
  Compass,
  Target,
  Wallet
} from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

// Interest categories for guide matching
const interestCategories = [
  { id: 'nature', label: 'Nature & Wildlife', icon: TreePine, color: 'bg-green-500' },
  { id: 'cultural', label: 'Cultural Tours', icon: Building, color: 'bg-blue-500' },
  { id: 'adventure', label: 'Adventure Sports', icon: Mountain, color: 'bg-orange-500' },
  { id: 'heritage', label: 'Heritage Sites', icon: Award, color: 'bg-purple-500' },
  { id: 'spiritual', label: 'Spiritual Journey', icon: Compass, color: 'bg-indigo-500' },
  { id: 'photography', label: 'Photography Tours', icon: Camera, color: 'bg-pink-500' }
];

// Guide interface
interface Guide {
  id: string;
  name: string;
  image: string;
  location: string;
  specializations: string[];
  languages: string[];
  rating: number;
  reviews: number;
  experience: number;
  isVerified: boolean;
  price: number;
  availability: 'Available' | 'Busy' | 'Offline';
  bio: string;
  totalTours: number;
  responseTime: string;
  matchPercentage?: number;
}

// Mock guides data
const mockGuides: Guide[] = [
  {
    id: 'guide-1',
    name: 'Rajesh Kumar',
    image: '/placeholder.svg',
    location: 'Ranchi, Jharkhand',
    specializations: ['Cultural Tours', 'Heritage Sites', 'Spiritual Journey'],
    languages: ['Hindi', 'English', 'Mundari'],
    rating: 4.9,
    reviews: 147,
    experience: 8,
    isVerified: true,
    price: 1500,
    availability: 'Available',
    bio: 'Expert local guide with deep knowledge of Jharkhand\'s rich cultural heritage and spiritual sites.',
    totalTours: 300,
    responseTime: '< 1 hour'
  },
  {
    id: 'guide-2',
    name: 'Priya Singh',
    image: '/placeholder.svg',
    location: 'Jamshedpur, Jharkhand',
    specializations: ['Nature & Wildlife', 'Adventure Sports', 'Photography Tours'],
    languages: ['Hindi', 'English', 'Bengali'],
    rating: 4.8,
    reviews: 89,
    experience: 5,
    isVerified: true,
    price: 2000,
    availability: 'Available',
    bio: 'Adventure enthusiast and wildlife photographer specializing in Jharkhand\'s natural beauty.',
    totalTours: 180,
    responseTime: '< 30 min'
  },
  {
    id: 'guide-3',
    name: 'Amit Tribal',
    image: '/placeholder.svg',
    location: 'Khunti, Jharkhand',
    specializations: ['Cultural Tours', 'Nature & Wildlife', 'Spiritual Journey'],
    languages: ['Hindi', 'Santali', 'Ho'],
    rating: 4.7,
    reviews: 203,
    experience: 12,
    isVerified: true,
    price: 1200,
    availability: 'Busy',
    bio: 'Indigenous tribal guide offering authentic experiences of Jharkhand\'s tribal culture and traditions.',
    totalTours: 450,
    responseTime: '< 2 hours'
  },
  {
    id: 'guide-4',
    name: 'Sunita Devi',
    image: '/placeholder.svg',
    location: 'Deoghar, Jharkhand',
    specializations: ['Heritage Sites', 'Spiritual Journey', 'Cultural Tours'],
    languages: ['Hindi', 'English', 'Maithili'],
    rating: 4.9,
    reviews: 156,
    experience: 7,
    isVerified: true,
    price: 1800,
    availability: 'Available',
    bio: 'Specialist in religious and heritage tours, particularly Baba Baidyanath temple and surrounding areas.',
    totalTours: 280,
    responseTime: '< 45 min'
  },
  {
    id: 'guide-5',
    name: 'Vikash Mahato',
    image: '/placeholder.svg',
    location: 'Dhanbad, Jharkhand',
    specializations: ['Adventure Sports', 'Nature & Wildlife', 'Photography Tours'],
    languages: ['Hindi', 'English', 'Kurmali'],
    rating: 4.6,
    reviews: 67,
    experience: 4,
    isVerified: false,
    price: 1000,
    availability: 'Available',
    bio: 'Young and energetic guide focusing on adventure activities and nature photography.',
    totalTours: 120,
    responseTime: '< 1 hour'
  },
  {
    id: 'guide-6',
    name: 'Meera Oraon',
    image: '/placeholder.svg',
    location: 'Gumla, Jharkhand',
    specializations: ['Cultural Tours', 'Heritage Sites', 'Nature & Wildlife'],
    languages: ['Hindi', 'Oraon', 'English'],
    rating: 4.8,
    reviews: 94,
    experience: 6,
    isVerified: true,
    price: 1400,
    availability: 'Available',
    bio: 'Cultural expert showcasing the authentic tribal lifestyle and natural beauty of rural Jharkhand.',
    totalTours: 200,
    responseTime: '< 30 min'
  }
];

const FindGuide = () => {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('discover');
  const [aiRecommendations, setAiRecommendations] = useState<Guide[]>([]);
  const [allGuides, setAllGuides] = useState<Guide[]>([]);
  const [favoriteGuides, setFavoriteGuides] = useState<string[]>([]);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const [paymentPin, setPaymentPin] = useState('');
  const [showPinError, setShowPinError] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState('');
  const [showPaymentMessage, setShowPaymentMessage] = useState(false);
  const [bookingDate, setBookingDate] = useState('');
  const [tourDuration, setTourDuration] = useState('full-day');
  const [specialRequests, setSpecialRequests] = useState('');  // Initialize data
  useEffect(() => {
    setAllGuides(mockGuides);
    
    // Load favorite guides from localStorage
    const savedFavorites = localStorage.getItem('jharkhand-setu-favorite-guides');
    if (savedFavorites) {
      setFavoriteGuides(JSON.parse(savedFavorites));
    }

    // Load user interests from localStorage or context
    const userProfile = localStorage.getItem('jharkhand-setu-user-profile');
    if (userProfile) {
      const profile = JSON.parse(userProfile);
      if (profile.interests) {
        setSelectedInterests(profile.interests);
      }
    }
  }, []);

  // Generate AI recommendations based on user interests
  useEffect(() => {
    if (selectedInterests.length > 0) {
      const recommendations = mockGuides
        .map(guide => {
          // Calculate match percentage based on interests
          const matchingSpecializations = guide.specializations.filter(spec => 
            selectedInterests.some(interest => 
              spec.toLowerCase().includes(interest.toLowerCase()) ||
              interest.toLowerCase().includes(spec.toLowerCase())
            )
          );
          
          const matchPercentage = Math.round((matchingSpecializations.length / selectedInterests.length) * 100);
          
          return {
            ...guide,
            matchPercentage: Math.min(matchPercentage + Math.floor(Math.random() * 20), 100)
          };
        })
        .filter(guide => guide.matchPercentage > 0)
        .sort((a, b) => {
          // Sort by match percentage, then by rating, then by verified status
          if (b.matchPercentage !== a.matchPercentage) {
            return b.matchPercentage - a.matchPercentage;
          }
          if (b.rating !== a.rating) {
            return b.rating - a.rating;
          }
          return b.isVerified ? 1 : -1;
        });

      setAiRecommendations(recommendations);
    }
  }, [selectedInterests]);

  // Handle interest selection
  const toggleInterest = (interestId: string) => {
    setSelectedInterests(prev => {
      const newInterests = prev.includes(interestId)
        ? prev.filter(id => id !== interestId)
        : [...prev, interestId];
      
      // Save to localStorage
      const userProfile = JSON.parse(localStorage.getItem('jharkhand-setu-user-profile') || '{}');
      userProfile.interests = newInterests;
      localStorage.setItem('jharkhand-setu-user-profile', JSON.stringify(userProfile));
      
      return newInterests;
    });
  };

  // Handle favorite toggle
  const toggleFavorite = (guideId: string) => {
    setFavoriteGuides(prev => {
      const newFavorites = prev.includes(guideId)
        ? prev.filter(id => id !== guideId)
        : [...prev, guideId];
      
      localStorage.setItem('jharkhand-setu-favorite-guides', JSON.stringify(newFavorites));
      return newFavorites;
    });
  };

  // Filter guides based on search query
  const filteredGuides = allGuides.filter(guide =>
    guide.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    guide.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    guide.specializations.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Get favorite guides
  const favoriteGuidesData = allGuides.filter(guide => favoriteGuides.includes(guide.id));

  // Get wallet balance from localStorage
  const getWalletBalance = () => {
    const savedBalance = localStorage.getItem('jharkhand-setu-wallet-balance');
    return savedBalance ? JSON.parse(savedBalance) : { total: 5000, inr: 4500, matic: 500 };
  };

  // Handle guide booking
  const handleBookGuide = (guide: Guide) => {
    setSelectedGuide(guide);
    setIsBookingModalOpen(true);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setBookingDate(tomorrow.toISOString().split('T')[0]);
  };

  // Process booking payment
  const processBooking = () => {
    if (!selectedGuide || !bookingDate) return;

    // Verify PIN
    if (paymentPin !== '5500') {
      setShowPinError(true);
      setPaymentMessage('Invalid PIN! Please enter the correct payment PIN.');
      setShowPaymentMessage(true);
      setTimeout(() => {
        setShowPaymentMessage(false);
        setShowPinError(false);
      }, 3000);
      return;
    }

    const walletBalance = getWalletBalance();
    const totalCost = selectedGuide.price;

    // Check wallet balance
    if (totalCost > walletBalance.total) {
      setPaymentMessage('Insufficient wallet balance! Please add funds to your wallet.');
      setShowPaymentMessage(true);
      setTimeout(() => setShowPaymentMessage(false), 5000);
      return;
    }

    // Create booking ID
    const bookingId = `GD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // Create guide booking
    const newGuideBooking = {
      id: bookingId,
      guideId: selectedGuide.id,
      guideName: selectedGuide.name,
      guideImage: selectedGuide.image,
      touristName: 'Current User', // This would come from user context
      touristId: 'user-123', // This would come from user context
      date: bookingDate,
      duration: tourDuration,
      specialRequests: specialRequests,
      price: totalCost,
      status: 'pending',
      createdAt: new Date().toISOString(),
      location: selectedGuide.location,
      paymentStatus: 'paid'
    };

    // Save guide booking to localStorage
    const existingGuideBookings = JSON.parse(localStorage.getItem('jharkhand-setu-guide-bookings') || '[]');
    existingGuideBookings.push(newGuideBooking);
    localStorage.setItem('jharkhand-setu-guide-bookings', JSON.stringify(existingGuideBookings));

    // Deduct from wallet
    const newWalletBalance = {
      ...walletBalance,
      total: walletBalance.total - totalCost,
      inr: Math.max(0, walletBalance.inr - (totalCost * 0.9)),
      matic: Math.max(0, walletBalance.matic - (totalCost * 0.1))
    };
    localStorage.setItem('jharkhand-setu-wallet-balance', JSON.stringify(newWalletBalance));

    // Show success message
    setPaymentMessage(`Booking confirmed! ₹${totalCost.toLocaleString()} has been deducted from your wallet.`);
    setShowPaymentMessage(true);
    setTimeout(() => setShowPaymentMessage(false), 5000);

    // Reset and close modal
    resetBookingForm();
    setIsBookingModalOpen(false);
  };

  // Reset booking form
  const resetBookingForm = () => {
    setPaymentPin('');
    setShowPinError(false);
    setBookingDate('');
    setTourDuration('full-day');
    setSpecialRequests('');
    setSelectedGuide(null);
  };

  // Render guide card
  const renderGuideCard = (guide: Guide, showMatchPercentage = false) => (
    <Card key={guide.id} className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <div className="relative">
            <img
              src={guide.image}
              alt={guide.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            {guide.isVerified && (
              <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  {guide.name}
                  {guide.isVerified && (
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      <Shield className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </h3>
                <p className="text-sm text-gray-500 flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {guide.location}
                </p>
              </div>
              
              <div className="text-right">
                <div className="flex items-center mb-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                  <span className="text-sm font-medium">{guide.rating}</span>
                  <span className="text-xs text-gray-500 ml-1">({guide.reviews})</span>
                </div>
                {showMatchPercentage && guide.matchPercentage && (
                  <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                    <Target className="w-3 h-3 mr-1" />
                    {guide.matchPercentage}% match
                  </Badge>
                )}
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{guide.bio}</p>

            <div className="flex flex-wrap gap-2 mb-3">
              {guide.specializations.slice(0, 3).map((spec, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {spec}
                </Badge>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs text-gray-500 mb-4">
              <div className="flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {guide.experience} years exp
              </div>
              <div className="flex items-center">
                <Users className="w-3 h-3 mr-1" />
                {guide.totalTours} tours
              </div>
              <div className="flex items-center">
                <Globe className="w-3 h-3 mr-1" />
                {guide.languages.join(', ')}
              </div>
              <div className="flex items-center">
                <MessageCircle className="w-3 h-3 mr-1" />
                {guide.responseTime}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Badge 
                  variant={guide.availability === 'Available' ? 'default' : 'secondary'}
                  className={guide.availability === 'Available' ? 'bg-green-500' : ''}
                >
                  {guide.availability}
                </Badge>
                <span className="text-lg font-bold text-gray-900">₹{guide.price}</span>
                <span className="text-xs text-gray-500">/day</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleFavorite(guide.id)}
                  className="p-2"
                >
                  <Heart className={`w-4 h-4 ${favoriteGuides.includes(guide.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
                <Button variant="outline" size="sm">
                  <Phone className="w-4 h-4 mr-1" />
                  Contact
                </Button>
                <Button 
                  size="sm" 
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => handleBookGuide(guide)}
                >
                  <MessageCircle className="w-4 h-4 mr-1" />
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your Perfect Guide</h1>
          <p className="text-gray-600">Discover expert local guides tailored to your interests</p>
        </div>

        {/* Interest Selection */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Tell us about your interests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {interestCategories.map((category) => {
                const IconComponent = category.icon;
                const isSelected = selectedInterests.includes(category.id);
                
                return (
                  <button
                    key={category.id}
                    onClick={() => toggleInterest(category.id)}
                    className={`p-4 rounded-lg border-2 transition-all text-center hover:scale-105 ${
                      isSelected 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full ${category.color} flex items-center justify-center mx-auto mb-2`}>
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    <span className={`text-sm font-medium ${isSelected ? 'text-blue-700' : 'text-gray-700'}`}>
                      {category.label}
                    </span>
                  </button>
                );
              })}
            </div>
            {selectedInterests.length > 0 && (
              <div className="mt-4 p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-700">
                  Great! We'll find guides that match your interests: {selectedInterests.length} selected
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Search and Tabs */}
        <div className="mb-6">
          <div className="flex items-center space-x-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search guides by name, location, or specialization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="discover">
                AI Recommendations ({aiRecommendations.length})
              </TabsTrigger>
              <TabsTrigger value="all">
                All Guides ({filteredGuides.length})
              </TabsTrigger>
              <TabsTrigger value="verified">
                Verified Only ({filteredGuides.filter(g => g.isVerified).length})
              </TabsTrigger>
              <TabsTrigger value="favorites">
                Favorites ({favoriteGuidesData.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="discover" className="mt-6">
              {selectedInterests.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <Target className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                      Select Your Interests
                    </h3>
                    <p className="text-gray-500">
                      Choose your interests above to get AI-powered guide recommendations
                    </p>
                  </CardContent>
                </Card>
              ) : aiRecommendations.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <Search className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                      No Matching Guides Found
                    </h3>
                    <p className="text-gray-500">
                      Try adjusting your interests or browse all guides
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                      <span className="font-medium text-blue-900">AI Recommendations</span>
                    </div>
                    <p className="text-sm text-blue-700">
                      These guides are specially selected based on your interests and preferences. 
                      Match percentages show how well they align with what you're looking for.
                    </p>
                  </div>
                  {aiRecommendations.map(guide => renderGuideCard(guide, true))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="all" className="mt-6">
              <div className="space-y-4">
                {filteredGuides.map(guide => renderGuideCard(guide))}
              </div>
            </TabsContent>

            <TabsContent value="verified" className="mt-6">
              <div className="space-y-4">
                {filteredGuides.filter(guide => guide.isVerified).map(guide => renderGuideCard(guide))}
              </div>
            </TabsContent>

            <TabsContent value="favorites" className="mt-6">
              {favoriteGuidesData.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <Heart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                      No Favorite Guides Yet
                    </h3>
                    <p className="text-gray-500">
                      Add guides to your favorites by clicking the heart icon
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {favoriteGuidesData.map(guide => renderGuideCard(guide))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>

        {/* Booking Modal */}
        {selectedGuide && (
          <Dialog open={isBookingModalOpen} onOpenChange={setIsBookingModalOpen}>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Book {selectedGuide.name}</DialogTitle>
                <DialogDescription>
                  Complete your booking with secure payment
                </DialogDescription>
              </DialogHeader>

              {showPaymentMessage && (
                <div className={`p-3 rounded-lg border flex items-center gap-2 ${
                  paymentMessage.includes('Insufficient') || paymentMessage.includes('Invalid') 
                    ? 'bg-red-50 border-red-200 text-red-700' 
                    : 'bg-green-50 border-green-200 text-green-700'
                }`}>
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">{paymentMessage}</span>
                </div>
              )}

              <div className="space-y-4">
                {/* Guide Info */}
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <img
                    src={selectedGuide.image}
                    alt={selectedGuide.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold">{selectedGuide.name}</h3>
                    <p className="text-sm text-gray-500">{selectedGuide.location}</p>
                    <div className="flex items-center mt-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm ml-1">{selectedGuide.rating} ({selectedGuide.reviews} reviews)</span>
                    </div>
                  </div>
                </div>

                {/* Booking Date */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tour Date</label>
                  <Input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                {/* Duration */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Duration</label>
                  <select
                    value={tourDuration}
                    onChange={(e) => setTourDuration(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="half-day">Half Day (4 hours) - ₹{Math.round(selectedGuide.price * 0.6)}</option>
                    <option value="full-day">Full Day (8 hours) - ₹{selectedGuide.price}</option>
                    <option value="multi-day">Multi Day - ₹{selectedGuide.price * 2}</option>
                  </select>
                </div>

                {/* Special Requests */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Special Requests (Optional)</label>
                  <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Any specific places you'd like to visit or requirements..."
                    className="w-full p-2 border border-gray-300 rounded-md"
                    rows={3}
                  />
                </div>

                {/* Payment PIN */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-red-600">Payment PIN *</label>
                  <Input
                    type="password"
                    value={paymentPin}
                    onChange={(e) => {
                      setPaymentPin(e.target.value);
                      if (showPinError) {
                        setShowPinError(false);
                        setShowPaymentMessage(false);
                      }
                    }}
                    placeholder="Enter your 4-digit payment PIN"
                    maxLength={4}
                    className={showPinError ? 'border-red-500 focus:border-red-500' : ''}
                  />
                </div>

                {/* Price Summary */}
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Total Cost:</span>
                    <span className="text-xl font-bold text-blue-600">
                      ₹{tourDuration === 'half-day' ? Math.round(selectedGuide.price * 0.6) : 
                        tourDuration === 'multi-day' ? selectedGuide.price * 2 : selectedGuide.price}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">Payment will be deducted from your wallet</p>
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => {
                  setIsBookingModalOpen(false);
                  resetBookingForm();
                }}>
                  Cancel
                </Button>
                <Button 
                  onClick={processBooking}
                  disabled={!bookingDate || !paymentPin}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Wallet className="w-4 h-4 mr-2" />
                  Pay & Book
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
};

export default FindGuide;