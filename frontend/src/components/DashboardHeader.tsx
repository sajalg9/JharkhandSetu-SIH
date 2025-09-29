import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, LogOut, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

interface DashboardHeaderProps {
  title: string;
  userName: string;
  userRole: 'tourist' | 'guide' | 'admin';
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ title, userName, userRole }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleHome = () => {
    console.log('🏠 Navigating to home page...');
    navigate('/');
  };

  const handleLogout = async () => {
    try {
      console.log('🚪 Logout button clicked...');
      
      const result = await logout();
      
      toast({
        title: "Logged out successfully",
        description: "You have been logged out. Redirecting to home page...",
        variant: "default",
      });

      // Navigate to home page
      if (result?.redirect) {
        navigate(result.redirect);
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error('❌ Logout failed:', error);
      toast({
        title: "Logout failed",
        description: "There was an error logging out. Please try again.",
        variant: "destructive",
      });
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'guide':
        return 'bg-green-100 text-green-700';
      case 'admin':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-blue-100 text-blue-700';
    }
  };

  return (
    <header className="bg-white shadow-sm border-b px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side - Title and user info */}
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-gray-900">{title}</h1>
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4 text-gray-500" />
            <span className="text-gray-700">{userName}</span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(userRole)}`}>
              {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
            </span>
          </div>
        </div>

        {/* Right side - Navigation buttons */}
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleHome}
            className="flex items-center space-x-2 hover:bg-gray-50"
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="flex items-center space-x-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;