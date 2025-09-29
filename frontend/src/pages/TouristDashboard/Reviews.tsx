import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Star, 
  Calendar, 
  MapPin, 
  Edit, 
  Trash2,
  Hotel,
  Mountain,
  UserCheck
} from 'lucide-react';

// Review interface (matching the one from Bookings)
interface Review {
  bookingId: string;
  rating: number;
  text: string;
  dateCreated: string;
  bookingName: string;
  bookingType: string;
}

const Reviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);

  // Load reviews from localStorage on component mount
  useEffect(() => {
    const savedReviews = localStorage.getItem('jharkhand-setu-reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    }
  }, []);

  // Get type icon
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'accommodation':
        return <Hotel className="h-5 w-5 text-blue-600" />;
      case 'activity':
        return <Mountain className="h-5 w-5 text-green-600" />;
      case 'guide':
        return <UserCheck className="h-5 w-5 text-purple-600" />;
      default:
        return <Calendar className="h-5 w-5 text-gray-600" />;
    }
  };

  // Get type badge color
  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'accommodation':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'activity':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'guide':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  // Render star rating (display only)
  const StarDisplay = ({ rating }: { rating: number }) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-2 text-sm font-medium">({rating}/5)</span>
      </div>
    );
  };

  // Delete review function
  const deleteReview = (bookingId: string) => {
    const updatedReviews = reviews.filter(review => review.bookingId !== bookingId);
    setReviews(updatedReviews);
    localStorage.setItem('jharkhand-setu-reviews', JSON.stringify(updatedReviews));
  };

  // Navigate to bookings to edit review
  const editReview = (bookingId: string) => {
    // In a real app, you might navigate to bookings with a specific booking ID
    // For now, we'll just show an alert
    alert('To edit this review, go to My Bookings → Completed tab and click "Edit Review" on the respective booking.');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">My Reviews</h1>
          <p className="text-gray-600 mt-2">
            All your reviews for Jharkhand tourism experiences
          </p>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.length > 0 ? (
            reviews
              .sort((a, b) => new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime())
              .map((review) => (
                <Card key={review.bookingId} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        {getTypeIcon(review.bookingType)}
                        <div>
                          <CardTitle className="text-lg">{review.bookingName}</CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            <Calendar className="h-4 w-4" />
                            Reviewed on {new Date(review.dateCreated).toLocaleDateString('en-IN', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getTypeBadgeColor(review.bookingType)}>
                          {review.bookingType.charAt(0).toUpperCase() + review.bookingType.slice(1)}
                        </Badge>
                        <p className="text-sm text-gray-600 mt-1">
                          Booking ID: {review.bookingId}
                        </p>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4">
                      {/* Star Rating */}
                      <div>
                        <StarDisplay rating={review.rating} />
                      </div>

                      {/* Review Text */}
                      {review.text && (
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Review</h4>
                          <p className="text-gray-700 leading-relaxed">
                            "{review.text}"
                          </p>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-3 border-t">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => editReview(review.bookingId)}
                          className="flex items-center gap-2"
                        >
                          <Edit className="h-4 w-4" />
                          Edit Review
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deleteReview(review.bookingId)}
                          className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:border-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
          ) : (
            // Empty State
            <Card className="text-center py-12">
              <CardContent>
                <div className="flex flex-col items-center space-y-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                    <Star className="h-8 w-8 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                      No Reviews Yet
                    </h3>
                    <p className="text-gray-500 mb-4">
                      You haven't written any reviews yet. Complete a booking to leave your first review!
                    </p>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      Explore Destinations
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Statistics */}
        {reviews.length > 0 && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Review Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">
                    {reviews.length}
                  </div>
                  <div className="text-sm text-gray-600">Total Reviews</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {(reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)}
                  </div>
                  <div className="text-sm text-gray-600">Average Rating</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {reviews.filter(r => r.bookingType === 'accommodation').length}
                  </div>
                  <div className="text-sm text-gray-600">Hotels Reviewed</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {reviews.filter(r => r.bookingType === 'activity').length}
                  </div>
                  <div className="text-sm text-gray-600">Activities Reviewed</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Reviews;