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
  signin: (email: string, password: string) => Promise<{ role: 'tourist' | 'guide' | 'admin' }>;
  signup: (username: string, email: string, password: string, role?: string) => Promise<{ role: 'tourist' | 'guide' | 'admin' }>;
  signInWithGoogle: (role?: string) => Promise<{ role: 'tourist' | 'guide' | 'admin' }>;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<User>) => void;
  getDashboardRoute: () => string;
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
      const response = await axios.post('/api/auth/signin', {
        email,
        password,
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
        return { role: userData.role };
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      throw new Error(errorMessage);
    }
  };

  const signup = async (username: string, email: string, password: string, role: string = 'tourist') => {
    try {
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
        return { role: userData.role };
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Signup failed';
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
      await axios.get('/api/auth/signout');
      await firebaseAuthService.signOut(); // Sign out from Firebase too
    } catch (error) {
      console.error('Error during signout:', error);
    } finally {
      setCurrentUser(null);
      localStorage.removeItem('user');
    }
  };

  const updateUser = (userData: Partial<User>) => {
    if (currentUser) {
      const updatedUser = { ...currentUser, ...userData };
      setCurrentUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const getDashboardRoute = (): string => {
    switch (currentUser?.role) {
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