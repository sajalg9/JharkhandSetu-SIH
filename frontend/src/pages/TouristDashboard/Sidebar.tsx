import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Camera,
  Bookmark,
  Route,
  TreePine,
  MapPin,
  Calendar,
  Star,
  Heart,
  Home,
  User,
  Settings as SettingsIcon,
  X,
  LogOut,
  Mail,
  Phone,
  MapPinIcon
} from 'lucide-react';

// Interface for user data from TouristDashboard
interface UserData {
  id?: string;
  username?: string;
  email?: string;
  profile?: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    bio?: string;
    location?: string;
    dateOfBirth?: string;
    interests?: string[];
    avatar?: string;
  };
}

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  currentUser?: UserData; // Accept user data from TouristDashboard
}

const Sidebar: React.FC<SidebarProps> = ({ 
  sidebarOpen, 
  setSidebarOpen, 
  currentUser 
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Handle logo click to go to home and scroll to top
  const handleLogoClick = () => {
    navigate('/');
    setSidebarOpen(false); // Close sidebar on mobile
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  // Fallback to mock data if no user data is provided
  const userData = currentUser || {
    profile: {
      firstName: 'Tourist'
    },
    username: 'tourist_user',
    email: 'tourist@example.com'
  };

  const sidebarItems = [
    { icon: Home, label: 'Dashboard', route: 'dashboard', path: '/TouristDashboard/dashboard' },
    { icon: Camera, label: 'Share Experience', route: 'share-experience', path: '/TouristDashboard/share-experience' },
    { icon: Bookmark, label: 'Plan New Trip', route: 'plan-trip', path: '/TouristDashboard/plan-trip' },
    { icon: Route, label: 'Find Guide', route: 'find-guide', path: '/TouristDashboard/find-guide' },
    { icon: TreePine, label: 'Explore Nature', route: 'explore-nature', path: '/TouristDashboard/explore-nature' },
    { icon: MapPin, label: 'My Places', route: 'my-places', path: '/TouristDashboard/my-places' },
    { icon: Heart, label: 'Wishlist', route: 'wishlist', path: '/TouristDashboard/wishlist' },
    { icon: Calendar, label: 'My Bookings', route: 'bookings', path: '/TouristDashboard/bookings' },
    { icon: Star, label: 'My Reviews', route: 'reviews', path: '/TouristDashboard/reviews' },
    { icon: User, label: 'Profile', route: 'profile', path: '/TouristDashboard/profile' },
    { icon: SettingsIcon, label: 'Settings', route: 'settings', path: '/TouristDashboard/settings' }
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    setSidebarOpen(false); // Close sidebar on mobile after navigation
  };

  const handleLogout = () => {
    // Add logout logic here
    localStorage.removeItem('userId');
    navigate('/login'); // Navigate to login page
  };

  // Get display name
  const getDisplayName = () => {
    if (userData.profile?.firstName && userData.profile?.lastName) {
      return `${userData.profile.firstName} ${userData.profile.lastName}`;
    } else if (userData.profile?.firstName) {
      return userData.profile.firstName;
    } else if (userData.username) {
      return userData.username;
    }
    return 'Tourist User';
  };

  // Get user initials for avatar
  const getUserInitials = () => {
    const name = getDisplayName();
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        
        <div className="flex items-center justify-between p-4 border-b">
          <button 
            onClick={handleLogoClick}
            className="text-xl font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-200 flex items-center space-x-2"
          >
            <img 
              src="https://tourism.jharkhand.gov.in/app-assets/image/newlogo.png" 
              alt="Jharkhand Tourism Logo"
              className="h-8 w-8 object-contain"
            />
            <span>Jharkhand Setu</span>
          </button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex flex-col h-full">
          <nav className="flex-1 px-2 py-4 overflow-y-auto">
            <div className="space-y-1">
              {sidebarItems.map((item, index) => {
                const IconComponent = item.icon;
                const isActive = location.pathname === item.path || 
                               (item.route === 'dashboard' && 
                                (location.pathname === '/TouristDashboard' || 
                                 location.pathname === '/TouristDashboard/' ||
                                 location.pathname === '/'));
                
                return (
                  <button
                    key={index}
                    onClick={() => handleNavigation(item.path)}
                    className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                      isActive 
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <IconComponent className="mr-3 h-5 w-5 flex-shrink-0" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Enhanced Profile Section with Real User Data */}
          <div className="p-4 border-t bg-gray-50">
            {/* User Avatar and Basic Info */}
            <div className="flex items-center mb-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {userData.profile?.avatar ? (
                    <img 
                      src={userData.profile.avatar} 
                      alt="Profile" 
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-sm">{getUserInitials()}</span>
                  )}
                </div>
              </div>
              <div className="ml-3 flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {getDisplayName()}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  @{userData.username || 'tourist_user'}
                </p>
              </div>
            </div>

            {/* User Details */}
            <div className="space-y-2 mb-4 text-xs">
              {userData.email && (
                <div className="flex items-center text-gray-600">
                  <Mail className="h-3 w-3 mr-2 flex-shrink-0" />
                  <span className="truncate">{userData.email}</span>
                </div>
              )}
              
              {userData.profile?.phone && (
                <div className="flex items-center text-gray-600">
                  <Phone className="h-3 w-3 mr-2 flex-shrink-0" />
                  <span className="truncate">{userData.profile.phone}</span>
                </div>
              )}
              
              {userData.profile?.location && (
                <div className="flex items-center text-gray-600">
                  <MapPinIcon className="h-3 w-3 mr-2 flex-shrink-0" />
                  <span className="truncate">{userData.profile.location}</span>
                </div>
              )}

              {userData.profile?.interests && userData.profile.interests.length > 0 && (
                <div className="text-gray-600">
                  <p className="font-medium">Interests:</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {userData.profile.interests.slice(0, 3).map((interest, index) => (
                      <span key={index} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                        {interest}
                      </span>
                    ))}
                    {userData.profile.interests.length > 3 && (
                      <span className="text-gray-500 text-xs">+{userData.profile.interests.length - 3} more</span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Debug Info - Shows data source */}
            
            {/* Logout Button */}
            <Button
              variant="ghost"
              className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700"
              onClick={handleLogout}
            >
              <LogOut className="mr-3 h-5 w-5" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;