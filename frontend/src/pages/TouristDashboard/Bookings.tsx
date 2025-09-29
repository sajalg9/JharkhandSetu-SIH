import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Calendar, 
  MapPin, 
  Phone, 
  Users, 
  Download, 
  Edit, 
  X, 
  Star,
  Clock,
  CreditCard,
  QrCode,
  FileText,
  MessageCircle,
  Hotel,
  Mountain,
  UserCheck,
  CheckCircle,
  Plus,
  Wallet,
  AlertCircle
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Interface for booking data
interface BookingBase {
  id: string;
  type: 'accommodation' | 'activity' | 'guide';
  image: string;
  name: string;
  location: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled' | 'Pending';
  price: number;
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  phone?: string;
  canReview?: boolean;
  cancelledBy?: string;
  cancelDate?: string;
  refundAmount?: number;
}

interface AccommodationBooking extends BookingBase {
  type: 'accommodation';
  checkIn: string;
  checkOut: string;
  roomType: string;
  guests: {
    adults: number;
    children: number;
  };
}

interface ActivityBooking extends BookingBase {
  type: 'activity';
  date: string;
  timeSlot: string;
  participants: number;
  guidelines?: string;
}

interface GuideBooking extends BookingBase {
  type: 'guide';
  service: string;
  date: string;
  duration: string;
  languages: string[];
}

type Booking = AccommodationBooking | ActivityBooking | GuideBooking;

// Review interface
interface Review {
  bookingId: string;
  rating: number;
  text: string;
  dateCreated: string;
  bookingName: string;
  bookingType: string;
}

