import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Home,
  User,
  ShieldCheck,
  Star,
  Calendar,
  CreditCard,
  History,
  Settings as SettingsIcon,
  MapPin,
  Users,
  Camera,
  MessageSquare,
  X,
  LogOut,
  Mail,
  Phone,
  MapPinIcon,
  Award,
  TrendingUp
} from 'lucide-react';

// Interface for guide user data
interface GuideUserData {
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
    specializations?: string[];
    languages?: string[];
    avatar?: string;
    rating?: number;
    totalReviews?: number;
    experience?: number;
  };
  isVerified?: boolean;
}

interface GuideSidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  currentUser?: GuideUserData;
}

const GuideSidebar: React.FC<GuideSidebarProps> = ({ 
  sidebarOpen, 
  setSidebarOpen, 
  currentUser 
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Fallback to mock data if no user data is provided
  const userData = currentUser || {
    profile: {
      firstName: 'Guide'
    },
    username: 'guide_user',
    email: 'guide@example.com'
  };

  const sidebarItems = [
    { icon: Home, label: 'Dashboard', route: 'dashboard', path: '/GuideDashboard/dashboard' },
    { icon: User, label: 'Profile', route: 'profile', path: '/GuideDashboard/profile' },
    { icon: ShieldCheck, label: 'Verification', route: 'verification', path: '/GuideDashboard/verification' },
    { icon: Star, label: 'Reviews & Ratings', route: 'reviews', path: '/GuideDashboard/reviews' },
    { icon: Calendar, label: 'Bookings', route: 'bookings', path: '/GuideDashboard/bookings' },
    { icon: CreditCard, label: 'Payments', route: 'payments', path: '/GuideDashboard/payments' },
    { icon: History, label: 'Tour History', route: 'history', path: '/GuideDashboard/history' },
    { icon: Camera, label: 'Gallery', route: 'gallery', path: '/GuideDashboard/gallery' },
    { icon: SettingsIcon, label: 'Settings', route: 'settings', path: '/GuideDashboard/settings' }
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
    return 'Guide User';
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
          <h2 className="text-xl font-semibold text-gray-800">Guide Portal</h2>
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
                                (location.pathname === '/GuideDashboard' || 
                                 location.pathname === '/GuideDashboard/' ||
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

          {/* Enhanced Profile Section with Guide Data */}
          <div className="p-4 border-t bg-gray-50">
            {/* User Avatar and Basic Info */}
            <div className="flex items-center mb-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-semibold">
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
                  @{userData.username || 'guide_user'}
                </p>
                <div className="flex items-center mt-1">
                  <Star className="h-3 w-3 text-yellow-400 fill-current" />
                  <span className="text-xs text-gray-600 ml-1">
                    {userData.profile?.rating?.toFixed(1) || '4.8'} ({userData.profile?.totalReviews || 23})
                  </span>
                </div>
              </div>
            </div>

            {/* Verification Badge */}
            {userData.isVerified && (
              <div className="mb-3">
                <div className="flex items-center justify-center bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                  <ShieldCheck className="h-3 w-3 mr-1" />
                  Verified Guide
                </div>
              </div>
            )}

            {/* Guide Details */}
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

              {userData.profile?.experience && (
                <div className="flex items-center text-gray-600">
                  <Award className="h-3 w-3 mr-2 flex-shrink-0" />
                  <span className="truncate">{userData.profile.experience} years experience</span>
                </div>
              )}

              {userData.profile?.specializations && userData.profile.specializations.length > 0 && (
                <div className="text-gray-600">
                  <p className="font-medium">Specializations:</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {userData.profile.specializations.slice(0, 2).map((spec, index) => (
                      <span key={index} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                        {spec}
                      </span>
                    ))}
                    {userData.profile.specializations.length > 2 && (
                      <span className="text-gray-500 text-xs">+{userData.profile.specializations.length - 2} more</span>
                    )}
                  </div>
                </div>
              )}

              {userData.profile?.languages && userData.profile.languages.length > 0 && (
                <div className="text-gray-600">
                  <p className="font-medium">Languages:</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {userData.profile.languages.slice(0, 3).map((lang, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                        {lang}
                      </span>
                    ))}
                    {userData.profile.languages.length > 3 && (
                      <span className="text-gray-500 text-xs">+{userData.profile.languages.length - 3} more</span>
                    )}
                  </div>
                </div>
              )}
            </div>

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

export default GuideSidebar;