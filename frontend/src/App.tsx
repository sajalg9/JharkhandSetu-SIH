import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminSignup from "./pages/AdminSignup";
import NatureTourism from "./pages/NatureTourism";
import ReligiousTourism from "./pages/ReligiousTourism";
import CulturalTourism from "./pages/CulturalTourism";
import AdventureTourism from "./pages/AdventureTourism";
import HeritageTourism from "./pages/HeritageTourism";
import HiddenGems from "./pages/HiddenGems";
import TouristDashboard from "./pages/TouristDashboard/TouristDashboard";
import GuideDashboard from "./pages/GuideDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ProfileEdit from "./pages/ProfileEdit";

const queryClient = new QueryClient();

// Wrapper component to access auth context
const AppRoutes = () => {
  const { currentUser } = useAuth();

  // Debug log to see what currentUser contains
  console.log('Current user in App:', currentUser);

  // Create safe user profile object with proper typing
  const safeUserProfile = currentUser?.profile ? {
    firstName: currentUser.profile.firstName,
    lastName: currentUser.profile.lastName,
    phone: currentUser.profile.phone,
    bio: currentUser.profile.bio,
    location: currentUser.profile.location,
    dateOfBirth: currentUser.profile.dateOfBirth,
    interests: currentUser.profile.interests,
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
            
          />
        } 
      />
      
      <Route path="/guide-dashboard" element={<GuideDashboard />} />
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
      <Route path="/tourism/nature" element={<NatureTourism />} />
      <Route path="/tourism/religious" element={<ReligiousTourism />} />
      <Route path="/tourism/cultural" element={<CulturalTourism />} />
      <Route path="/tourism/adventure" element={<AdventureTourism />} />
      <Route path="/tourism/heritage" element={<HeritageTourism />} />
      <Route path="/hidden-gems" element={<HiddenGems />} />
      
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