import { 
  signInWithPopup, 
  signInWithRedirect,
  getRedirectResult,
  signOut as firebaseSignOut,
  User,
  UserCredential
} from 'firebase/auth';
import { auth, googleProvider } from '@/config/firebase';

export interface FirebaseUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

class FirebaseAuthService {
  // Sign in with Google popup (with fallback to redirect)
  async signInWithGoogle(): Promise<FirebaseUser> {
    try {
      // Try popup first
      const result: UserCredential = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      return {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL
      };
    } catch (error: any) {
      console.error('Google sign-in popup error:', error);
      
      // If popup fails, try redirect method
      if (error.code === 'auth/popup-blocked' || error.code === 'auth/popup-closed-by-user') {
        try {
          await signInWithRedirect(auth, googleProvider);
          // Note: The result will be handled by getRedirectResult when the page loads
          throw new Error('Redirecting to Google...');
        } catch (redirectError: any) {
          console.error('Google sign-in redirect error:', redirectError);
          throw new Error(this.getErrorMessage(redirectError.code));
        }
      }
      
      throw new Error(this.getErrorMessage(error.code));
    }
  }

  // Check for redirect result on app load
  async checkRedirectResult(): Promise<FirebaseUser | null> {
    try {
      const result = await getRedirectResult(auth);
      if (result) {
        const user = result.user;
        return {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL
        };
      }
      return null;
    } catch (error: any) {
      console.error('Redirect result error:', error);
      return null;
    }
  }

  // Sign out
  async signOut(): Promise<void> {
    try {
      await firebaseSignOut(auth);
    } catch (error: any) {
      console.error('Sign out error:', error);
      throw new Error('Failed to sign out');
    }
  }

  // Get current user
  getCurrentUser(): User | null {
    return auth.currentUser;
  }

  // Listen to auth state changes
  onAuthStateChanged(callback: (user: User | null) => void) {
    return auth.onAuthStateChanged(callback);
  }

  // Get user token
  async getCurrentUserToken(): Promise<string | null> {
    const user = auth.currentUser;
    if (user) {
      return await user.getIdToken();
    }
    return null;
  }

  // Error message helper
  private getErrorMessage(errorCode: string): string {
    switch (errorCode) {
      case 'auth/configuration-not-found':
        return 'Google Sign-In is not configured. Please contact support.';
      case 'auth/popup-closed-by-user':
        return 'Sign-in popup was closed. Please try again.';
      case 'auth/popup-blocked':
        return 'Sign-in popup was blocked. Please allow popups for this site.';
      case 'auth/cancelled-popup-request':
        return 'Sign-in was cancelled. Please try again.';
      case 'auth/account-exists-with-different-credential':
        return 'An account with this email already exists with different credentials.';
      case 'auth/network-request-failed':
        return 'Network error. Please check your connection and try again.';
      case 'auth/invalid-api-key':
        return 'Invalid API key. Please contact support.';
      case 'auth/app-not-authorized':
        return 'App not authorized. Please contact support.';
      default:
        return `Authentication error: ${errorCode}. Please try again or contact support.`;
    }
  }
}

export const firebaseAuthService = new FirebaseAuthService();
export default firebaseAuthService;