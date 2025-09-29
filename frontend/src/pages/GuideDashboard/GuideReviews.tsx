import React, { useState } from 'react';
import { 
  Star, 
  MessageCircle, 
  TrendingUp, 
  Filter,
  Search,
  Calendar,
  MapPin,
  ThumbsUp,
  Award,
  BarChart3,
  Users,
  Quote,
  Heart,
  Reply
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

// All reviews from tour history with tour information
const allReviews = [
  {
    id: 'R001',
    tourId: 'TH001',
    tourName: 'Netarhat Hill Station',
    location: 'Netarhat, Jharkhand',
    date: '2024-01-15',
    tourist: {
      name: 'Rahul Sharma',
      email: 'rahul@email.com',
      avatar: '/placeholder.svg'
    },
    rating: 5,
    comment: 'Amazing experience! The guide was very knowledgeable about local history and culture. The sunset view from the hill was breathtaking and the guide made sure we reached the perfect spot at the right time. Highly recommend this tour and this guide!',
    reviewDate: '2024-01-17',
    helpful: 12,
    tags: ['Knowledgeable', 'Punctual', 'Friendly'],
    liked: false,
    responded: false
  },
  {
    id: 'R002',
    tourId: 'TH001',
    tourName: 'Netarhat Hill Station',
    location: 'Netarhat, Jharkhand',
    date: '2024-01-15',
    tourist: {
      name: 'Priya Gupta',
      email: 'priya@email.com',
      avatar: '/placeholder.svg'
    },
    rating: 4,
    comment: 'Great tour but could have been better organized. The sunset view was spectacular though. The guide was friendly and knew good photography spots. Would visit again with better planning.',
    reviewDate: '2024-01-18',
    helpful: 8,
    tags: ['Good Photography', 'Friendly'],
    liked: true,
    responded: true
  },
  {
    id: 'R003',
    tourId: 'TH002',
    tourName: 'Hundru Falls Adventure',
    location: 'Hundru Falls, Ranchi',
    date: '2024-02-10',
    tourist: {
      name: 'Vikash Yadav',
      email: 'vikash@email.com',
      avatar: '/placeholder.svg'
    },
    rating: 5,
    comment: 'Perfect adventure trip! Safety measures were excellent and the guide made it very enjoyable. The rappelling experience was thrilling and the guide ensured everyone felt comfortable and safe throughout.',
    reviewDate: '2024-02-11',
    helpful: 15,
    tags: ['Safety First', 'Adventure Expert', 'Professional'],
    liked: false,
    responded: false
  },
  {
    id: 'R004',
    tourId: 'TH002',
    tourName: 'Hundru Falls Adventure',
    location: 'Hundru Falls, Ranchi',
    date: '2024-02-10',
    tourist: {
      name: 'Anita Devi',
      email: 'anita@email.com',
      avatar: '/placeholder.svg'
    },
    rating: 5,
    comment: 'Best waterfall experience ever! The guide was professional and very caring. Made sure everyone in the group was comfortable and explained all the safety protocols clearly.',
    reviewDate: '2024-02-12',
    helpful: 10,
    tags: ['Professional', 'Caring', 'Safety Expert'],
    liked: true,
    responded: true
  },
  {
    id: 'R005',
    tourId: 'TH003',
    tourName: 'Parasnath Temple Trek',
    location: 'Parasnath Hill, Giridih',
    date: '2024-03-05',
    tourist: {
      name: 'Ravi Verma',
      email: 'ravi@email.com',
      avatar: '/placeholder.svg'
    },
    rating: 5,
    comment: 'Spiritual and adventurous journey combined perfectly. Guide shared wonderful stories about the temple history and Jain traditions. The trek was challenging but the guide motivated us throughout.',
    reviewDate: '2024-03-06',
    helpful: 18,
    tags: ['Cultural Expert', 'Motivating', 'Storyteller'],
    liked: false,
    responded: false
  },
  {
    id: 'R006',
    tourId: 'TH003',
    tourName: 'Parasnath Temple Trek',
    location: 'Parasnath Hill, Giridih',
    date: '2024-03-05',
    tourist: {
      name: 'Sunita Kumari',
      email: 'sunita@email.com',
      avatar: '/placeholder.svg'
    },
    rating: 4,
    comment: 'Good experience but the trek was more challenging than expected. Guide was supportive throughout and helped when I was struggling. Very patient and encouraging.',
    reviewDate: '2024-03-07',
    helpful: 7,
    tags: ['Supportive', 'Patient', 'Encouraging'],
    liked: true,
    responded: false
  },
  {
    id: 'R007',
    tourId: 'TH003',
    tourName: 'Parasnath Temple Trek',
    location: 'Parasnath Hill, Giridih',
    date: '2024-03-05',
    tourist: {
      name: 'Deepak Singh',
      email: 'deepak@email.com',
      avatar: '/placeholder.svg'
    },
    rating: 5,
    comment: 'Excellent guide! Made the religious significance very clear and ensured everyone was comfortable. Respected all religious customs and helped us understand the temple rituals.',
    reviewDate: '2024-03-08',
    helpful: 14,
    tags: ['Respectful', 'Educational', 'Cultural Guide'],
    liked: false,
    responded: true
  },
  {
    id: 'R008',
    tourId: 'TH004',
    tourName: 'Chandil Dam Boating',
    location: 'Chandil Dam, Seraikela',
    date: '2024-01-28',
    tourist: {
      name: 'Sanjay Gupta',
      email: 'sanjay@email.com',
      avatar: '/placeholder.svg'
    },
    rating: 5,
    comment: 'Peaceful and relaxing boat ride. Guide knew all the best spots for photography and bird watching. The sunset boat ride was magical and very well timed.',
    reviewDate: '2024-01-29',
    helpful: 9,
    tags: ['Photography Expert', 'Peaceful', 'Nature Guide'],
    liked: true,
    responded: false
  },
  {
    id: 'R009',
    tourId: 'TH004',
    tourName: 'Chandil Dam Boating',
    location: 'Chandil Dam, Seraikela',
    date: '2024-01-28',
    tourist: {
      name: 'Neha Agarwal',
      email: 'neha@email.com',
      avatar: '/placeholder.svg'
    },
    rating: 4,
    comment: 'Nice experience but could use better timing to avoid crowds. Guide was knowledgeable about the dam construction and local wildlife. Good value for money.',
    reviewDate: '2024-01-30',
    helpful: 5,
    tags: ['Knowledgeable', 'Good Value'],
    liked: false,
    responded: false
  },
  {
    id: 'R010',
    tourId: 'TH005',
    tourName: 'Tribal Village Cultural Tour',
    location: 'Khunti District',
    date: '2024-02-20',
    tourist: {
      name: 'Dr. Rajesh Mishra',
      email: 'rajesh.dr@email.com',
      avatar: '/placeholder.svg'
    },
    rating: 5,
    comment: 'Incredible cultural immersion! The guide facilitated wonderful interactions with tribal communities. Very respectful approach to indigenous culture and excellent translation skills.',
    reviewDate: '2024-02-21',
    helpful: 22,
    tags: ['Cultural Expert', 'Respectful', 'Translator'],
    liked: true,
    responded: true
  },
  {
    id: 'R011',
    tourId: 'TH005',
    tourName: 'Tribal Village Cultural Tour',
    location: 'Khunti District',
    date: '2024-02-20',
    tourist: {
      name: 'Pooja Pandey',
      email: 'pooja@email.com',
      avatar: '/placeholder.svg'
    },
    rating: 5,
    comment: 'Eye-opening experience about indigenous culture. Guide was very respectful and knowledgeable. Learned so much about tribal art, music, and traditions. Highly recommended!',
    reviewDate: '2024-02-22',
    helpful: 16,
    tags: ['Educational', 'Respectful', 'Cultural Guide'],
    liked: false,
    responded: false
  }
];

const GuideReviews = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [selectedReview, setSelectedReview] = useState<any>(null);

  const filteredReviews = allReviews
    .filter(review => {
      const matchesSearch = review.tourist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           review.tourName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           review.comment.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesRating = ratingFilter === 'all' || review.rating.toString() === ratingFilter;
      
      return matchesSearch && matchesRating;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return new Date(b.reviewDate).getTime() - new Date(a.reviewDate).getTime();
        case 'rating-high':
          return b.rating - a.rating;
        case 'rating-low':
          return a.rating - b.rating;
        case 'helpful':
          return b.helpful - a.helpful;
        default:
          return 0;
      }
    });

  const getStats = () => {
    const totalReviews = allReviews.length;
    const averageRating = allReviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews;
    const totalHelpful = allReviews.reduce((sum, review) => sum + review.helpful, 0);
    
    const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
      rating,
      count: allReviews.filter(r => r.rating === rating).length,
      percentage: (allReviews.filter(r => r.rating === rating).length / totalReviews) * 100
    }));

    const responseRate = (allReviews.filter(r => r.responded).length / totalReviews) * 100;
    
    return {
      totalReviews,
      averageRating: averageRating.toFixed(1),
      totalHelpful,
      ratingDistribution,
      responseRate: responseRate.toFixed(1)
    };
  };

  const stats = getStats();

  const renderStarRating = (rating: number, size: 'sm' | 'md' | 'lg' = 'md') => {
    const sizeClasses = {
      sm: 'h-3 w-3',
      md: 'h-4 w-4',
      lg: 'h-5 w-5'
    };

    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`${sizeClasses[size]} ${
          index < rating
            ? 'text-yellow-500 fill-current'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  const toggleLike = (reviewId: string) => {
    // Toggle like functionality - in real app this would update the backend
    console.log('Toggle like for review:', reviewId);
  };

  const handleReply = (reviewId: string) => {
    // Reply functionality - in real app this would open a reply modal
    console.log('Reply to review:', reviewId);
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customer Reviews</h1>
          <p className="text-gray-600 mt-1">Manage and respond to your customer feedback</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-lg px-3 py-1">
            <Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />
            {stats.averageRating}/5
          </Badge>
          <span className="text-gray-600">from {stats.totalReviews} reviews</span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-blue-600">{stats.totalReviews}</div>
                <div className="text-sm text-gray-600">Total Reviews</div>
              </div>
              <MessageCircle className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-yellow-600">{stats.averageRating}</div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
              <Star className="h-8 w-8 text-yellow-600 fill-current" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-600">{stats.totalHelpful}</div>
                <div className="text-sm text-gray-600">Helpful Votes</div>
              </div>
              <ThumbsUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-purple-600">{stats.responseRate}%</div>
                <div className="text-sm text-gray-600">Response Rate</div>
              </div>
              <Reply className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rating Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Rating Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {stats.ratingDistribution.map(({ rating, count, percentage }) => (
              <div key={rating} className="flex items-center gap-4">
                <div className="flex items-center gap-1 w-16">
                  <span className="text-sm font-medium">{rating}</span>
                  <Star className="h-3 w-3 text-yellow-500 fill-current" />
                </div>
                <Progress value={percentage} className="flex-1" />
                <div className="text-sm text-gray-600 w-12">{count}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search reviews, tourists, or tours..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={ratingFilter} onValueChange={setRatingFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by rating" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Ratings</SelectItem>
            <SelectItem value="5">5 Stars</SelectItem>
            <SelectItem value="4">4 Stars</SelectItem>
            <SelectItem value="3">3 Stars</SelectItem>
            <SelectItem value="2">2 Stars</SelectItem>
            <SelectItem value="1">1 Star</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recent">Most Recent</SelectItem>
            <SelectItem value="rating-high">Highest Rating</SelectItem>
            <SelectItem value="rating-low">Lowest Rating</SelectItem>
            <SelectItem value="helpful">Most Helpful</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <MessageCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews found</h3>
              <p className="text-gray-500">
                {searchTerm || ratingFilter !== 'all' 
                  ? 'Try adjusting your search or filter criteria'
                  : "You haven't received any reviews yet."}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredReviews.map((review) => (
            <Card key={review.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Tourist Info */}
                  <div className="flex items-start gap-4 lg:w-80">
                    <img
                      src={review.tourist.avatar}
                      alt={review.tourist.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{review.tourist.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex">
                          {renderStarRating(review.rating, 'sm')}
                        </div>
                        <span className="text-sm font-medium text-gray-700">{review.rating}/5</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {new Date(review.reviewDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  {/* Review Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h5 className="font-medium text-gray-900">{review.tourName}</h5>
                        <div className="flex items-center text-sm text-gray-600 mt-1">
                          <MapPin className="h-3 w-3 mr-1" />
                          {review.location}
                          <Calendar className="h-3 w-3 ml-3 mr-1" />
                          {new Date(review.date).toLocaleDateString()}
                        </div>
                      </div>
                      
                      {review.responded && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          Responded
                        </Badge>
                      )}
                    </div>

                    <div className="relative mb-4">
                      <Quote className="absolute -top-2 -left-2 h-6 w-6 text-gray-300" />
                      <p className="text-gray-700 pl-4">{review.comment}</p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {review.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => toggleLike(review.id)}
                          className={`flex items-center gap-1 text-sm ${
                            review.liked ? 'text-red-600' : 'text-gray-500 hover:text-red-600'
                          } transition-colors`}
                        >
                          <Heart className={`h-4 w-4 ${review.liked ? 'fill-current' : ''}`} />
                          <TrendingUp className="h-3 w-3" />
                          {review.helpful}
                        </button>
                        
                        <span className="text-xs text-gray-500">
                          Tour ID: {review.tourId}
                        </span>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReply(review.id)}
                        >
                          <Reply className="h-3 w-3 mr-1" />
                          {review.responded ? 'View Reply' : 'Reply'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default GuideReviews;