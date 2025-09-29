  import React, { useState, useEffect } from 'react';
  import { Routes, Route, Navigate } from 'react-router-dom';
  import { Button } from '@/components/ui/button';
  import { Menu } from 'lucide-react';
  import DashboardHeader from '@/components/DashboardHeader';
  import Sidebar from './Sidebar';
  import Dashboard from '../TouristDashboard/Dashboard';
  import ShareExperience from '../TouristDashboard/ShareExperience';
  import PlanTrip from '../TouristDashboard/PlanTrip';
  import FindGuide from '../TouristDashboard/FindGuide';
  import ExploreNature from '../TouristDashboard/ExploreNature';
  import MyPlaces from '../TouristDashboard/MyPlaces';
  import Wishlist from '../TouristDashboard/WishList';
  import Bookings from '../TouristDashboard/Bookings';
  import Reviews from '../TouristDashboard/Reviews';
  import Profile from '../TouristDashboard/Profile';
  import Settings from '../TouristDashboard/Settings';

  // Interface for props received from App.tsx
  interface TouristDashboardProps {
    username?: string;
    email?: string;
    userProfile?: {
      firstName?: string;
      lastName?: string;
      phone?: string;
      bio?: string;
      location?: string;
      dateOfBirth?: string;
      interests?: string[];
      avatar?: string;
    };
    userId?: string;
  }

  const TouristDashboard: React.FC<TouristDashboardProps> = ({ 
    username, 
    email, 
    userProfile, 
    userId 
  }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Debug log to see what props are being received
    useEffect(() => {
      console.log('TouristDashboard received props:', {
        username,
        email,
        userProfile,
        userId
      });
    }, [username, email, userProfile, userId]);

    // Create user data object to pass to sidebar
    const userData = {
      id: userId,
      username: username,
      email: email,
      profile: userProfile
    };

    // Display name for header
    const displayName = userProfile?.firstName || username || 'Tourist';

    return (
      <div className="flex min-h-screen bg-gradient-to-r from-gray-100 to-gray-200">
        {/* Persistent Sidebar with user data */}
        <Sidebar 
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          currentUser={userData}
        />

        <div className="flex flex-col flex-1 lg:ml-0">
          {/* Desktop Header - Always visible */}
          <DashboardHeader 
            title="Tourism Dashboard"
            userName={displayName}
            userRole="tourist"
          />

          {/* Mobile Header */}
          <header className="lg:hidden bg-white shadow-sm border-b px-4 py-3 flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-semibold text-gray-900">
              Tourism Dashboard - Welcome {displayName}!
            </h1>
            <div className="w-8"></div>
          </header>

          {/* Debug Info Bar (Remove in production) */}
        
          {/* Main Content Area */}
          <div className="bg-gradient-to-r from-gray-100 to-gray-300 w-full min-h-screen">
            {/* Dashboard Routes */}
            <div className="p-6">
              <div className="max-w-7xl mx-auto">
                {/* Welcome Message */}
                <div className="mb-6 bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Welcome back, {displayName}!
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
                    <div>
                      <strong>Username:</strong> {username || 'Not provided'}
                    </div>
                    <div>
                      <strong>Email:</strong> {email || 'Not provided'}
                    </div>
                    <div>
                      <strong>Location:</strong> {userProfile?.location || 'Not set'}
                    </div>
                    <div>
                      <strong>User ID:</strong> {userId || 'N/A'}
                    </div>
                  </div>
                  {userProfile?.interests && userProfile.interests.length > 0 && (
                    <div className="mt-4">
                      <strong className="text-gray-700">Interests:</strong>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {userProfile.interests.map((interest, index) => (
                          <span 
                            key={index} 
                            className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <Routes>
                  {/* Default route - redirect to dashboard */}
                  <Route index element={<Dashboard />} />
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="share-experience" element={<ShareExperience />} />
                  <Route path="plan-trip" element={<PlanTrip />} />
                  <Route path="find-guide" element={<FindGuide />} />
                  <Route path="explore-nature" element={<ExploreNature />} />
                  <Route path="my-places" element={<MyPlaces />} />
                  <Route path="wishlist" element={<Wishlist />} />
                  <Route path="bookings" element={<Bookings />} />
                  <Route path="reviews" element={<Reviews />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="settings" element={<Settings />} />
                  {/* Catch all - redirect to dashboard */}
                  <Route path="*" element={<Navigate to="/TouristDashboard/dashboard" replace />} />
                </Routes>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  export default TouristDashboard;