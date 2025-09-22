import React, { useEffect } from 'react';

interface ARViewerProps {
  modelUrl: string;
  title: string;
  description?: string;
  poster?: string;
  className?: string;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': any;
    }
  }
}

const ARViewer: React.FC<ARViewerProps> = ({ 
  modelUrl, 
  title, 
  description, 
  poster = "/placeholder-model.png",
  className = ""
}) => {
  useEffect(() => {
    // Load the model-viewer script if not already loaded
    if (!document.querySelector('script[src*="model-viewer"]')) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js';
      document.head.appendChild(script);
    }
  }, []);

  return (
    <div className={`bg-white rounded-lg shadow-lg overflow-hidden ${className}`}>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        {description && (
          <p className="text-gray-600 mb-4">{description}</p>
        )}
        
        <div className="relative">
          <model-viewer
            src={modelUrl}
            ar
            ar-modes="webxr scene-viewer quick-look"
            camera-controls
            tone-mapping="neutral"
            poster={poster}
            shadow-intensity="1"
            auto-rotate
            style={{
              width: '100%',
              height: '400px',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px'
            }}
          >
            <button 
              slot="ar-button"
              className="absolute bottom-4 right-4 bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg shadow-lg transition-colors duration-200 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              View in AR
            </button>
            
            <div className="progress-bar" slot="progress-bar">
              <div className="update-bar"></div>
            </div>
          </model-viewer>
        </div>
        
        <div className="mt-4 text-sm text-gray-500 space-y-1">
          <p className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Tap and drag to rotate the model
          </p>
          <p className="flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            Click "View in AR" to see it in your space
          </p>
          <p className="flex items-center gap-2">
            <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
            Works on mobile devices with AR support
          </p>
        </div>
      </div>
    </div>
  );
};

export default ARViewer;