import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  IndianRupee, 
  Star, 
  Users, 
  Thermometer,
  Cloud,
  Navigation,
  Phone,
  Mail,
  Download,
  Share2,
  Heart,
  ChevronDown,
  ChevronUp,
  Camera,
  Utensils,
  Home
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CompleteItinerary, DayItinerary, Activity } from '@/types/ai-planner';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';

interface ItineraryDisplayProps {
  itinerary: CompleteItinerary;
  onExportPDF?: () => void;
  onShare?: () => void;
  onSaveToWishlist?: () => void;
  onModifyRequest?: (request: string) => void;
}

export const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({
  itinerary,
  onExportPDF,
  onShare,
  onSaveToWishlist,
  onModifyRequest
}) => {
  const [expandedDays, setExpandedDays] = useState<Set<number>>(new Set([1]));
  const [activeTab, setActiveTab] = useState('overview');

  const toggleDayExpansion = (dayNumber: number) => {
    const newExpanded = new Set(expandedDays);
    if (newExpanded.has(dayNumber)) {
      newExpanded.delete(dayNumber);
    } else {
      newExpanded.add(dayNumber);
    }
    setExpandedDays(newExpanded);
  };

  const ActivityCard: React.FC<{ activity: Activity; dayNumber: number }> = ({ 
    activity, 
    dayNumber 
  }) => {
    const categoryIcons = {
      sightseeing: <Camera className="w-4 h-4" />,
      adventure: <Navigation className="w-4 h-4" />,
      cultural: <Star className="w-4 h-4" />,
      religious: <Star className="w-4 h-4" />,
      food: <Utensils className="w-4 h-4" />,
      shopping: <Heart className="w-4 h-4" />,
      rest: <Home className="w-4 h-4" />
    };

    const difficultyColors = {
      easy: 'bg-green-100 text-green-800',
      moderate: 'bg-yellow-100 text-yellow-800',
      challenging: 'bg-red-100 text-red-800'
    };

    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span>{activity.time}</span>
              <span>({activity.duration} min)</span>
            </div>
            <div className="flex items-center gap-1">
              {categoryIcons[activity.category]}
              <Badge variant="outline" className="text-xs">
                {activity.category}
              </Badge>
            </div>
          </div>
          <Badge className={`text-xs ${difficultyColors[activity.difficulty]}`}>
            {activity.difficulty}
          </Badge>
        </div>

        <h4 className="font-semibold text-gray-900 mb-2">{activity.title}</h4>
        <p className="text-sm text-gray-600 mb-3">{activity.description}</p>

        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>{activity.location.name}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <IndianRupee className="w-4 h-4" />
            <span>₹{activity.cost.amount}</span>
          </div>
          {activity.location.rating && (
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{activity.location.rating}</span>
            </div>
          )}
        </div>

        {activity.tips && activity.tips.length > 0 && (
          <div className="bg-blue-50 rounded-lg p-3 mb-3">
            <h5 className="text-sm font-medium text-blue-900 mb-1">Tips:</h5>
            <ul className="text-sm text-blue-800 space-y-1">
              {activity.tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-1">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activity.bookingInfo?.isBookingRequired && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <div className="flex items-center gap-2 text-sm text-yellow-800">
              <Phone className="w-4 h-4" />
              <span>Advance booking required</span>
            </div>
            {activity.bookingInfo.advanceBookingDays && (
              <p className="text-xs text-yellow-700 mt-1">
                Book {activity.bookingInfo.advanceBookingDays} days in advance
              </p>
            )}
          </div>
        )}
      </motion.div>
    );
  };

  const DayCard: React.FC<{ day: DayItinerary }> = ({ day }) => {
    const isExpanded = expandedDays.has(day.day);

    return (
      <Card className="mb-4">
        <CardHeader 
          className="cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={() => toggleDayExpansion(day.day)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="font-bold text-blue-600">Day {day.day}</span>
              </div>
              <div>
                <CardTitle className="text-lg">{day.title}</CardTitle>
                <p className="text-sm text-gray-600">
                  {format(new Date(day.date), 'EEEE, MMMM d, yyyy')}
                </p>
                <p className="text-sm text-gray-500 mt-1">{day.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <IndianRupee className="w-4 h-4" />
                  <span>₹{day.totalCost.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                  <Thermometer className="w-3 h-3" />
                  <span>{day.weather.temperature.min}°-{day.weather.temperature.max}°C</span>
                </div>
              </div>
              {isExpanded ? (
                <ChevronUp className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </div>
          </div>
        </CardHeader>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <CardContent className="pt-0">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Activities */}
                  <div className="lg:col-span-2 space-y-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Activities</h4>
                    {day.activities.map((activity, index) => (
                      <ActivityCard 
                        key={activity.id || index} 
                        activity={activity} 
                        dayNumber={day.day}
                      />
                    ))}
                  </div>

                  {/* Day Summary */}
                  <div className="space-y-4">
                    {/* Weather */}
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm flex items-center gap-2">
                          <Cloud className="w-4 h-4" />
                          Weather
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Temperature</span>
                            <span className="text-sm font-medium">
                              {day.weather.temperature.min}° - {day.weather.temperature.max}°C
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Condition</span>
                            <span className="text-sm font-medium">{day.weather.condition}</span>
                          </div>
                          {day.weather.advice && (
                            <div className="bg-blue-50 rounded-lg p-2 mt-2">
                              <p className="text-xs text-blue-800">{day.weather.advice}</p>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Accommodation */}
                    {day.accommodation && (
                      <Card>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm flex items-center gap-2">
                            <Home className="w-4 h-4" />
                            Stay
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <h5 className="font-medium text-sm mb-2">{day.accommodation.name}</h5>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-xs text-gray-600">
                              <Badge variant="outline" className="text-xs">
                                {day.accommodation.type}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-600">
                              <IndianRupee className="w-3 h-3" />
                              <span>
                                ₹{day.accommodation.priceRange.min} - ₹{day.accommodation.priceRange.max}
                              </span>
                            </div>
                            {day.accommodation.rating && (
                              <div className="flex items-center gap-1 text-xs text-gray-600">
                                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                <span>{day.accommodation.rating}</span>
                              </div>
                            )}
                          </div>
                          {day.accommodation.amenities && (
                            <div className="mt-2">
                              <div className="flex flex-wrap gap-1">
                                {day.accommodation.amenities.slice(0, 3).map((amenity, index) => (
                                  <Badge key={index} variant="secondary" className="text-xs">
                                    {amenity}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )}

                    {/* Travel Distance */}
                    {day.travelDistance > 0 && (
                      <Card>
                        <CardContent className="pt-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Navigation className="w-4 h-4 text-gray-600" />
                            <span className="text-gray-600">Travel Distance:</span>
                            <span className="font-medium">{day.travelDistance} km</span>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    );
  };

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Trip Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Trip Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{itinerary.days.length}</div>
              <div className="text-sm text-gray-600">Days</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                ₹{itinerary.totalCost.amount.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Total Budget</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {itinerary.preferences.groupSize}
              </div>
              <div className="text-sm text-gray-600">Travelers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {itinerary.days.reduce((acc, day) => acc + day.activities.length, 0)}
              </div>
              <div className="text-sm text-gray-600">Activities</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cost Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IndianRupee className="w-5 h-5" />
            Cost Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {itinerary.totalCost.breakdown.map((item, index) => {
              const percentage = (item.amount / itinerary.totalCost.amount) * 100;
              return (
                <div key={index}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{item.item}</span>
                    <span className="text-sm">₹{item.amount.toLocaleString()}</span>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Highlights */}
      {itinerary.highlights && itinerary.highlights.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5" />
              Trip Highlights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {itinerary.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">{highlight}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const ItineraryTab = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Daily Itinerary</h3>
        <div className="flex gap-2">
          <Button 
            size="sm" 
            variant="outline"
            onClick={() => setExpandedDays(new Set(itinerary.days.map(d => d.day)))}
          >
            Expand All
          </Button>
          <Button 
            size="sm" 
            variant="outline"
            onClick={() => setExpandedDays(new Set())}
          >
            Collapse All
          </Button>
        </div>
      </div>
      {itinerary.days.map((day) => (
        <DayCard key={day.day} day={day} />
      ))}
    </div>
  );

  const TipsTab = () => (
    <div className="space-y-6">
      {/* General Tips */}
      {itinerary.tips && itinerary.tips.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Travel Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {itinerary.tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-medium text-blue-600">{index + 1}</span>
                  </div>
                  <p className="text-sm text-gray-700">{tip}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Emergency Contacts */}
      {itinerary.emergencyContacts && itinerary.emergencyContacts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Emergency Contacts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {itinerary.emergencyContacts.map((contact, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div>
                    <div className="font-medium text-sm">{contact.name}</div>
                    <Badge variant="outline" className="text-xs mt-1">
                      {contact.type}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm font-medium">
                      <Phone className="w-4 h-4" />
                      {contact.phone}
                    </div>
                    {contact.available24x7 && (
                      <div className="text-xs text-green-600">24/7 Available</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Local Guides */}
      {itinerary.localGuides && itinerary.localGuides.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recommended Local Guides</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {itinerary.localGuides.map((guide, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold">{guide.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{guide.rating}</span>
                        </div>
                        <span className="text-sm text-gray-500">•</span>
                        <span className="text-sm text-gray-600">{guide.experience} years exp</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        ₹{guide.priceRange.min}-{guide.priceRange.max}/{guide.priceRange.per}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    {guide.specialties.slice(0, 3).map((specialty, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    {guide.contact.phone && (
                      <div className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        <span>{guide.contact.phone}</span>
                      </div>
                    )}
                    {guide.contact.email && (
                      <div className="flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        <span>{guide.contact.email}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{itinerary.title}</h2>
          <p className="text-gray-600 mb-4">{itinerary.description}</p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>Created {format(new Date(itinerary.createdAt), 'MMM d, yyyy')}</span>
            <span>•</span>
            <span>{itinerary.days.length} days</span>
            <span>•</span>
            <span>₹{itinerary.totalCost.amount.toLocaleString()}</span>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={onSaveToWishlist}>
            <Heart className="w-4 h-4 mr-1" />
            Save
          </Button>
          <Button size="sm" variant="outline" onClick={onShare}>
            <Share2 className="w-4 h-4 mr-1" />
            Share
          </Button>
          <Button size="sm" variant="outline" onClick={onExportPDF}>
            <Download className="w-4 h-4 mr-1" />
            Export
          </Button>
        </div>
      </div>

      <Separator />

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
          <TabsTrigger value="tips">Tips & Contacts</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="mt-6">
          <OverviewTab />
        </TabsContent>
        
        <TabsContent value="itinerary" className="mt-6">
          <ItineraryTab />
        </TabsContent>
        
        <TabsContent value="tips" className="mt-6">
          <TipsTab />
        </TabsContent>
      </Tabs>

      {/* Modification Suggestions */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="pt-4">
          <h4 className="font-medium text-blue-900 mb-3">Want to modify your itinerary?</h4>
          <div className="flex flex-wrap gap-2">
            {[
              "Add more adventure activities",
              "Include more cultural experiences",
              "Reduce the budget",
              "Extend the trip by 1 day",
              "Add more food experiences"
            ].map((suggestion, index) => (
              <Badge
                key={index}
                variant="outline"
                className="cursor-pointer hover:bg-blue-100 transition-colors"
                onClick={() => onModifyRequest?.(suggestion)}
              >
                {suggestion}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};