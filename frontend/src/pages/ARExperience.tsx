import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Camera, Smartphone, Eye, X } from 'lucide-react';
import ARViewer from '../components/AR/ARViewer';
import WebARViewer from '../components/AR/WebARViewer';

const ARExperience: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [currentCityIndex, setCurrentCityIndex] = useState(0);
  const videoModalRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const nextCity = () => {
    setCurrentCityIndex((prev) => (prev + 1) % cityExperiences.length);
  };

  const prevCity = () => {
    setCurrentCityIndex((prev) => (prev - 1 + cityExperiences.length) % cityExperiences.length);
  };

  const goToCity = (index: number) => {
    setCurrentCityIndex(index);
  };

  const openVideoFullscreen = (videoUrl: string) => {
    setSelectedVideo(videoUrl);
  };

  // Auto-fullscreen when video modal opens
  useEffect(() => {
    if (selectedVideo && videoModalRef.current) {
      // Small delay to ensure modal is rendered
      const timer = setTimeout(() => {
        if (videoModalRef.current) {
          // Try to enter fullscreen
          if (videoModalRef.current.requestFullscreen) {
            videoModalRef.current.requestFullscreen().catch(console.error);
          } else if ((videoModalRef.current as any).mozRequestFullScreen) {
            (videoModalRef.current as any).mozRequestFullScreen().catch(console.error);
          } else if ((videoModalRef.current as any).webkitRequestFullscreen) {
            (videoModalRef.current as any).webkitRequestFullscreen().catch(console.error);
          } else if ((videoModalRef.current as any).msRequestFullscreen) {
            (videoModalRef.current as any).msRequestFullscreen().catch(console.error);
          }
        }
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [selectedVideo]);

  const cityExperiences = [
    {
      id: 1,
      name: "Netarhat",
      subtitle: "Queen of Chotanagpur",
      description: "Lose yourself in breathtaking landscapes of the misty hills of Netarhat, the 'Queen of Chotanagpur'. Experience stunning sunrises and sunsets in this pristine hill station surrounded by dense forests and cool climate.",
      videoUrl: "https://www.youtube.com/embed/aAYUoBpaXT0",
      gradient: "linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #4a90e2 100%)",
      image: "https://i.pinimg.com/736x/a1/13/67/a11367818e26a6ba5799d37077d2c18a.jpg",
      icon: ""
    },
    {
      id: 2,
      name: "Chandil Dam",
      subtitle: "Serene Water Paradise",
      description: "A magnificent water reservoir surrounded by rolling hills and lush greenery, offering breathtaking views and peaceful boat rides across crystal-clear waters in one of Jharkhand's most scenic locations.",
      videoUrl: "https://www.youtube.com/embed/81LD2PJrBmc",
      gradient: "linear-gradient(135deg, #0f4c75 0%, #3282b8 50%, #bbe1fa 100%)",
      image: "/chandil-thumb.webp",
      icon: ""
    },
    {
      id: 3,
      name: "Kiriburu",
      subtitle: "Mining Heritage Hub",
      description: "Explore the perfect blend of industrial heritage and natural beauty, where ancient mining traditions meet stunning mountain landscapes and vibrant tribal culture in the heart of Jharkhand's iron ore region.",
      videoUrl: "https://www.youtube.com/embed/pjOHHazNBss",
      gradient: "linear-gradient(135deg, #2d5016 0%, #3e6b1f 50%, #7cb342 100%)",
      image: "/kiriburu-thumb.webp",
      icon: ""
    },
    {
      id: 4,
      name: "Parasnath",
      subtitle: "Highest Peak of Jharkhand",
      description: "Standing tall as Jharkhand's highest peak, Parasnath offers spiritual tranquility with its sacred Jain temples and panoramic views. Journey through this significant center for Jainism and witness majestic mountain vistas.",
      videoUrl: "https://www.youtube.com/embed/kzgw0qjQRgw",
      gradient: "linear-gradient(135deg, #8b4513 0%, #cd853f 50%, #daa520 100%)",
      image: "/parasnath-thumb.webp",
      icon: ""
    },
    {
      id: 5,
      name: "Getalsud Dam",
      subtitle: "Engineering Marvel",
      description: "Witness the grandeur of modern engineering amidst natural beauty, where the massive dam structure creates perfect harmony between human achievement and nature's splendor in this breathtaking water conservation project.",
      videoUrl: "https://www.youtube.com/embed/6NJJMH2k9LE",
      gradient: "linear-gradient(135deg, #483d8b 0%, #6a5acd 50%, #9370db 100%)",
      image: "/getalsud-thumb.webp",
      icon: ""
    }
  ];

  const arExperiences = [
    {
      id: 1,
      title: "Your Custom AR Project",
      description: "Experience this amazing 3D model in augmented reality. This is your custom WebAR project integrated into the Jharkhand Setu platform.",
      webARUrl: "https://mywebar.com/p/Project_2_u8mtydj6i3",
      type: "webAR",
      featured: true
    },
    {
      id: 2,
      title: "Jharkhand Tribal Heritage",
      description: "Explore traditional tribal architecture and cultural elements of Jharkhand in stunning 3D detail.",
      modelUrl: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
      type: "model",
      featured: false
    },
    {
      id: 3,
      title: "Ranchi Hill Station",
      description: "Take a virtual tour of the scenic Ranchi hills and experience the natural beauty in AR.",
      modelUrl: "https://modelviewer.dev/shared-assets/models/shishkebab.glb",
      type: "model",
      featured: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-tertiary/5">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 py-16">
          {/* Back Button */}
          <div className="mb-6">
            <Link
              to="/"
              className="inline-flex items-center text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </div>

          <div className="text-center">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-semibold mb-6 border border-white/30">
              🚀 Next-Gen Tourism Technology
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-white/80 bg-clip-text">
              AR / VR Experience Center
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto leading-relaxed text-white/90">
              Immerse yourself in Jharkhand's rich heritage through cutting-edge Augmented and Virtual Reality technology. 
              View 3D models, explore cultural artifacts, and experience landmarks right in your space.
            </p>
            
            {/* Feature Highlights */}
            <div className="flex flex-wrap justify-center gap-8 text-base">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Smartphone className="w-5 h-5" />
                <span className="font-medium">Mobile AR/VR Support</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Camera className="w-5 h-5" />
                <span className="font-medium">3D Interactive Models</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Eye className="w-5 h-5" />
                <span className="font-medium">Real-time Rendering</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Immersive City Experience Section */}
        <div className="mb-20 relative">
          {/* City Slider */}
          <div className="relative h-screen overflow-hidden">
            <div 
              className="flex transition-transform duration-700 ease-in-out h-full"
              style={{ transform: `translateX(-${currentCityIndex * 100}%)` }}
            >
              {cityExperiences.map((city, index) => (
                <div 
                  key={city.id}
                  className="w-full h-full flex-shrink-0 relative bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: city.id === 1 
                      ? `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('/netarhat-bg.jpg')`
                      : city.id === 2
                      ? `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('/chandil-bg.jpg')`
                      : city.id === 3
                      ? `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('/kiriburu-bg.jpg')`
                      : city.id === 4
                      ? `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('/parasnath-bg.jpg')`
                      : city.id === 5
                      ? `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('/getalsud-bg.jpg')`
                      : `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), ${city.gradient}`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                  }}
                >
                  {/* Hero Content */}
                  <div className="h-full flex items-center justify-between px-16">
                    {/* Left Content */}
                    <div className="text-white max-w-2xl">
                      <div className="mb-6">
                        <h1 className="text-6xl font-light mb-2 text-white">Virtual Jharkhand</h1>
                        <p className="text-xl opacity-90">An Immersive 360° Journey</p>
                      </div>
                      
                      <div className="mb-8">
                        <h2 className="text-7xl font-bold mb-4">{city.name}</h2>
                        <p className="text-lg leading-relaxed max-w-lg opacity-95">
                          {city.description}
                        </p>
                      </div>

                      <button 
                        onClick={() => city.videoUrl && openVideoFullscreen(city.videoUrl)}
                        className="group inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25"
                      >
                        <div className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center">
                          <div className="w-0 h-0 border-l-[6px] border-l-white border-y-[3px] border-y-transparent ml-0.5"></div>
                        </div>
                        Experience VR
                      </button>
                    </div>

                    {/* Right Content - VR Preview */}
                    <div className="relative">
                      <div 
                        className="w-96 h-64 bg-black/20 backdrop-blur-sm rounded-3xl border border-white/20 overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 cursor-pointer hover:scale-105"
                        onClick={() => city.videoUrl && openVideoFullscreen(city.videoUrl)}
                      >
                        {/* Background Image */}
                        <div 
                          className="absolute inset-0 bg-cover bg-center"
                          style={{
                            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('${city.image}')`
                          }}
                        />
                        
                        <div className="absolute inset-4 bg-gradient-to-br from-white/10 to-transparent rounded-2xl">
                          <div className="p-6 h-full flex flex-col justify-between relative z-10">
                            <div className="text-white text-right">
                              <div className="text-3xl mb-2">{city.icon}</div>
                            </div>
                            <div className="text-white">
                              <h3 className="text-2xl font-bold">{city.name}</h3>
                              <p className="text-sm opacity-75">{city.subtitle}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="absolute bottom-12 right-16 flex gap-4 z-10">
              <button 
                onClick={prevCity}
                className="w-12 h-12 bg-black/30 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={nextCity}
                className="w-12 h-12 bg-black/30 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* AR Experiences */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              🌟 AR Experiences
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {/* Temple AR */}
            <div className="bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Temple
              </h3>
              
              <WebARViewer
                webARUrl="https://mywebar.com/p/Project_2_u8mtydj6i3"
                title="Temple Experience"
                description="Explore sacred temples in AR"
                thumbnail="/qr-code.png"
                className="border-2 border-primary/20 shadow-lg hover:shadow-xl transition-all duration-300"
              />
            </div>

            {/* Fort AR */}
            <div className="bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Fort
              </h3>
              
              <WebARViewer
                webARUrl="https://mywebar.com/p/Project_3_z7lr8wif3d"
                title="Fort Experience"
                description="Discover historic forts in AR"
                thumbnail="/fort-qr.png"
                className="border-2 border-secondary/20 shadow-lg hover:shadow-xl transition-all duration-300"
              />
            </div>

            {/* Waterfall AR */}
            <div className="bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Waterfall
              </h3>
              
              <WebARViewer
                webARUrl="https://mywebar.com/p/Project_4_z185hlcwx"
                title="Waterfall Experience"
                description="Experience waterfalls in AR"
                thumbnail="/waterfall-qr.png"
                className="border-2 border-tertiary/20 shadow-lg hover:shadow-xl transition-all duration-300"
              />
            </div>
          </div>
        </div>

        {/* How to Use AR Guide */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <h3 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
            How to Use AR Features
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary">1</span>
              </div>
              <h4 className="font-semibold mb-3 text-lg">Select Experience</h4>
              <p className="text-gray-600">Choose from our collection of AR experiences or try the featured WebAR project</p>
            </div>
            
            <div className="text-center">
              <div className="bg-secondary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-secondary">2</span>
              </div>
              <h4 className="font-semibold mb-3 text-lg">Launch AR</h4>
              <p className="text-gray-600">Click "View in AR" or "Launch WebAR" to activate the augmented reality experience</p>
            </div>
            
            <div className="text-center">
              <div className="bg-tertiary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-tertiary">3</span>
              </div>
              <h4 className="font-semibold mb-3 text-lg">Explore & Interact</h4>
              <p className="text-gray-600">Move your device to place models in your space and interact with the 3D content</p>
            </div>
          </div>
        </div>

        {/* Device Compatibility */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            Device Compatibility
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <Smartphone className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Mobile Devices</h4>
                <p className="text-gray-600 mb-2">iOS 12+ (Safari) and Android 8+ (Chrome)</p>
                <p className="text-sm text-green-600">✓ Recommended for best AR experience</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Camera className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Desktop/Laptop</h4>
                <p className="text-gray-600 mb-2">Chrome, Firefox, Safari, Edge (latest versions)</p>
                <p className="text-sm text-blue-600">✓ 3D model viewing without AR placement</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div 
          ref={videoModalRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
        >
          <div className="relative w-full h-full">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10 bg-black/50 rounded-full p-2"
            >
              <X className="w-6 h-6" />
            </button>
            <iframe
              ref={iframeRef}
              src={`${selectedVideo}?autoplay=1&controls=1&modestbranding=1&rel=0`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              title="City Experience Video"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ARExperience;