import React from 'react';

interface WebARViewerProps {
  webARUrl: string;
  title: string;
  description?: string;
  thumbnail?: string;
  className?: string;
}

const WebARViewer: React.FC<WebARViewerProps> = ({
  webARUrl,
  title,
  description,
  thumbnail,
  className = ""
}) => {
  const openWebAR = () => {
    window.open(webARUrl, '_blank');
  };

  return (
    <div className={`bg-white rounded-lg shadow-lg overflow-hidden ${className}`}>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        {description && (
          <p className="text-gray-600 mb-4">{description}</p>
        )}
        
        <div className="relative">
          {thumbnail ? (
            <img 
              src={thumbnail} 
              alt={title}
              className="w-full h-64 object-cover rounded-lg mb-4"
            />
          ) : (
            <div className="w-full h-64 bg-gradient-to-br from-blue-400 to-purple-600 rounded-lg mb-4 flex items-center justify-center">
              <div className="text-center text-white">
                <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <p className="text-lg font-semibold">AR Experience</p>
              </div>
            </div>
          )}
          
          <button
            onClick={openWebAR}
            className="w-full bg-primary hover:bg-primary/90 text-white py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 font-semibold"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Launch WebAR Experience
          </button>
        </div>
        
        <div className="mt-4 text-sm text-gray-500 space-y-1">
          <p className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Opens in a new tab for best experience
          </p>
          <p className="flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            Compatible with mobile devices
          </p>
          <p className="flex items-center gap-2">
            <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
            Interactive 3D model with AR capabilities
          </p>
        </div>
      </div>
    </div>
  );
};

export default WebARViewer;