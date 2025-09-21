import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  BookOpen,
  Languages,
  Award,
  Save,
  ArrowLeft,
  Camera,
  Star
} from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

// Props interface for ProfileEdit
interface ProfileEditProps {
  username?: string;
  email?: string;
}

const profileSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters').optional(),
  lastName: z.string().min(2, 'Last name must be at least 2 characters').optional(),
  phone: z.string().regex(/^[0-9]{10}$/, 'Phone number must be 10 digits').optional().or(z.literal('')),
  bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
  location: z.string().optional(),
  dateOfBirth: z.string().optional(),
  // Guide-specific fields
  experience: z.number().min(0).max(50).optional(),
  languages: z.string().optional(),
  specializations: z.string().optional(),
  // Tourist-specific fields
  interests: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

// Update component to accept props
const ProfileEdit: React.FC<ProfileEditProps> = ({ username, email }) => {
  const { currentUser, updateUser } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  // Use props as fallback if currentUser data is not available
  const displayUsername = currentUser?.username || username || 'N/A';
  const displayEmail = currentUser?.email || email || 'N/A';

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: currentUser?.profile?.firstName || '',
      lastName: currentUser?.profile?.lastName || '',
      phone: currentUser?.profile?.phone || '',
      bio: currentUser?.profile?.bio || '',
      location: currentUser?.profile?.location || '',
      dateOfBirth: currentUser?.profile?.dateOfBirth 
        ? new Date(currentUser.profile.dateOfBirth).toISOString().split('T')[0] 
        : '',
      experience: currentUser?.profile?.experience || 0,
      languages: currentUser?.profile?.languages?.join(', ') || '',
      specializations: currentUser?.profile?.specializations?.join(', ') || '',
      interests: currentUser?.profile?.interests?.join(', ') || '',
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    setIsLoading(true);
    try {
      // Process the form data
      const profileUpdate = {
        profile: {
          ...currentUser?.profile,
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          bio: data.bio,
          location: data.location,
          dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
          // Process arrays from comma-separated strings
          ...(currentUser?.role === 'guide' && {
            experience: data.experience,
            languages: data.languages ? data.languages.split(',').map(s => s.trim()) : [],
            specializations: data.specializations ? data.specializations.split(',').map(s => s.trim()) : [],
          }),
          ...(currentUser?.role === 'tourist' && {
            interests: data.interests ? data.interests.split(',').map(s => s.trim()) : [],
          }),
        },
      };

      // Update user context (in a real app, this would also update the backend)
      updateUser(profileUpdate);
      
      toast({
        title: 'Success!',
        description: 'Your profile has been updated successfully.',
      });

      // Navigate back to dashboard using the correct route format
      switch (currentUser?.role) {
        case 'tourist':
          navigate('/TouristDashboard/dashboard'); // Updated to match your routing
          break;
        case 'guide':
          navigate('/guide-dashboard');
          break;
        case 'admin':
          navigate('/admin-dashboard');
          break;
        default:
          navigate('/');
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update profile. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const goBack = () => {
    switch (currentUser?.role) {
      case 'tourist':
        navigate('/TouristDashboard/dashboard'); // Updated to match your routing
        break;
      case 'guide':
        navigate('/guide-dashboard');
        break;
      case 'admin':
        navigate('/admin-dashboard');
        break;
      default:
        navigate('/');
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Please log in to edit your profile.</p>
          <Button onClick={() => navigate('/login')} className="mt-4">
            Go to Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={goBack} 
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Edit Profile</h1>
              <p className="text-gray-600 mt-2">
                Update your personal information and preferences
              </p>
            </div>
            <Badge 
              variant="outline" 
              className={`capitalize ${
                currentUser.role === 'admin' 
                  ? 'bg-red-50 text-red-700 border-red-200' 
                  : currentUser.role === 'guide'
                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                  : 'bg-green-50 text-green-700 border-green-200'
              }`}
            >
              {currentUser.role === 'admin' && <Award className="w-3 h-3 mr-1" />}
              {currentUser.role}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Picture and Basic Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Profile Picture
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center">
                  <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center mb-4">
                    {currentUser.image ? (
                      <img 
                        src={currentUser.image} 
                        alt="Profile" 
                        className="w-32 h-32 rounded-full object-cover"
                      />
                    ) : (
                      <User className="w-16 h-16 text-gray-400" />
                    )}
                  </div>
                  <Button variant="outline" size="sm">
                    <Camera className="w-4 h-4 mr-2" />
                    Change Photo
                  </Button>
                  <p className="text-sm text-gray-500 mt-2 text-center">
                    JPG, PNG or GIF (max. 5MB)
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Account Info - Updated to use display variables */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">Username</Label>
                  <p className="text-sm text-gray-900">{displayUsername}</p>
                  {username && username !== currentUser?.username && (
                    <p className="text-xs text-gray-500">Prop: {username}</p>
                  )}
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Email</Label>
                  <p className="text-sm text-gray-900">{displayEmail}</p>
                  {email && email !== currentUser?.email && (
                    <p className="text-xs text-gray-500">Prop: {email}</p>
                  )}
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">Member Since</Label>
                  <p className="text-sm text-gray-900">December 2024</p>
                </div>
                {currentUser.role === 'guide' && (
                  <div>
                    <Label className="text-sm font-medium text-gray-700">Rating</Label>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                      <span className="text-sm text-gray-900">
                        {currentUser.profile?.rating?.toFixed(1) || '4.0'}
                      </span>
                      <span className="text-xs text-gray-500 ml-2">
                        ({currentUser.profile?.totalReviews || 0} reviews)
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Profile Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>
                  Update your personal details and preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Basic Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your first name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your last name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your phone number" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="dateOfBirth"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date of Birth</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your city, state" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="bio"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bio</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us about yourself..."
                              className="min-h-[100px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Role-specific fields */}
                    {currentUser.role === 'guide' && (
                      <>
                        <Separator />
                        <div className="space-y-4">
                          <h3 className="text-lg font-semibold flex items-center">
                            <BookOpen className="w-5 h-5 mr-2" />
                            Guide Information
                          </h3>
                          
                          <FormField
                            control={form.control}
                            name="experience"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Years of Experience</FormLabel>
                                <FormControl>
                                  <Input 
                                    type="number" 
                                    min="0" 
                                    max="50"
                                    placeholder="Enter years of experience"
                                    {...field}
                                    onChange={e => field.onChange(parseInt(e.target.value) || 0)}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="languages"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Languages (comma-separated)</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder="e.g., Hindi, English, Bengali"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="specializations"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Specializations (comma-separated)</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder="e.g., Cultural Tours, Adventure Tourism, Wildlife"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </>
                    )}

                    {currentUser.role === 'tourist' && (
                      <>
                        <Separator />
                        <div className="space-y-4">
                          <h3 className="text-lg font-semibold flex items-center">
                            <MapPin className="w-5 h-5 mr-2" />
                            Travel Preferences
                          </h3>
                          
                          <FormField
                            control={form.control}
                            name="interests"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Interests (comma-separated)</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder="e.g., Adventure, Culture, Nature, Photography"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </>
                    )}

                    <div className="flex justify-end pt-6">
                      <Button type="submit" disabled={isLoading}>
                        {isLoading ? (
                          <div className="flex items-center">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Saving...
                          </div>
                        ) : (
                          <div className="flex items-center">
                            <Save className="w-4 h-4 mr-2" />
                            Save Changes
                          </div>
                        )}
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileEdit;