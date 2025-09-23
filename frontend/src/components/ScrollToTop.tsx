import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Multiple scroll attempts to ensure it works in all scenarios
    const scrollToTop = () => {
      // Method 1: Modern scroll with instant behavior
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
      });
      
      // Method 2: Direct property setting
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      
      // Method 3: Legacy method
      window.scrollTo(0, 0);
    };

    // Immediate scroll
    scrollToTop();
    
    // Delayed scroll to handle async operations
    const timeoutId = setTimeout(scrollToTop, 0);
    const timeoutId2 = setTimeout(scrollToTop, 100);
    
    return () => {
      clearTimeout(timeoutId);
      clearTimeout(timeoutId2);
    };
  }, [pathname]);

  return null;
};

export default ScrollToTop;