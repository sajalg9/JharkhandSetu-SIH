import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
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
import TouristDashboard from "./pages/TouristDashboard";
import GuideDashboard from "./pages/GuideDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ProfileEdit from "./pages/ProfileEdit";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin/signup" element={<AdminSignup />} />
            <Route path="/tourist-dashboard" element={<TouristDashboard />} />
            <Route path="/guide-dashboard" element={<GuideDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/profile/edit" element={<ProfileEdit />} />
            <Route path="/tourism/nature" element={<NatureTourism />} />
            <Route path="/tourism/religious" element={<ReligiousTourism />} />
            <Route path="/tourism/cultural" element={<CulturalTourism />} />
            <Route path="/tourism/adventure" element={<AdventureTourism />} />
            <Route path="/tourism/heritage" element={<HeritageTourism />} />
            <Route path="/hidden-gems" element={<HiddenGems />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
