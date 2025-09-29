import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';
import { firebaseAuthService, FirebaseUser } from '@/services/firebaseAuth';

interface User {
  _id: string;
  username: string;
  email: string;
  image?: string;
  role: 'tourist' | 'guide' | 'admin';
  profile?: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    dateOfBirth?: Date;
    location?: string;
    bio?: string;
    experience?: number;
    languages?: string[];
    specializations?: string[];
    rating?: number;
    totalReviews?: number;
    interests?: string[];
    travelHistory?: Array<{
      place: string;
      date: Date;
      rating: number;
    }>;
  };
  isVerified?: boolean;
  status?: 'active' | 'inactive' | 'suspended';
}

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  signin: (email: string, password: string) => Promise<{ role: 'tourist' | 'guide' | 'admin'; redirect: string; user: User }>;
  signup: (username: string, email: string, password: string, role?: string) => Promise<{ role: 'tourist' | 'guide' | 'admin'; redirect: string; user: User }>;
  signInWithGoogle: (role?: string) => Promise<{ role: 'tourist' | 'guide' | 'admin' }>;
  logout: () => Promise<{ redirect: string }>;
  updateUser: (userData: Partial<User>) => void;
  getDashboardRoute: (role?: string) => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Configure axios base URL
axios.defaults.baseURL = 'http://localhost:3000';
axios.defaults.withCredentials = true;

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in on app load
  useEffect(() => {
    checkAuthStatus();
    checkForRedirectResult();
  }, []);

  const checkForRedirectResult = async () => {
    try {
      const firebaseUser = await firebaseAuthService.checkRedirectResult();
      if (firebaseUser) {
        // Handle redirect result with default tourist role
        await handleFirebaseUser(firebaseUser, 'tourist');
      }
    } catch (error) {
      console.error('Error checking redirect result:', error);
    }
  };

  const handleFirebaseUser = async (firebaseUser: FirebaseUser, role: string = 'tourist') => {
    // Send Firebase user data to your backend
    const response = await axios.post('/api/auth/google', {
      name: firebaseUser.displayName,
      email: firebaseUser.email,
      photo: firebaseUser.photoURL,
      uid: firebaseUser.uid,
      role: role
    });

    if (response.data.success) {
      const userData: User = {
        _id: response.data._id,
        username: response.data.username,
        email: response.data.email,
        image: response.data.image,
        role: response.data.role,
        profile: response.data.profile,
        isVerified: response.data.isVerified,
        status: response.data.status,
      };
      setCurrentUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
    }
  };

  const checkAuthStatus = async () => {
    try {
      // Try to get user data from localStorage first
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    } finally {
      setLoading(false);
    }
  };

  const signin = async (email: string, password: string) => {
    try {
      console.log('🔄 Starting signin process...', { email });
      
      const response = await axios.post('/api/auth/signin', {
        email,
        password,
      });

      console.log('📡 Raw backend response:', response.data);

      if (response.data.success) {
        console.log('🔍 Backend response details:');
        console.log('- _id:', response.data._id);
        console.log('- username:', response.data.username);
        console.log('- email:', response.data.email);
        console.log('- role (RAW):', response.data.role);
        console.log('- role type:', typeof response.data.role);
        console.log('- Full response.data:', JSON.stringify(response.data, null, 2));
        
        const userData: User = {
          _id: response.data._id,
          username: response.data.username,
          email: response.data.email,
          image: response.data.image,
          role: response.data.role,
          profile: response.data.profile,
          isVerified: response.data.isVerified,
          status: response.data.status,
        };
        setCurrentUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        
        console.log('✅ Signin successful!', userData);
        console.log('🎯 User role after mapping:', userData.role);
        console.log('🎯 Role type after mapping:', typeof userData.role);
        
        // Get the correct dashboard route based on user role
        const dashboardRoute = getDashboardRoute(userData.role);
        console.log('🚀 getDashboardRoute input:', userData.role);
        console.log('🚀 getDashboardRoute output:', dashboardRoute);
        
        // Additional validation
        if (userData.role === 'guide') {
          console.log('✅ Role check: User IS a guide');
        } else {
          console.log('❌ Role check: User is NOT a guide, role is:', userData.role);
        }
        
        return { 
          role: userData.role,
          redirect: dashboardRoute,
          user: userData 
        };
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      console.error('❌ Signin error:', errorMessage);
      console.error('❌ Full error:', error);
      throw new Error(errorMessage);
    }
  };

  const signup = async (username: string, email: string, password: string, role: string = 'tourist') => {
    try {
      console.log('🔄 Starting signup process...', { username, email, role });
      
      const response = await axios.post('/api/auth/signup', {
        username,
        email,
        password,
        role,
      });

      if (response.data.success) {
        const userData: User = {
          _id: response.data._id,
          username: response.data.username,
          email: response.data.email,
          image: response.data.image,
          role: response.data.role,
          profile: response.data.profile,
          isVerified: response.data.isVerified,
          status: response.data.status,
        };
        setCurrentUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        
        console.log('✅ Signup successful!', userData);
        console.log('🎯 User role:', userData.role);
        
        // Get the correct dashboard route based on user role
        const dashboardRoute = getDashboardRoute(userData.role);
        console.log('🚀 Should redirect to:', dashboardRoute);
        
        return { 
          role: userData.role,
          redirect: dashboardRoute,
          user: userData 
        };
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Signup failed';
      console.error('❌ Signup error:', errorMessage);
      throw new Error(errorMessage);
    }
  };

  const signInWithGoogle = async (role: string = 'tourist') => {
    try {
      // Sign in with Firebase Google
      const firebaseUser: FirebaseUser = await firebaseAuthService.signInWithGoogle();
      
      // Handle the Firebase user with the selected role
      await handleFirebaseUser(firebaseUser, role);
      
      // Return the role for navigation
      return { role: currentUser?.role || role as 'tourist' | 'guide' | 'admin' };
    } catch (error: any) {
      // Sign out from Firebase on error
      await firebaseAuthService.signOut();
      const errorMessage = error.response?.data?.message || error.message || 'Google sign-in failed';
      throw new Error(errorMessage);
    }
  };

  const logout = async () => {
    try {
      console.log('🔄 Starting logout process...');
      
      // Sign out from backend
      await axios.get('/api/auth/signout');
      
      // Sign out from Firebase
      await firebaseAuthService.signOut();
      
      console.log('✅ Successfully signed out from backend and Firebase');
    } catch (error) {
      console.error('❌ Error during signout:', error);
      // Continue with cleanup even if backend/firebase logout fails
    } finally {
      // Clear all local state and storage
      setCurrentUser(null);
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      
      // Clear axios authorization header
      delete axios.defaults.headers.common['Authorization'];
      
      console.log('🧹 Cleaned up local storage and state');
      console.log('🚀 Redirecting to home page...');
      
      // Return redirect URL for home page
      return { redirect: '/' };
    }
  };

  const updateUser = (userData: Partial<User>) => {
    if (currentUser) {
      const updatedUser = { ...currentUser, ...userData };
      setCurrentUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const getDashboardRoute = (role?: string): string => {
    const userRole = role || currentUser?.role;
    switch (userRole) {
      case 'guide':
        return '/guide-dashboard';
      case 'admin':
        return '/admin-dashboard';
      default:
        return '/tourist-dashboard';
    }
  };

  const value = {
    currentUser,
    loading,
    signin,
    signup,
    signInWithGoogle,
    logout,
    updateUser,
    getDashboardRoute,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};