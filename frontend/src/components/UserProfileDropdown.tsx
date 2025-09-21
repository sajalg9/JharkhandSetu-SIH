import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  User, 
  Settings, 
  LogOut, 
  ChevronDown, 
  MapPin, 
  Users, 
  Shield,
  Edit,
  Crown,
  Star,
  Calendar,
  Award
} from 'lucide-react';

const roleIcons = {
  tourist: MapPin,
  guide: Users,
  admin: Shield
};

const roleColors = {
  tourist: 'text-blue-600 bg-blue-100 border-blue-200',
  guide: 'text-green-600 bg-green-100 border-green-200',
  admin: 'text-purple-600 bg-purple-100 border-purple-200'
};

const roleLabels = {
  tourist: 'Tourist',
  guide: 'Tour Guide',
  admin: 'Administrator'
};

export default function UserProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      setIsOpen(false);
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const getDashboardRoute = () => {
    switch (currentUser?.role) {
      case 'guide':
        return '/guide-dashboard';
      case 'admin':
        return '/admin-dashboard';
      default:
        return '/tourist-dashboard';
    }
  };

  const getDisplayName = () => {
    if (currentUser?.profile?.firstName && currentUser?.profile?.lastName) {
      return `${currentUser.profile.firstName} ${currentUser.profile.lastName}`;
    }
    return currentUser?.username || 'User';
  };

  if (!currentUser) return null;

  const RoleIcon = roleIcons[currentUser.role as keyof typeof roleIcons] || User;
  const roleColor = roleColors[currentUser.role as keyof typeof roleColors] || 'text-gray-600 bg-gray-100 border-gray-200';
  const roleLabel = roleLabels[currentUser.role as keyof typeof roleLabels] || currentUser.role;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
      >
        <div className="relative">
          <img
            src={currentUser.image || '/placeholder.svg'}
            alt={getDisplayName()}
            className="h-9 w-9 rounded-full object-cover border-2 border-white shadow-sm"
          />
          {currentUser.role === 'admin' && (
            <Crown className="absolute -top-1 -right-1 h-4 w-4 text-yellow-500 drop-shadow-sm" />
          )}
          {currentUser.isVerified && (
            <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-blue-500 rounded-full flex items-center justify-center">
              <Star className="h-2.5 w-2.5 text-white" />
            </div>
          )}
        </div>
        <div className="hidden md:block text-left max-w-32">
          <p className="text-sm font-medium text-gray-700 truncate">{getDisplayName()}</p>
          <div className="flex items-center space-x-1">
            <RoleIcon className="h-3 w-3 text-gray-500" />
            <p className="text-xs text-gray-500 truncate">{roleLabel}</p>
          </div>
        </div>
        <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50 overflow-hidden">
          {/* User Info Header */}
          <div className="px-4 py-4 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-100">
            <div className="flex items-start space-x-3">
              <div className="relative">
                <img
                  src={currentUser.image || '/placeholder.svg'}
                  alt={getDisplayName()}
                  className="h-14 w-14 rounded-full object-cover border-3 border-white shadow-md"
                />
                {currentUser.role === 'admin' && (
                  <Crown className="absolute -top-1 -right-1 h-5 w-5 text-yellow-500 drop-shadow-sm" />
                )}
                {currentUser.isVerified && (
                  <div className="absolute -bottom-1 -right-1 h-5 w-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                    <Star className="h-3 w-3 text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-gray-900 truncate">
                  {getDisplayName()}
                </p>
                <p className="text-sm text-gray-600 truncate">{currentUser.email}</p>
                <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium mt-2 border ${roleColor}`}>
                  <RoleIcon className="h-3 w-3 mr-1.5" />
                  {roleLabel}
                </div>
                {currentUser.role === 'guide' && currentUser.profile?.rating && (
                  <div className="flex items-center mt-1">
                    <Star className="h-3 w-3 text-yellow-500 fill-current" />
                    <span className="text-xs text-gray-600 ml-1">
                      {currentUser.profile.rating.toFixed(1)} ({currentUser.profile.totalReviews || 0} reviews)
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-1">
            <Link
              to={getDashboardRoute()}
              onClick={() => setIsOpen(false)}
              className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              <User className="h-4 w-4 mr-3 text-gray-400" />
              <div>
                <p className="font-medium">Dashboard</p>
                <p className="text-xs text-gray-500">View your {roleLabel.toLowerCase()} dashboard</p>
              </div>
            </Link>

            <Link
              to="/profile/edit"
              onClick={() => setIsOpen(false)}
              className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              <Edit className="h-4 w-4 mr-3 text-gray-400" />
              <div>
                <p className="font-medium">Edit Profile</p>
                <p className="text-xs text-gray-500">Update your personal information</p>
              </div>
            </Link>

            {currentUser.role === 'guide' && (
              <Link
                to="/guide/profile"
                onClick={() => setIsOpen(false)}
                className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                <Award className="h-4 w-4 mr-3 text-gray-400" />
                <div>
                  <p className="font-medium">Guide Profile</p>
                  <p className="text-xs text-gray-500">Manage your guide credentials</p>
                </div>
              </Link>
            )}

            <Link
              to="/bookings"
              onClick={() => setIsOpen(false)}
              className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              <Calendar className="h-4 w-4 mr-3 text-gray-400" />
              <div>
                <p className="font-medium">My Bookings</p>
                <p className="text-xs text-gray-500">View your travel history</p>
              </div>
            </Link>

            <Link
              to="/settings"
              onClick={() => setIsOpen(false)}
              className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              <Settings className="h-4 w-4 mr-3 text-gray-400" />
              <div>
                <p className="font-medium">Settings</p>
                <p className="text-xs text-gray-500">Privacy and account settings</p>
              </div>
            </Link>
          </div>

          {/* Account Status */}
          <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Account Status:</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                currentUser.status === 'active' 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                {currentUser.status}
              </span>
            </div>
          </div>

          {/* Logout */}
          <div className="border-t border-gray-100 py-1">
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors duration-200"
            >
              <LogOut className="h-4 w-4 mr-3" />
              <div className="text-left">
                <p className="font-medium">Logout</p>
                <p className="text-xs text-red-500">Sign out of your account</p>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}