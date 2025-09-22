import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Calendar, MapPin, Users, IndianRupee, Compass, Home, Car, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TripPreferences, JHARKHAND_DESTINATIONS } from '@/types/ai-planner';
import { format, addDays, differenceInDays } from 'date-fns';

interface AITripPlannerFormProps {
  onSubmit: (preferences: TripPreferences) => void;
  isLoading?: boolean;
  initialData?: Partial<TripPreferences>;
}

export const AITripPlannerForm: React.FC<AITripPlannerFormProps> = ({
  onSubmit,
  isLoading = false,
  initialData
}) => {
  const { control, handleSubmit, watch, setValue, formState: { errors } } = useForm<TripPreferences>({
    defaultValues: {
      destination: initialData?.destination || '',
      startDate: initialData?.startDate || format(new Date(), 'yyyy-MM-dd'),
      endDate: initialData?.endDate || format(addDays(new Date(), 3), 'yyyy-MM-dd'),
      duration: initialData?.duration || 3,
      budget: {
        min: initialData?.budget?.min || 15000,
        max: initialData?.budget?.max || 50000,
        currency: 'INR'
      },
      groupSize: initialData?.groupSize || 2,
      groupType: initialData?.groupType || 'couple',
      travelStyle: initialData?.travelStyle || 'mixed',
      accommodationType: initialData?.accommodationType || 'mid-range',
      transportMode: initialData?.transportMode || 'car',
      interests: initialData?.interests || [],
      accessibility: initialData?.accessibility || false,
      dietaryRestrictions: initialData?.dietaryRestrictions || []
    }
  });

  const [budgetRange, setBudgetRange] = useState([
    initialData?.budget?.min || 15000,
    initialData?.budget?.max || 50000
  ]);
  
  const [selectedInterests, setSelectedInterests] = useState<string[]>(
    initialData?.interests || []
  );
  
  const [destinationSuggestions, setDestinationSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const watchStartDate = watch('startDate');
  const watchEndDate = watch('endDate');

  // Update duration when dates change
  React.useEffect(() => {
    if (watchStartDate && watchEndDate) {
      const duration = differenceInDays(new Date(watchEndDate), new Date(watchStartDate)) + 1;
      setValue('duration', Math.max(1, duration));
    }
  }, [watchStartDate, watchEndDate, setValue]);

  // Handle destination input and suggestions
  const handleDestinationChange = (value: string) => {
    setValue('destination', value);
    
    if (value.length > 1) {
      const suggestions = JHARKHAND_DESTINATIONS
        .filter(dest => 
          dest.name.toLowerCase().includes(value.toLowerCase()) ||
          dest.district.toLowerCase().includes(value.toLowerCase())
        )
        .map(dest => dest.name)
        .slice(0, 5);
      
      setDestinationSuggestions(suggestions);
      setShowSuggestions(suggestions.length > 0);
    } else {
      setShowSuggestions(false);
    }
  };

  // Handle interest selection
  const handleInterestToggle = (interest: string) => {
    const updatedInterests = selectedInterests.includes(interest)
      ? selectedInterests.filter(i => i !== interest)
      : [...selectedInterests, interest];
    
    setSelectedInterests(updatedInterests);
    setValue('interests', updatedInterests);
  };

  // Handle budget range change
  const handleBudgetChange = (values: number[]) => {
    setBudgetRange(values);
    setValue('budget', {
      min: values[0],
      max: values[1],
      currency: 'INR'
    });
  };

  const onFormSubmit = (data: TripPreferences) => {
    const formattedData: TripPreferences = {
      ...data,
      budget: {
        min: budgetRange[0],
        max: budgetRange[1],
        currency: 'INR'
      },
      interests: selectedInterests
    };
    
    onSubmit(formattedData);
  };

  const travelStyles = [
    { value: 'adventure', label: 'Adventure', icon: '🏔️', description: 'Trekking, wildlife, outdoor activities' },
    { value: 'cultural', label: 'Cultural', icon: '🎭', description: 'Heritage, traditions, local experiences' },
    { value: 'relaxation', label: 'Relaxation', icon: '🧘', description: 'Peaceful, leisure, wellness' },
    { value: 'wildlife', label: 'Wildlife', icon: '🐅', description: 'Safari, nature, bird watching' },
    { value: 'spiritual', label: 'Spiritual', icon: '🛕', description: 'Temples, meditation, pilgrimage' },
    { value: 'mixed', label: 'Mixed', icon: '🌈', description: 'Variety of experiences' }
  ];

  const accommodationTypes = [
    { value: 'budget', label: 'Budget', icon: '🏠', range: '₹800-2000/night' },
    { value: 'mid-range', label: 'Mid-range', icon: '🏨', range: '₹2000-5000/night' },
    { value: 'luxury', label: 'Luxury', icon: '⭐', range: '₹5000+/night' },
    { value: 'mixed', label: 'Mixed', icon: '🏘️', range: 'Variety of options' }
  ];

  const transportModes = [
    { value: 'car', label: 'Car/Taxi', icon: '🚗' },
    { value: 'train', label: 'Train', icon: '🚂' },
    { value: 'bus', label: 'Bus', icon: '🚌' },
    { value: 'flight', label: 'Flight', icon: '✈️' },
    { value: 'mixed', label: 'Mixed', icon: '🚊' }
  ];

  const interestOptions = [
    'Waterfalls', 'Wildlife Safari', 'Tribal Culture', 'Ancient Temples', 'Photography', 
    'Trekking', 'Local Food', 'Handicrafts', 'Festivals', 'Hill Stations',
    'Historical Sites', 'Art & Museums', 'Adventure Sports', 'Meditation', 'Shopping'
  ];

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
      {/* Destination and Dates */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Where & When
          </CardTitle>
          <CardDescription>Tell us about your travel destination and dates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Label htmlFor="destination">Destination in Jharkhand</Label>
            <Controller
              name="destination"
              control={control}
              rules={{ required: 'Destination is required' }}
              render={({ field }) => (
                <div>
                  <Input
                    {...field}
                    onChange={(e) => {
                      field.onChange(e);
                      handleDestinationChange(e.target.value);
                    }}
                    placeholder="e.g., Ranchi, Deoghar, Netarhat..."
                    className="mt-1"
                  />
                  {showSuggestions && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg">
                      {destinationSuggestions.map((suggestion, index) => (
                        <div
                          key={index}
                          className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm"
                          onClick={() => {
                            setValue('destination', suggestion);
                            setShowSuggestions(false);
                          }}
                        >
                          {suggestion}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            />
            {errors.destination && (
              <p className="text-sm text-red-600 mt-1">{errors.destination.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="startDate">Start Date</Label>
              <Controller
                name="startDate"
                control={control}
                rules={{ required: 'Start date is required' }}
                render={({ field }) => (
                  <Input
                    {...field}
                    type="date"
                    min={format(new Date(), 'yyyy-MM-dd')}
                    className="mt-1"
                  />
                )}
              />
            </div>
            <div>
              <Label htmlFor="endDate">End Date</Label>
              <Controller
                name="endDate"
                control={control}
                rules={{ required: 'End date is required' }}
                render={({ field }) => (
                  <Input
                    {...field}
                    type="date"
                    min={watchStartDate}
                    className="mt-1"
                  />
                )}
              />
            </div>
          </div>
          
          <div className="text-sm text-gray-600">
            Duration: {watch('duration')} days
          </div>
        </CardContent>
      </Card>

      {/* Group & Budget */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Group & Budget
          </CardTitle>
          <CardDescription>Tell us about your group and budget preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="groupSize">Number of Travelers</Label>
              <Controller
                name="groupSize"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    type="number"
                    min="1"
                    max="20"
                    className="mt-1"
                    onChange={(e) => field.onChange(parseInt(e.target.value))}
                  />
                )}
              />
            </div>
            <div>
              <Label htmlFor="groupType">Group Type</Label>
              <Controller
                name="groupType"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select group type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="solo">Solo Traveler</SelectItem>
                      <SelectItem value="couple">Couple</SelectItem>
                      <SelectItem value="family">Family</SelectItem>
                      <SelectItem value="friends">Friends</SelectItem>
                      <SelectItem value="group">Large Group</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
          </div>

          <div>
            <Label className="text-base font-medium">
              Budget Range: ₹{budgetRange[0].toLocaleString()} - ₹{budgetRange[1].toLocaleString()}
            </Label>
            <div className="mt-3 px-3">
              <Slider
                value={budgetRange}
                onValueChange={handleBudgetChange}
                max={200000}
                min={5000}
                step={5000}
                className="w-full"
              />
            </div>
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span>₹5,000</span>
              <span>₹2,00,000</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Travel Style */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Compass className="h-5 w-5" />
            Travel Style
          </CardTitle>
          <CardDescription>What kind of experience are you looking for?</CardDescription>
        </CardHeader>
        <CardContent>
          <Controller
            name="travelStyle"
            control={control}
            render={({ field }) => (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {travelStyles.map((style) => (
                  <div
                    key={style.value}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      field.value === style.value
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => field.onChange(style.value)}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">{style.icon}</div>
                      <div className="font-medium text-sm">{style.label}</div>
                      <div className="text-xs text-gray-500 mt-1">{style.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          />
        </CardContent>
      </Card>

      {/* Accommodation & Transport */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Home className="h-5 w-5" />
            Preferences
          </CardTitle>
          <CardDescription>Choose your accommodation and transport preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="text-base font-medium mb-3 block">Accommodation Type</Label>
            <Controller
              name="accommodationType"
              control={control}
              render={({ field }) => (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {accommodationTypes.map((type) => (
                    <div
                      key={type.value}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        field.value === type.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => field.onChange(type.value)}
                    >
                      <div className="text-center">
                        <div className="text-xl mb-1">{type.icon}</div>
                        <div className="font-medium text-xs">{type.label}</div>
                        <div className="text-xs text-gray-500">{type.range}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            />
          </div>

          <div>
            <Label className="text-base font-medium mb-3 block">Transport Mode</Label>
            <Controller
              name="transportMode"
              control={control}
              render={({ field }) => (
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                  {transportModes.map((mode) => (
                    <div
                      key={mode.value}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        field.value === mode.value
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => field.onChange(mode.value)}
                    >
                      <div className="text-center">
                        <div className="text-xl mb-1">{mode.icon}</div>
                        <div className="font-medium text-xs">{mode.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            />
          </div>
        </CardContent>
      </Card>

      {/* Interests */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            Interests
          </CardTitle>
          <CardDescription>Select what interests you most (optional)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {interestOptions.map((interest) => (
              <Badge
                key={interest}
                variant={selectedInterests.includes(interest) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => handleInterestToggle(interest)}
              >
                {interest}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Additional Options */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Requirements</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Controller
              name="accessibility"
              control={control}
              render={({ field }) => (
                <Checkbox
                  id="accessibility"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
            <Label htmlFor="accessibility">I need accessibility-friendly options</Label>
          </div>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <Button 
        type="submit" 
        className="w-full py-3 text-lg" 
        disabled={isLoading}
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
            Creating Your Perfect Trip...
          </div>
        ) : (
          'Generate AI Trip Plan'
        )}
      </Button>
    </form>
  );
};