import React, { useState } from 'react';

const UploadTest = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
    setError(null);
  };

  const testUpload = async () => {
    if (!file) {
      setError('Please select a file first');
      return;
    }

    setUploading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('document', file);
      formData.append('aadhaarNumber', '123456789012');
      formData.append('documentType', 'front');

      // Get token from localStorage (assuming user is logged in)
      const token = localStorage.getItem('token');
      
      const response = await fetch('/api/files/upload/aadhaar', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (response.ok) {
        setResult(data);
        console.log('✅ Upload successful:', data);
      } else {
        setError(data.message || 'Upload failed');
        console.error('❌ Upload failed:', data);
      }
    } catch (err) {
      setError(err.message);
      console.error('❌ Upload error:', err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">🧪 Cloudinary Upload Test</h2>
      
      {/* File Input */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Image File (JPG, PNG, PDF)
        </label>
        <input
          type="file"
          accept="image/*,.pdf"
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
      </div>

      {/* Upload Button */}
      <button
        onClick={testUpload}
        disabled={!file || uploading}
        className={`w-full py-3 px-4 rounded-md font-medium ${
          !file || uploading
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        {uploading ? '⏳ Uploading...' : '🚀 Test Upload to Cloudinary'}
      </button>

      {/* Results */}
      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-md">
          <h3 className="text-lg font-medium text-red-800 mb-2">❌ Upload Failed</h3>
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {result && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-md">
          <h3 className="text-lg font-medium text-green-800 mb-2">✅ Upload Successful!</h3>
          
          <div className="space-y-3">
            <div>
              <strong className="text-gray-700">Cloudinary URL:</strong>
              <a 
                href={result.data.documentUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block text-blue-600 hover:text-blue-800 underline break-all"
              >
                {result.data.documentUrl}
              </a>
            </div>
            
            <div>
              <strong className="text-gray-700">Document Type:</strong>
              <span className="ml-2 text-gray-600">{result.data.documentType}</span>
            </div>
            
            <div>
              <strong className="text-gray-700">Upload Date:</strong>
              <span className="ml-2 text-gray-600">
                {new Date(result.data.uploadDate).toLocaleString()}
              </span>
            </div>
            
            <div>
              <strong className="text-gray-700">Total Documents:</strong>
              <span className="ml-2 text-gray-600">{result.data.totalDocuments}</span>
            </div>
          </div>

          {/* Image Preview */}
          {result.data.documentUrl && result.data.documentUrl.includes('image') && (
            <div className="mt-4">
              <strong className="text-gray-700">Preview:</strong>
              <img 
                src={result.data.documentUrl} 
                alt="Uploaded document"
                className="mt-2 max-w-full h-auto border border-gray-300 rounded-md"
                style={{ maxHeight: '300px' }}
              />
            </div>
          )}
        </div>
      )}

      {/* Instructions */}
      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-md">
        <h4 className="font-medium text-blue-800 mb-2">📋 How to Verify Upload:</h4>
        <ol className="list-decimal list-inside text-blue-700 space-y-1">
          <li>Upload a test image using the form above</li>
          <li>Check the console logs in your browser's developer tools</li>
          <li>Visit your <a href="https://console.cloudinary.com" target="_blank" rel="noopener noreferrer" className="underline">Cloudinary Dashboard</a></li>
          <li>Go to Media Library → Look for "jharkhand-setu/verification/aadhaar/" folder</li>
          <li>Click on the uploaded image to see details</li>
        </ol>
      </div>
    </div>
  );
};

export default UploadTest;