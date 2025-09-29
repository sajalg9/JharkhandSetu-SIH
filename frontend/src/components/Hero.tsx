import { Button } from "@/components/ui/button";
import { MapPin, Search, Users, Star, Menu, X, LogIn, UserPlus } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import UserProfileDropdown from "./UserProfileDropdown";
import heroImage from "@/assets/jharkhand-hero.jpg";

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Get the element's position and subtract navbar height
      const elementPosition = element.offsetTop;
      const offset = 80; // navbar height
      
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // If already on home page, just scroll to top
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Navigate to home page and scroll to top
      navigate('/');
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 z-20 w-full backdrop-blur-md bg-white/10 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo and Title */}
            <Link 
              to="/" 
              className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-200"
              onClick={handleLogoClick}
            >
              <div className=" rounded-lg flex items-center justify-center">
  <img 
    src="https://tourism.jharkhand.gov.in/app-assets/image/newlogo.png" 
    alt="Jharkhand Tourism Logo"
    className=" h-10 object-contain"
  />
</div>
              <div>
                <h1 className="text-xl font-bold text-black">Jharkhand Setu</h1>
                <p className="text-xs text-black/80">Connecting Hearts, Exploring Heritage</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('destinations')}
                className="text-black/90 hover:text-white  transition-colors duration-200 font-medium"
              >
                Explore
              </button>
              <button 
                onClick={() => scrollToSection('features')}
                className="text-black/90 hover:text-white transition-colors duration-200 font-medium"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('cultural-experiences')}
                className="text-black/90 hover:text-white transition-colors duration-200 font-medium"
              >
                Culture
              </button>
              <button 
                onClick={() => scrollToSection('marketplace')}
                className="text-black/90 hover:text-white transition-colors duration-200 font-medium"
              >
                Marketplace
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-black/90 hover:text-white transition-colors duration-200 font-medium"
              >
                About
              </button>
              <button 
                onClick={() => {
                  // Scroll to top immediately
                  window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: 'instant'
                  });
                  
                  navigate('/ar-experience');
                  
                  // Ensure scroll to top after navigation
                  setTimeout(() => {
                    window.scrollTo(0, 0);
                  }, 100);
                }}
                className="text-black/90 hover:text-white transition-colors duration-200 font-medium flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                AR/VR Experience
              </button>
            </div>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              {currentUser ? (
                <UserProfileDropdown />
              ) : (
                <>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                    asChild
                  >
                    <Link to="/login">
                      <LogIn className="w-4 h-4 mr-2" />
                      Login
                    </Link>
                  </Button>
                  <Button variant="hero" size="sm" asChild>
                    <Link to="/signup">
                      <UserPlus className="w-4 h-4 mr-2" />
                      Sign Up
                    </Link>
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden text-white p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white/95 backdrop-blur-md rounded-lg mt-2 mb-4 p-4 border border-white/20">
              <div className="flex flex-col space-y-3">
                <button 
                  onClick={() => scrollToSection('destinations')}
                  className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium text-left py-2"
                >
                  Explore
                </button>
                <button 
                  onClick={() => scrollToSection('features')}
                  className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium text-left py-2"
                >
                  Features
                </button>
                <button 
                  onClick={() => scrollToSection('cultural-experiences')}
                  className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium text-left py-2"
                >
                  Culture
                </button>
                <button 
                  onClick={() => scrollToSection('marketplace')}
                  className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium text-left py-2"
                >
                  Marketplace
                </button>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium text-left py-2"
                >
                  About
                </button>
                <button 
                  onClick={() => {
                    // Scroll to top immediately
                    window.scrollTo({
                      top: 0,
                      left: 0,
                      behavior: 'instant'
                    });
                    
                    setIsMenuOpen(false);
                    navigate('/ar-experience');
                    
                    // Ensure scroll to top after navigation
                    setTimeout(() => {
                      window.scrollTo(0, 0);
                    }, 100);
                  }}
                  className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium text-left py-2 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  AR/VR Experience
                </button>
                <div className="border-t border-gray-300 pt-3 mt-3">
                  {currentUser ? (
                    <div className="space-y-2">
                      <UserProfileDropdown />
                    </div>
                  ) : (
                    <div className="flex flex-col space-y-2">
                      <Button variant="outline" size="sm" className="w-full" asChild>
                        <Link to="/login">
                          <LogIn className="w-4 h-4 mr-2" />
                          Login
                        </Link>
                      </Button>
                      <Button variant="hero" size="sm" className="w-full" asChild>
                        <Link to="/signup">
                          <UserPlus className="w-4 h-4 mr-2" />
                          Sign Up
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Background Image with Overlay */}
     <div className="absolute inset-0 z-0">
  <video 
    src="https://assets.mixkit.co/active_storage/video_items/100408/1724196459/100408-video-720.mp4"
    autoPlay
    loop
    muted
    playsInline
    className="w-full h-full object-cover"
  />
  <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-secondary/70"></div>
</div>

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center">
        <div className="text-center px-4 max-w-6xl mx-auto">
          <div className="mb-6 flex justify-center items-center gap-2 text-primary-foreground/90">
            <MapPin className="w-5 h-5" />
            <span className="text-sm font-medium tracking-wider uppercase">Discover Jharkhand</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Discover the 
            <span className="bg-gradient-to-r from-accent to-tertiary bg-clip-text text-transparent"> Beauty</span> of
            <br />
            <span className="text-secondary">Jharkhand</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Explore 24 districts of natural landscapes, spiritual sanctuaries, art & culture, 
            and more with AI-powered experiences.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              variant="hero" 
              size="lg" 
              className="min-w-[200px]"
              onClick={() => scrollToSection('destinations')}
            >
              <Search className="w-5 h-5" />
              Plan Your Journey
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="min-w-[200px] bg-white/10 border-white/30 text-white hover:bg-white/20"
              onClick={() => scrollToSection('marketplace')}
            >
              <Users className="w-5 h-5" />
              Connect Locally
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-primary-foreground">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1">24</div>
              <div className="text-sm opacity-90">Districts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1">6</div>
              <div className="text-sm opacity-90">Tourism Types</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-1">200+</div>
              <div className="text-sm opacity-90">Tribal Villages</div>
            </div>
            <div className="text-center flex flex-col items-center">
              <div className="flex items-center gap-1 mb-1">
                <span className="text-2xl md:text-3xl font-bold">24/7</span>
              </div>
              <div className="text-sm opacity-90">Support</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
