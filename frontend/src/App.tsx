import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login and Signup page/Login";
import Signup from "./pages/Login and Signup page/Signup";
import AdminSignup from "./pages/AdminSignup";
import NatureTourism from "./pages/NatureTourism";
import ReligiousTourism from "./pages/ReligiousTourism";
import CulturalTourism from "./pages/CulturalTourism";
import AdventureTourism from "./pages/AdventureTourism";
import HeritageTourism from "./pages/HeritageTourism";
import HiddenGems from "./pages/HiddenGems";
import TouristDashboard from "./pages/TouristDashboard/TouristDashboard";
import GuideDashboard from "./pages/GuideDashboard/GuideDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ProfileEdit from "./pages/ProfileEdit";
import AccountSettings from "./pages/Settings";
import ARExperience from "./pages/ARExperience";

const queryClient = new QueryClient();

// Wrapper component to access auth context
const AppRoutes = () => {
  const { currentUser } = useAuth();

  // Debug log to see what currentUser contains
  console.log('Current user in App:', currentUser);

  // Create safe user profile object for Tourist with proper typing
  const safeTouristProfile = currentUser?.profile ? {
    firstName: currentUser.profile.firstName,
    lastName: currentUser.profile.lastName,
    phone: currentUser.profile.phone,
    bio: currentUser.profile.bio,
    location: currentUser.profile.location,
    dateOfBirth: currentUser.profile.dateOfBirth ? currentUser.profile.dateOfBirth.toString() : undefined,
    interests: currentUser.profile.interests,
  } : undefined;

  // Create safe user profile object for Guide with proper typing
  const safeGuideProfile = currentUser?.profile ? {
    firstName: currentUser.profile.firstName,
    lastName: currentUser.profile.lastName,
    phone: currentUser.profile.phone,
    bio: currentUser.profile.bio,
    location: currentUser.profile.location,
    dateOfBirth: currentUser.profile.dateOfBirth ? currentUser.profile.dateOfBirth.toString() : undefined,
    specializations: currentUser.profile.specializations || ['Cultural Tours', 'Adventure Tours', 'Wildlife Safari'],
    languages: currentUser.profile.languages || ['Hindi', 'English', 'Odia'],
    rating: currentUser.profile.rating || 4.8,
    totalReviews: currentUser.profile.totalReviews || 23,
    experience: currentUser.profile.experience || 3,
  } : undefined;

  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin/signup" element={<AdminSignup />} />
      
      {/* Main TouristDashboard route */}
      <Route 
        path="/TouristDashboard/*" 
        element={
          <TouristDashboard 
            username={currentUser?.username}
            email={currentUser?.email}
            userProfile={safeTouristProfile}
            userId={currentUser?._id}
          />
        } 
      />
      
      {/* Alternative lowercase route - redirect to main route */}
      <Route 
        path="/tourist-dashboard/*" 
        element={
          <TouristDashboard 
            username={currentUser?.username}
            email={currentUser?.email}
            userProfile={safeTouristProfile}
            userId={currentUser?._id}
          />
        } 
      />
      
      {/* Main GuideDashboard route with nested routing */}
      <Route 
        path="/GuideDashboard/*" 
        element={
          <GuideDashboard 
            username={currentUser?.username}
            email={currentUser?.email}
            userProfile={safeGuideProfile}
            userId={currentUser?._id}
            isVerified={currentUser?.isVerified || false}
          />
        } 
      />
      
      {/* Alternative lowercase guide dashboard route */}
      <Route 
        path="/guide-dashboard/*" 
        element={
          <GuideDashboard 
            username={currentUser?.username}
            email={currentUser?.email}
            userProfile={safeGuideProfile}
            userId={currentUser?._id}
            isVerified={currentUser?.isVerified || false}
          />
        } 
      />

      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route 
        path="/profile/edit" 
        element={
          <ProfileEdit 
            username={currentUser?.username}
            email={currentUser?.email}
          />
        } 
      />
      <Route 
        path="/settings" 
        element={
          <AccountSettings 
            username={currentUser?.username}
            email={currentUser?.email}
          />
        } 
      />
      <Route path="/tourism/nature" element={<NatureTourism />} />
      <Route path="/tourism/religious" element={<ReligiousTourism />} />
      <Route path="/tourism/cultural" element={<CulturalTourism />} />
      <Route path="/tourism/adventure" element={<AdventureTourism />} />
      <Route path="/tourism/heritage" element={<HeritageTourism />} />
      <Route path="/hidden-gems" element={<HiddenGems />} />
      <Route path="/ar-experience" element={<ARExperience />} />
      
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;