const Bookings = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [isEditingReview, setIsEditingReview] = useState(false);
  
  // Add booking modal states
  const [isAddBookingModalOpen, setIsAddBookingModalOpen] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    type: 'accommodation' as 'accommodation' | 'activity' | 'guide',
    name: '',
    location: '',
    price: '',
    checkIn: '',
    checkOut: '',
    roomType: '',
    guests: { adults: 1, children: 0 },
    date: '',
    timeSlot: '',
    participants: 1,
    service: '',
    duration: '',
    languages: [] as string[]
  });
  const [paymentMessage, setPaymentMessage] = useState('');
  const [showPaymentMessage, setShowPaymentMessage] = useState(false);
  const [paymentPin, setPaymentPin] = useState('');
  const [showPinError, setShowPinError] = useState(false);
  
  // Mock reviews storage (in real app, this would come from backend)
  const [reviews, setReviews] = useState<Review[]>(() => {
    // Load reviews from localStorage on component mount
    const savedReviews = localStorage.getItem('jharkhand-setu-reviews');
    return savedReviews ? JSON.parse(savedReviews) : [
      {
        bookingId: 'JH-H-11111',
        rating: 4,
        text: 'Great stay at Netarhat Resort! Beautiful views and excellent service.',
        dateCreated: '2025-09-25',
        bookingName: 'Netarhat Resort',
        bookingType: 'accommodation'
      }
    ];
  });

  // Bookings state management with localStorage
  const [bookings, setBookings] = useState<{
    upcoming: Booking[];
    completed: Booking[];
    cancelled: Booking[];
  }>(() => {
    const savedBookings = localStorage.getItem('jharkhand-setu-bookings');
    return savedBookings ? JSON.parse(savedBookings) : {
    upcoming: [
      {
        id: 'JH-H-12345',
        type: 'accommodation' as const,
        image: '/chandil-bg.jpg',
        name: 'Chanakya BNR Hotel',
        location: 'Ranchi, Jharkhand',
        checkIn: '2025-10-26',
        checkOut: '2025-10-28',
        roomType: 'Deluxe Room',
        guests: { adults: 2, children: 1 },
        status: 'Confirmed',
        price: 5000,
        paymentStatus: 'Paid',
        phone: '+91 9876543210'
      },
      {
        id: 'JH-A-67890',
        type: 'activity' as const,
        image: '/kiriburu-bg.jpg',
        name: 'Jeep Safari at Betla National Park',
        location: 'Betla National Park, Palamu',
        date: '2025-10-26',
        timeSlot: '6:00 AM - 9:00 AM',
        participants: 4,
        status: 'Confirmed',
        price: 1200,
        paymentStatus: 'Paid',
        guidelines: 'Carry water, wear comfortable shoes, bring ID proof'
      },
      {
        id: 'JH-G-11223',
        type: 'guide' as const,
        image: '/placeholder.svg',
        name: 'Ramesh Kumar',
        service: 'Local Guide for Rajmahal Hills',
        location: 'Rajmahal Hills, Sahebganj',
        date: '2025-10-28',
        duration: 'Full Day',
        languages: ['Hindi', 'English', 'Santhali'],
        status: 'Confirmed',
        price: 1500,
        paymentStatus: 'Paid',
        phone: '+91 9876543211'
      }
    ],
    completed: [
      {
        id: 'JH-H-11111',
        type: 'accommodation' as const,
        image: '/netarhat-bg.jpg',
        name: 'Netarhat Resort',
        location: 'Netarhat, Jharkhand',
        checkIn: '2025-09-15',
        checkOut: '2025-09-17',
        roomType: 'Premium Suite',
        guests: { adults: 2, children: 0 },
        status: 'Completed',
        price: 7500,
        paymentStatus: 'Paid',
        phone: '+91 9876543212',
        canReview: true
      },
      {
        id: 'JH-A-22222',
        type: 'activity' as const,
        image: '/hundru-falls.jpg',
        name: 'Hundru Falls Trek & Photography',
        location: 'Hundru Falls, Ranchi',
        date: '2025-09-20',
        timeSlot: '7:00 AM - 2:00 PM',
        participants: 2,
        status: 'Completed',
        price: 800,
        paymentStatus: 'Paid',
        canReview: true
      }
    ],
    cancelled: [
      {
        id: 'JH-H-33333',
        type: 'accommodation' as const,
        image: '/getalsud-bg.jpg',
        name: 'Getalsud Dam Resort',
        location: 'Getalsud, Jharkhand',
        checkIn: '2025-09-10',
        checkOut: '2025-09-12',
        roomType: 'Deluxe Room',
        guests: { adults: 3, children: 1 },
        status: 'Cancelled',
        price: 4500,
        paymentStatus: 'Refunded',
        cancelledBy: 'User',
        cancelDate: '2025-09-08',
        refundAmount: 4050
      }
    ]
    };
  });

  // Wallet balance state (integrated with wallet component)
  const [walletBalance, setWalletBalance] = useState(() => {
    const savedWalletBalance = localStorage.getItem('jharkhand-setu-wallet-balance');
    return savedWalletBalance ? JSON.parse(savedWalletBalance) : {
      total: 100500.75,
      matic: 125.50,
      inr: 10250.75
    };
  });

  // Listen for localStorage changes to keep reviews in sync
  useEffect(() => {
    const handleStorageChange = () => {
      const savedReviews = localStorage.getItem('jharkhand-setu-reviews');
      if (savedReviews) {
        setReviews(JSON.parse(savedReviews));
      }
    };

    // Listen for storage events (when localStorage is changed in another tab/component)
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Check if booking already has a review
  const getBookingReview = (bookingId: string) => {
    return reviews.find(review => review.bookingId === bookingId);
  };

  // Open review modal
  const openReviewModal = (booking: Booking) => {
    const existingReview = getBookingReview(booking.id);
    setSelectedBooking(booking);
    
    if (existingReview) {
      setIsEditingReview(true);
      setReviewRating(existingReview.rating);
      setReviewText(existingReview.text);
    } else {
      setIsEditingReview(false);
      setReviewRating(0);
      setReviewText('');
    }
    
    setIsReviewModalOpen(true);
  };

  // Close review modal
  const closeReviewModal = () => {
    setIsReviewModalOpen(false);
    setSelectedBooking(null);
    setReviewRating(0);
    setReviewText('');
    setHoverRating(0);
    setIsEditingReview(false);
  };

  // Submit review
  const submitReview = () => {
    if (!selectedBooking || reviewRating === 0) return;

    const newReview: Review = {
      bookingId: selectedBooking.id,
      rating: reviewRating,
      text: reviewText,
      dateCreated: new Date().toISOString().split('T')[0],
      bookingName: selectedBooking.name,
      bookingType: selectedBooking.type
    };

    let updatedReviews: Review[];
    
    if (isEditingReview) {
      // Update existing review
      updatedReviews = reviews.map(review => 
        review.bookingId === selectedBooking.id ? newReview : review
      );
    } else {
      // Add new review
      updatedReviews = [...reviews, newReview];
    }

    // Update state and localStorage
    setReviews(updatedReviews);
    localStorage.setItem('jharkhand-setu-reviews', JSON.stringify(updatedReviews));

    // Show success message
    setShowSuccessMessage(true);
    closeReviewModal();
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 3000);
  };

  // Star rating component
  const StarRating = ({ rating, onRatingChange, size = 'w-6 h-6' }: { 
    rating: number; 
    onRatingChange: (rating: number) => void;
    size?: string;
  }) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${size} cursor-pointer transition-colors ${
              star <= (hoverRating || rating)
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300 hover:text-yellow-400'
            }`}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
            onClick={() => onRatingChange(star)}
          />
        ))}
      </div>
    );
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'completed':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'accommodation':
        return <Hotel className="h-5 w-5" />;
      case 'activity':
        return <Mountain className="h-5 w-5" />;
      case 'guide':
        return <UserCheck className="h-5 w-5" />;
      default:
        return <Calendar className="h-5 w-5" />;
    }
  };

  const renderBookingCard = (booking: Booking) => {
    return (
      <Card key={booking.id} className="mb-4 hover:shadow-lg transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              {getTypeIcon(booking.type)}
              <div>
                <CardTitle className="text-lg">{booking.name}</CardTitle>
                <CardDescription className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {booking.location}
                </CardDescription>
              </div>
            </div>
            <div className="text-right">
              <Badge className={getStatusColor(booking.status)}>
                {booking.status}
              </Badge>
              <p className="text-sm text-gray-600 mt-1">ID: {booking.id}</p>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="flex gap-4">
            {/* Image */}
            <div className="flex-shrink-0">
              <img 
                src={booking.image} 
                alt={booking.name}
                className="w-24 h-24 object-cover rounded-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/placeholder.svg';
                }}
              />
            </div>

            {/* Details */}
            <div className="flex-1 space-y-3">
              {/* Accommodation Details */}
              {booking.type === 'accommodation' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Check-in</p>
                    <p className="text-sm flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(booking.checkIn).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Check-out</p>
                    <p className="text-sm flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(booking.checkOut).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Room Type</p>
                    <p className="text-sm">{booking.roomType}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Guests</p>
                    <p className="text-sm flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {booking.guests.adults} Adults, {booking.guests.children} Children
                    </p>
                  </div>
                </div>
              )}

              {/* Activity Details */}
              {booking.type === 'activity' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Date</p>
                    <p className="text-sm flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(booking.date).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Time Slot</p>
                    <p className="text-sm flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {booking.timeSlot}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Participants</p>
                    <p className="text-sm flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {booking.participants} People
                    </p>
                  </div>
                  {booking.guidelines && (
                    <div className="col-span-2">
                      <p className="text-sm font-medium text-gray-700">Guidelines</p>
                      <p className="text-xs text-gray-600">{booking.guidelines}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Guide Details */}
              {booking.type === 'guide' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Service</p>
                    <p className="text-sm">{booking.service}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Date & Duration</p>
                    <p className="text-sm flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(booking.date).toLocaleDateString('en-IN')} ({booking.duration})
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm font-medium text-gray-700">Languages</p>
                    <div className="flex gap-2 mt-1">
                      {booking.languages.map((lang: string, index: number) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Price and Payment */}
              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Total Price</p>
                    <p className="text-lg font-bold text-green-600 flex items-center gap-1">
                      <CreditCard className="h-4 w-4" />
                      ₹{booking.price.toLocaleString()} ({booking.paymentStatus})
                    </p>
                  </div>
                  {booking.refundAmount && (
                    <div>
                      <p className="text-sm font-medium text-gray-700">Refund Amount</p>
                      <p className="text-sm text-blue-600">₹{booking.refundAmount.toLocaleString()}</p>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  {activeTab === 'upcoming' && (
                    <>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-1" />
                        Voucher
                      </Button>
                      {booking.type === 'activity' && (
                        <Button size="sm" variant="outline">
                          <QrCode className="h-4 w-4 mr-1" />
                          Ticket
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4 mr-1" />
                        Manage
                      </Button>
                      {booking.phone && (
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4 mr-1" />
                          Contact
                        </Button>
                      )}
                    </>
                  )}

                  {activeTab === 'completed' && booking.canReview && (
                    <Button 
                      size="sm" 
                      className="bg-yellow-600 hover:bg-yellow-700"
                      onClick={() => openReviewModal(booking)}
                    >
                      <Star className="h-4 w-4 mr-1" />
                      {getBookingReview(booking.id) ? 'Edit Review' : 'Review'}
                    </Button>
                  )}

                  {activeTab === 'completed' && (
                    <Button size="sm" variant="outline">
                      <MessageCircle className="h-4 w-4 mr-1" />
                      Rebook
                    </Button>
                  )}

                  {activeTab === 'cancelled' && (
                    <Button size="sm" variant="outline">
                      <FileText className="h-4 w-4 mr-1" />
                      Details
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const getTabCount = (tab: string) => {
    return bookings[tab as keyof typeof bookings]?.length || 0;
  };

  // Save bookings to localStorage
  const saveBookings = (newBookings: typeof bookings) => {
    setBookings(newBookings);
    localStorage.setItem('jharkhand-setu-bookings', JSON.stringify(newBookings));
  };

  // Save wallet balance to localStorage
  const saveWalletBalance = (newBalance: typeof walletBalance) => {
    setWalletBalance(newBalance);
    localStorage.setItem('jharkhand-setu-wallet-balance', JSON.stringify(newBalance));
  };

  // Add new booking function
  const addBooking = () => {
    if (!bookingForm.name || !bookingForm.location || !bookingForm.price) return;

    const price = parseFloat(bookingForm.price);
    
    // Check if user has sufficient balance
    if (price > walletBalance.total) {
      setPaymentMessage('Insufficient wallet balance! Please add funds to your wallet.');
      setShowPaymentMessage(true);
      setTimeout(() => setShowPaymentMessage(false), 5000);
      return;
    }

    // Verify payment PIN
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

    // Generate booking ID
    const bookingId = `JH-${bookingForm.type.charAt(0).toUpperCase()}-${Math.floor(Math.random() * 90000) + 10000}`;
    
    let newBooking: Booking;
    
    // Create booking based on type
    if (bookingForm.type === 'accommodation') {
      newBooking = {
        id: bookingId,
        type: 'accommodation',
        image: '/placeholder.svg',
        name: bookingForm.name,
        location: bookingForm.location,
        checkIn: bookingForm.checkIn,
        checkOut: bookingForm.checkOut,
        roomType: bookingForm.roomType || 'Standard Room',
        guests: bookingForm.guests,
        status: 'Confirmed',
        price: price,
        paymentStatus: 'Paid'
      } as AccommodationBooking;
    } else if (bookingForm.type === 'activity') {
      newBooking = {
        id: bookingId,
        type: 'activity',
        image: '/placeholder.svg',
        name: bookingForm.name,
        location: bookingForm.location,
        date: bookingForm.date,
        timeSlot: bookingForm.timeSlot || '9:00 AM - 5:00 PM',
        participants: bookingForm.participants,
        status: 'Confirmed',
        price: price,
        paymentStatus: 'Paid'
      } as ActivityBooking;
    } else {
      newBooking = {
        id: bookingId,
        type: 'guide',
        image: '/placeholder.svg',
        name: bookingForm.name,
        service: bookingForm.service || 'Local Guide Service',
        location: bookingForm.location,
        date: bookingForm.date,
        duration: bookingForm.duration || 'Full Day',
        languages: bookingForm.languages.length > 0 ? bookingForm.languages : ['English', 'Hindi'],
        status: 'Confirmed',
        price: price,
        paymentStatus: 'Paid'
      } as GuideBooking;
    }

    // Update bookings
    const updatedBookings = {
      ...bookings,
      upcoming: [...bookings.upcoming, newBooking]
    };
    saveBookings(updatedBookings);

    // Deduct money from wallet
    const newWalletBalance = {
      ...walletBalance,
      total: walletBalance.total - price,
      inr: Math.max(0, walletBalance.inr - (price * 0.9)),
      matic: Math.max(0, walletBalance.matic - (price * 0.1))
    };
    saveWalletBalance(newWalletBalance);

    // Show success message
    setPaymentMessage(`Booking confirmed! ₹${price.toLocaleString()} has been deducted from your wallet.`);
    setShowPaymentMessage(true);
    setTimeout(() => setShowPaymentMessage(false), 5000);
    
    // Reset form and close modal
    resetBookingForm();
    setIsAddBookingModalOpen(false);
  };

  // Reset booking form
  const resetBookingForm = () => {
    setBookingForm({
      type: 'accommodation',
      name: '',
      location: '',
      price: '',
      checkIn: '',
      checkOut: '',
      roomType: '',
      guests: { adults: 1, children: 0 },
      date: '',
      timeSlot: '',
      participants: 1,
      service: '',
      duration: '',
      languages: []
    });
    setPaymentPin('');
    setShowPinError(false);
  };

  // Move booking to completed (simulate payment completion)
  const completeBooking = (bookingId: string) => {
    const booking = bookings.upcoming.find(b => b.id === bookingId);
    if (!booking) return;

    const updatedBookings = {
      ...bookings,
      upcoming: bookings.upcoming.filter(b => b.id !== bookingId),
      completed: [...bookings.completed, { ...booking, status: 'Completed' as const, canReview: true }]
    };
    saveBookings(updatedBookings);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
            <p className="text-gray-600 mt-2">Manage all your Jharkhand tourism bookings</p>
          </div>
          <Button 
            onClick={() => setIsAddBookingModalOpen(true)}
            className="bg-green-600 hover:bg-green-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add New Booking
          </Button>
        </div>

        {/* Success/Error Messages */}
        {showSuccessMessage && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            <span>Review {isEditingReview ? 'updated' : 'submitted'} successfully!</span>
          </div>
        )}

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="upcoming" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Upcoming ({getTabCount('upcoming')})
            </TabsTrigger>
            <TabsTrigger value="completed" className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              Completed ({getTabCount('completed')})
            </TabsTrigger>
            <TabsTrigger value="cancelled" className="flex items-center gap-2">
              <X className="h-4 w-4" />
              Cancelled ({getTabCount('cancelled')})
            </TabsTrigger>
          </TabsList>

          {/* Tab Content */}
          <TabsContent value="upcoming">
            <div className="space-y-4">
              {bookings.upcoming.length > 0 ? (
                bookings.upcoming.map(renderBookingCard)
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <Calendar className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">No Upcoming Bookings</h3>
                    <p className="text-gray-500">You don't have any upcoming bookings. Start exploring Jharkhand!</p>
                    <Button className="mt-4">
                      Explore Destinations
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="completed">
            <div className="space-y-4">
              {bookings.completed.length > 0 ? (
                bookings.completed.map(renderBookingCard)
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <Star className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">No Completed Bookings</h3>
                    <p className="text-gray-500">Your completed bookings will appear here.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="cancelled">
            <div className="space-y-4">
              {bookings.cancelled.length > 0 ? (
                bookings.cancelled.map(renderBookingCard)
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <X className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">No Cancelled Bookings</h3>
                    <p className="text-gray-500">Your cancelled bookings will appear here.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Success Message */}
        {showSuccessMessage && (
          <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            Your review has been submitted successfully!
          </div>
        )}

        {/* Add Booking Modal */}
        <Dialog open={isAddBookingModalOpen} onOpenChange={setIsAddBookingModalOpen}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Booking</DialogTitle>
              <DialogDescription>
                Create a new booking and pay instantly with your wallet
              </DialogDescription>
            </DialogHeader>
            
            {showPaymentMessage && (
              <div className={`p-3 rounded-lg border flex items-center gap-2 ${
                paymentMessage.includes('Insufficient') || paymentMessage.includes('Error') 
                  ? 'bg-red-50 border-red-200 text-red-700' 
                  : 'bg-green-50 border-green-200 text-green-700'
              }`}>
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">{paymentMessage}</span>
              </div>
            )}

            <div className="space-y-4">
              {/* Booking Type */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Booking Type</label>
                <Select 
                  value={bookingForm.type} 
                  onValueChange={(value: 'accommodation' | 'activity' | 'guide') => 
                    setBookingForm({...bookingForm, type: value})
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select booking type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="accommodation">Accommodation</SelectItem>
                    <SelectItem value="activity">Activity</SelectItem>
                    <SelectItem value="guide">Guide Service</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  {bookingForm.type === 'accommodation' ? 'Hotel/Resort Name' : 
                   bookingForm.type === 'activity' ? 'Activity Name' : 'Guide Name'}
                </label>
                <Input
                  value={bookingForm.name}
                  onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})}
                  placeholder={`Enter ${bookingForm.type === 'accommodation' ? 'hotel' : 
                    bookingForm.type === 'activity' ? 'activity' : 'guide'} name`}
                />
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <Input
                  value={bookingForm.location}
                  onChange={(e) => setBookingForm({...bookingForm, location: e.target.value})}
                  placeholder="Enter location"
                />
              </div>

              {/* Price */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Price (₹)</label>
                <Input
                  type="number"
                  value={bookingForm.price}
                  onChange={(e) => setBookingForm({...bookingForm, price: e.target.value})}
                  placeholder="Enter price"
                />
              </div>

              {/* Conditional Fields based on type */}
              {bookingForm.type === 'accommodation' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Check-in Date</label>
                      <Input
                        type="date"
                        value={bookingForm.checkIn}
                        onChange={(e) => setBookingForm({...bookingForm, checkIn: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Check-out Date</label>
                      <Input
                        type="date"
                        value={bookingForm.checkOut}
                        onChange={(e) => setBookingForm({...bookingForm, checkOut: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Adults</label>
                      <Input
                        type="number"
                        min="1"
                        value={bookingForm.guests.adults}
                        onChange={(e) => setBookingForm({
                          ...bookingForm, 
                          guests: {...bookingForm.guests, adults: parseInt(e.target.value) || 1}
                        })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Children</label>
                      <Input
                        type="number"
                        min="0"
                        value={bookingForm.guests.children}
                        onChange={(e) => setBookingForm({
                          ...bookingForm, 
                          guests: {...bookingForm.guests, children: parseInt(e.target.value) || 0}
                        })}
                      />
                    </div>
                  </div>
                </>
              )}

              {bookingForm.type === 'activity' && (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Date</label>
                    <Input
                      type="date"
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Participants</label>
                    <Input
                      type="number"
                      min="1"
                      value={bookingForm.participants}
                      onChange={(e) => setBookingForm({...bookingForm, participants: parseInt(e.target.value) || 1})}
                    />
                  </div>
                </>
              )}

              {bookingForm.type === 'guide' && (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Service Date</label>
                    <Input
                      type="date"
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Service Type</label>
                    <Input
                      value={bookingForm.service}
                      onChange={(e) => setBookingForm({...bookingForm, service: e.target.value})}
                      placeholder="e.g., City Tour, Trekking Guide"
                    />
                  </div>
                </>
              )}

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
                <p className="text-xs text-gray-500">
                  🔒 Enter your secure payment PIN to complete the transaction
                </p>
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
                <p className="text-xs text-gray-500">
                  🔒 Enter your secure payment PIN to complete the transaction
                </p>
              </div>

              {/* Wallet Balance Display */}
              <div className="p-3 bg-gray-50 rounded-lg border">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Available Wallet Balance:</span>
                  <span className="text-lg font-bold text-green-600">
                    ₹{walletBalance.total.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <DialogFooter className="flex gap-3">
              <Button variant="outline" onClick={() => {
                setIsAddBookingModalOpen(false);
                resetBookingForm();
              }}>
                Cancel
              </Button>
              <Button 
                onClick={addBooking}
                disabled={!bookingForm.name || !bookingForm.location || !bookingForm.price || !paymentPin}
                className="bg-green-600 hover:bg-green-700"
              >
                <Wallet className="w-4 h-4 mr-2" />
                {paymentPin ? 'Pay & Book Now' : 'Enter PIN to Pay'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Review Modal */}
        <Dialog open={isReviewModalOpen} onOpenChange={setIsReviewModalOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                {isEditingReview ? 'Edit Your Review' : 'Write a Review'}
              </DialogTitle>
              <DialogDescription>
                {selectedBooking && (
                  <>Share your experience at <strong>{selectedBooking.name}</strong></>
                )}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              {/* Star Rating */}
              <div className="space-y-2">
                <Label>Rating</Label>
                <StarRating 
                  rating={reviewRating} 
                  onRatingChange={setReviewRating}
                  size="w-8 h-8"
                />
                <p className="text-sm text-gray-600">
                  {reviewRating > 0 && `${reviewRating} out of 5 stars`}
                </p>
              </div>

              {/* Review Text */}
              <div className="space-y-2">
                <Label htmlFor="review-text">Your Review</Label>
                <Textarea
                  id="review-text"
                  placeholder="Share your experience, what you liked, what could be improved..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
                <p className="text-sm text-gray-500">
                  {reviewText.length}/500 characters
                </p>
              </div>
            </div>

            <DialogFooter className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={closeReviewModal}
              >
                <X className="h-4 w-4 mr-1" />
                Cancel
              </Button>
              <Button 
                onClick={submitReview}
                disabled={reviewRating === 0}
                className="bg-yellow-600 hover:bg-yellow-700"
              >
                <CheckCircle className="h-4 w-4 mr-1" />
                {isEditingReview ? 'Update Review' : 'Submit Review'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Bookings;