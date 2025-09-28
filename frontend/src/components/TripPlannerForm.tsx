import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Calendar, MapPin, Users, IndianRupee, Clock, Heart, Mountain, Camera } from 'lucide-react';
import { TripPreferences, JHARKHAND_DESTINATIONS } from '@/types/ai-planner';
import { motion } from 'framer-motion';

interface TripPlannerFormProps {
  onSubmit: (preferences: TripPreferences) => void;
  isLoading?: boolean;
}

const TripPlannerForm: React.FC<TripPlannerFormProps> = ({ onSubmit, isLoading = false }) => {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<TripPreferences & { budgetRange: [number, number] }>({
    defaultValues: {
      destination: '',
      startDate: '',
      endDate: '',
      duration: 3,
      budget: { min: 10000, max: 50000, currency: 'INR' },
      budgetRange: [10000, 50000],   // ✅ Added here
      groupSize: 2,
      groupType: 'couple',
      travelStyle: 'cultural',
      accommodationType: 'mid-range',
      transportMode: 'car',
      interests: [],
      accessibility: false,
      dietaryRestrictions: [],
    }
  });

  const watchedValues = watch();

  const calculateDuration = (start: string, end: string): number => {
    if (!start || !end) return 1;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  React.useEffect(() => {
    if (watchedValues.startDate && watchedValues.endDate) {
      const duration = calculateDuration(watchedValues.startDate, watchedValues.endDate);
      setValue('duration', duration);
    }
  }, [watchedValues.startDate, watchedValues.endDate, setValue]);

  const travelStyles = [
    { value: 'adventure', label: 'Adventure', icon: Mountain, color: 'text-green-600' },
    { value: 'cultural', label: 'Cultural', icon: Heart, color: 'text-purple-600' },
    { value: 'relaxation', label: 'Relaxation', icon: Heart, color: 'text-blue-600' },
    { value: 'wildlife', label: 'Wildlife', icon: Camera, color: 'text-orange-600' },
    { value: 'spiritual', label: 'Spiritual', icon: Heart, color: 'text-yellow-600' },
  ];

  const groupTypes = [
    { value: 'solo', label: 'Solo Travel' },
    { value: 'couple', label: 'Couple' },
    { value: 'family', label: 'Family' },
    { value: 'friends', label: 'Friends' },
    { value: 'group', label: 'Large Group' },
  ];

  const accommodationTypes = [
    { value: 'budget', label: 'Budget (₹1,000-2,500/night)' },
    { value: 'mid-range', label: 'Mid-range (₹2,500-6,000/night)' },
    { value: 'luxury', label: 'Luxury (₹6,000+/night)' },
    { value: 'mixed', label: 'Mixed Options' },
  ];

  const transportModes = [
    { value: 'car', label: 'Private Car/Taxi' },
    { value: 'train', label: 'Train' },
    { value: 'bus', label: 'Bus' },
    { value: 'flight', label: 'Flight' },
    { value: 'mixed', label: 'Multiple Modes' },
  ];

  const interests = [
    'Nature & Wildlife', 'Tribal Culture', 'Photography', 'Adventure Sports',
    'Spiritual Sites', 'Local Cuisine', 'Handicrafts', 'Waterfalls',
    'Hill Stations', 'Historical Sites', 'Festivals', 'Village Life'
  ];

  const handleFormSubmit = (data: any) => {
    const formattedData: TripPreferences = {
      ...data,
      budget: {
        min: data.budgetRange[0],
        max: data.budgetRange[1],
        currency: 'INR'
      }
    };
    delete (formattedData as any).budgetRange; // ✅ remove temp field before submit
    onSubmit(formattedData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg p-6 space-y-6"
    >
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Plan Your Jharkhand Adventure</h2>
        <p className="text-gray-600">Tell me about your dream trip and I'll create a personalized itinerary!</p>
      </div>

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        {/* Destination Selection */}
        <div className="space-y-2">
          <Label htmlFor="destination" className="text-sm font-medium text-gray-700">
            <MapPin className="inline w-4 h-4 mr-1" />
            Primary Destination
          </Label>
          <Select onValueChange={(value) => setValue('destination', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Choose your main destination in Jharkhand" />
            </SelectTrigger>
            <SelectContent>
              {JHARKHAND_DESTINATIONS.map((dest) => (
                <SelectItem key={dest.name} value={dest.name}>
                  {dest.name} - {dest.description.substring(0, 50)}...
                </SelectItem>
              ))}
              <SelectItem value="multiple">Multiple Destinations</SelectItem>
              <SelectItem value="surprise">Surprise Me!</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Date Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="startDate" className="text-sm font-medium text-gray-700">
              <Calendar className="inline w-4 h-4 mr-1" />
              Start Date
            </Label>
            <Input
              type="date"
              {...register('startDate', { required: 'Start date is required' })}
              className="w-full"
              min={new Date().toISOString().split('T')[0]}
            />
            {errors.startDate && (
              <p className="text-red-500 text-xs">{errors.startDate.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="endDate" className="text-sm font-medium text-gray-700">
              <Calendar className="inline w-4 h-4 mr-1" />
              End Date
            </Label>
            <Input
              type="date"
              {...register('endDate', { required: 'End date is required' })}
              className="w-full"
              min={watchedValues.startDate || new Date().toISOString().split('T')[0]}
            />
            {errors.endDate && (
              <p className="text-red-500 text-xs">{errors.endDate.message}</p>
            )}
          </div>
        </div>

        {/* Duration Display */}
        {watchedValues.startDate && watchedValues.endDate && (
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-blue-800 font-medium">
              <Clock className="inline w-4 h-4 mr-1" />
              Trip Duration: {calculateDuration(watchedValues.startDate, watchedValues.endDate)} days
            </p>
          </div>
        )}

        {/* Budget Range */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-gray-700">
            <IndianRupee className="inline w-4 h-4 mr-1" />
            Budget Range (₹)
          </Label>
          <div className="px-3">
            <Slider
              defaultValue={[10000, 50000]}
              max={200000}
              min={5000}
              step={5000}
              onValueChange={(value) => setValue('budgetRange', value as [number, number])}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span>₹5,000</span>
              <span>₹2,00,000</span>
            </div>
          </div>
          <div className="bg-green-50 p-2 rounded text-center">
            <span className="text-green-800 font-medium">
              Selected: ₹{watchedValues.budgetRange?.[0]?.toLocaleString() || '10,000'} - ₹{watchedValues.budgetRange?.[1]?.toLocaleString() || '50,000'}
            </span>
          </div>
        </div>

        {/* Group Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">
              <Users className="inline w-4 h-4 mr-1" />
              Group Size
            </Label>
            <Input
              type="number"
              min="1"
              max="20"
              {...register('groupSize', { required: true, min: 1, max: 20 })}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">Group Type</Label>
            <Select onValueChange={(value) => setValue('groupType', value as any)}>
              <SelectTrigger>
                <SelectValue placeholder="Select group type" />
              </SelectTrigger>
              <SelectContent>
                {groupTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Travel Style */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-gray-700">Travel Style</Label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {travelStyles.map((style) => {
              const Icon = style.icon;
              return (
                <motion.button
                  key={style.value}
                  type="button"
                  onClick={() => setValue('travelStyle', style.value as any)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    watchedValues.travelStyle === style.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className={`w-6 h-6 mx-auto mb-1 ${style.color}`} />
                  <p className="text-xs font-medium">{style.label}</p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Accommodation & Transport */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">Accommodation</Label>
            <Select onValueChange={(value) => setValue('accommodationType', value as any)}>
              <SelectTrigger>
                <SelectValue placeholder="Select accommodation type" />
              </SelectTrigger>
              <SelectContent>
                {accommodationTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">Transport</Label>
            <Select onValueChange={(value) => setValue('transportMode', value as any)}>
              <SelectTrigger>
                <SelectValue placeholder="Select transport mode" />
              </SelectTrigger>
              <SelectContent>
                {transportModes.map((mode) => (
                  <SelectItem key={mode.value} value={mode.value}>
                    {mode.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Interests */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-gray-700">Interests (Select multiple)</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {interests.map((interest) => (
              <label key={interest} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  value={interest}
                  {...register('interests')}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{interest}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          {isLoading ? (
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Creating Your Perfect Trip...</span>
            </div>
          ) : (
            'Create My Jharkhand Adventure!'
          )}
        </Button>
      </form>
    </motion.div>
  );
};

export default TripPlannerForm;
