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
  Home,
  User,
  Settings as SettingsIcon,
  Wallet,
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
    { icon: Calendar, label: 'My Bookings', route: 'bookings', path: '/TouristDashboard/bookings' },
    { icon: Star, label: 'My Reviews', route: 'reviews', path: '/TouristDashboard/reviews' },
    { icon: Wallet, label: 'Wallet', route: 'wallet', path: '/TouristDashboard/wallet' },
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
          <h2 className="text-xl font-semibold text-gray-800">Tourism App</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="h-full">
          <nav className="h-full px-0 py-4 overflow-y-auto flex flex-col justify-between">
            <div className="space-y-1 flex-1">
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
        </div>
      </div>
    </>
  );
};

export default Sidebar;