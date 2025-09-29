    import React, { useState, useEffect } from 'react';
    import { Routes, Route, Navigate } from 'react-router-dom';
    import { Button } from '@/components/ui/button';
    import { Menu } from 'lucide-react';
    import DashboardHeader from '@/components/DashboardHeader';
    import GuideSidebar from './GuideSidebar';
    import GuideDashboardMain from '../GuideDashboard/GuideDashboardMain';
    // Import other guide components (these would be separate files)
    import GuideProfile from '../GuideDashboard/GuideProfile';
    import GuideVerification from '../GuideDashboard/GuideVerification';
    import GuideReviews from '../GuideDashboard/GuideReviews';
    import GuideBookings from '../GuideDashboard/GuideBookings';
    import GuidePayments from '../GuideDashboard/GuidePayments.tsx';
    import GuideTourHistory from '../GuideDashboard/GuideToursHistory.tsx';

    import GuideGallery from '../GuideDashboard/GuideGallery';
    import GuideSettings from '../GuideDashboard/GuideSettings.tsx';

    // Interface for props received from App.tsx
    interface GuideDashboardProps {
      username?: string;
      email?: string;
      userProfile?: {
        firstName?: string;
        lastName?: string;
        phone?: string;
        bio?: string;
        location?: string;
        dateOfBirth?: string;
        specializations?: string[];
        languages?: string[];
        avatar?: string;
        rating?: number;
        totalReviews?: number;
        experience?: number;
      };
      userId?: string;
      isVerified?: boolean;
    }

    const GuideDashboard: React.FC<GuideDashboardProps> = ({ 
      username, 
      email, 
      userProfile, 
      userId,
      isVerified = false
    }) => {
      const [sidebarOpen, setSidebarOpen] = useState(false);

      // Debug log to see what props are being received
      useEffect(() => {
        console.log('GuideDashboard received props:', {
          username,
          email,
          userProfile,
          userId,
          isVerified
        });
      }, [username, email, userProfile, userId, isVerified]);

      // Create user data object to pass to sidebar
      const userData = {
        id: userId,
        username: username,
        email: email,
        profile: userProfile,
        isVerified: isVerified
      };

      // Display name for header
      const displayName = userProfile?.firstName || username || 'Guide';

      return (
        <div className="flex min-h-screen bg-gradient-to-r from-gray-100 to-gray-200">
          {/* Guide Sidebar with user data */}
          <GuideSidebar 
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            currentUser={userData}
          />

          <div className="flex flex-col flex-1 lg:ml-0">
            {/* Desktop Header - Always visible */}
            <DashboardHeader 
              title="Guide Dashboard"
              userName={displayName}
              userRole="guide"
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
                Guide Dashboard - Welcome {displayName}!
              </h1>
              <div className="w-8"></div>
            </header>

            {/* Main Content Area */}
            <div className="bg-gradient-to-r from-gray-100 to-gray-300 w-full min-h-screen">
              {/* Dashboard Routes */}
              <div className="p-6">
                <div className="max-w-7xl mx-auto">
                  {/* Welcome Message */}
                  <div className="mb-6 bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Welcome back, Guide {displayName}!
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
                        <strong>Rating:</strong> {userProfile?.rating?.toFixed(1) || 'N/A'} 
                        {userProfile?.totalReviews && ` (${userProfile.totalReviews} reviews)`}
                      </div>
                    </div>
                    
                    {/* Guide specific info */}
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {userProfile?.specializations && userProfile.specializations.length > 0 && (
                        <div>
                          <strong className="text-gray-700">Specializations:</strong>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {userProfile.specializations.map((spec, index) => (
                              <span 
                                key={index} 
                                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {userProfile?.languages && userProfile.languages.length > 0 && (
                        <div>
                          <strong className="text-gray-700">Languages:</strong>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {userProfile.languages.map((lang, index) => (
                              <span 
                                key={index} 
                                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs"
                              >
                                {lang}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {userProfile?.experience && (
                      <div className="mt-3 text-sm text-gray-600">
                        <strong>Experience:</strong> {userProfile.experience} years
                      </div>
                    )}
                  </div>

                  <Routes>
                    {/* Default route - redirect to dashboard */}
                    <Route index element={<GuideDashboardMain userData={userData} />} />
                    <Route path="dashboard" element={<GuideDashboardMain userData={userData} />} />
                    <Route path="profile" element={<GuideProfile userData={userData} />} />
                    <Route path="verification" element={<GuideVerification />} />
                    <Route path="reviews" element={<GuideReviews />} />
                    <Route path="bookings" element={<GuideBookings />} />
                    <Route path="payments" element={<GuidePayments />} />
                    
                    <Route path="history" element={<GuideTourHistory />} />
                    <Route path="gallery" element={<GuideGallery />} />
                    <Route path="settings" element={<GuideSettings />} />
                    {/* Catch all - redirect to dashboard */}
                    <Route path="*" element={<Navigate to="/GuideDashboard/dashboard" replace />} />
                  </Routes>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    };

    export default GuideDashboard;