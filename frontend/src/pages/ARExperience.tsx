import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Camera, Smartphone, Eye } from 'lucide-react';
import ARViewer from '../components/AR/ARViewer';
import WebARViewer from '../components/AR/WebARViewer';

const ARExperience: React.FC = () => {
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
              AR Experience Center
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto leading-relaxed text-white/90">
              Immerse yourself in Jharkhand's rich heritage through cutting-edge Augmented Reality technology. 
              View 3D models, explore cultural artifacts, and experience landmarks right in your space.
            </p>
            
            {/* Feature Highlights */}
            <div className="flex flex-wrap justify-center gap-8 text-base">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <Smartphone className="w-5 h-5" />
                <span className="font-medium">Mobile AR Support</span>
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
    </div>
  );
};

export default ARExperience;