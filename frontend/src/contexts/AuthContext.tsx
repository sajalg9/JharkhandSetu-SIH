import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';
import { firebaseAuthService, FirebaseUser } from '@/services/firebaseAuth';

interface User {
  _id: string;
  username: string;
  email: string;
  image?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signin: (email: string, password: string) => Promise<void>;
  signup: (username: string, email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signout: () => Promise<void>;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Configure axios base URL
axios.defaults.baseURL = 'http://localhost:3000';
axios.defaults.withCredentials = true;

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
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
        // Handle redirect result
        await handleFirebaseUser(firebaseUser);
      }
    } catch (error) {
      console.error('Error checking redirect result:', error);
    }
  };

  const handleFirebaseUser = async (firebaseUser: FirebaseUser) => {
    // Send Firebase user data to your backend
    const response = await axios.post('/api/auth/google', {
      name: firebaseUser.displayName,
      email: firebaseUser.email,
      photo: firebaseUser.photoURL,
      uid: firebaseUser.uid
    });

    if (response.data.success) {
      const userData = {
        _id: response.data._id,
        username: response.data.username,
        email: response.data.email,
        image: response.data.image,
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
    }
  };

  const checkAuthStatus = async () => {
    try {
      // Try to get user data from localStorage first
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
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
        const userData = {
          _id: response.data._id,
          username: response.data.username,
          email: response.data.email,
          image: response.data.image,
        };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      throw new Error(errorMessage);
    }
  };

  const signup = async (username: string, email: string, password: string) => {
    try {
      const response = await axios.post('/api/auth/signup', {
        username,
        email,
        password,
      });

      if (response.status === 201) {
        // After successful signup, automatically sign in
        await signin(email, password);
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Signup failed';
      throw new Error(errorMessage);
    }
  };

  const signInWithGoogle = async () => {
    try {
      // Sign in with Firebase Google
      const firebaseUser: FirebaseUser = await firebaseAuthService.signInWithGoogle();
      
      // Handle the Firebase user
      await handleFirebaseUser(firebaseUser);
    } catch (error: any) {
      // Sign out from Firebase on error
      await firebaseAuthService.signOut();
      const errorMessage = error.response?.data?.message || error.message || 'Google sign-in failed';
      throw new Error(errorMessage);
    }
  };

  const signout = async () => {
    try {
      await axios.get('/api/auth/signout');
      await firebaseAuthService.signOut(); // Sign out from Firebase too
    } catch (error) {
      console.error('Error during signout:', error);
    } finally {
      setUser(null);
      localStorage.removeItem('user');
    }
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const value = {
    user,
    loading,
    signin,
    signup,
    signInWithGoogle,
    signout,
    updateUser,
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