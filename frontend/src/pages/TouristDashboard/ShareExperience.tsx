import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Camera, MapPin, Star } from 'lucide-react';

const ShareExperience = () => {
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    rating: 0,
    description: '',
    tags: ''
  });

  const [errors, setErrors] = useState({
    title: '',
    location: '',
    rating: '',
    description: '',
    tags: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Reset errors
    setErrors({
      title: '',
      location: '',
      rating: '',
      description: '',
      tags: ''
    });
    
    let hasErrors = false;
    const newErrors = {
      title: '',
      location: '',
      rating: '',
      description: '',
      tags: ''
    };
    
    // Validation
    if (!formData.title.trim()) {
      newErrors.title = 'Please enter an experience title';
      hasErrors = true;
    }
    
    if (!formData.location.trim()) {
      newErrors.location = 'Please enter a location';
      hasErrors = true;
    }
    
    if (formData.rating === 0) {
      newErrors.rating = 'Please select a rating';
      hasErrors = true;
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Please describe your experience';
      hasErrors = true;
    }
    
    if (!formData.tags.trim()) {
      newErrors.tags = 'Please add at least one tag';
      hasErrors = true;
    }
    
    if (hasErrors) {
      setErrors(newErrors);
      return;
    }
    
    console.log('Sharing experience:', formData);
    // Add your form submission logic here
    alert('Experience shared successfully!');
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Share Experience</h1>
        <p className="text-gray-600 mb-6">Share your travel memories with the community</p>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Experience Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.title ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Give your experience a catchy title..."
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">{errors.title}</p>
              )}
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className={`w-full pl-10 pr-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.location ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Where did this happen?"
                />
              </div>
              {errors.location && (
                <p className="mt-1 text-sm text-red-600">{errors.location}</p>
              )}
            </div>

            {/* Rating */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Overall Rating *
              </label>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => handleInputChange('rating', star)}
                    className="p-1"
                  >
                    <Star 
                      className={`h-6 w-6 ${
                        star <= formData.rating 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-sm text-gray-600">
                  {formData.rating > 0 ? `${formData.rating}/5` : 'Select rating'}
                </span>
              </div>
              {errors.rating && (
                <p className="mt-1 text-sm text-red-600">{errors.rating}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Experience *
              </label>
              <textarea
                required
                rows={5}
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.description ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Describe your experience in detail. What made it special? What would you recommend to others?"
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description}</p>
              )}
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags (comma separated) *
              </label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => handleInputChange('tags', e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.tags ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="e.g., adventure, family-friendly, budget-travel"
              />
              {errors.tags && (
                <p className="mt-1 text-sm text-red-600">{errors.tags}</p>
              )}
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Add Photos
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
                <Camera className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-600">
                  Drag and drop photos here, or click to select
                </p>
                <input 
                  type="file" 
                  multiple 
                  accept="image/*" 
                  className="hidden" 
                  id="photo-upload"
                  onChange={(e) => {
                    const files = e.target.files;
                    if (files) {
                      console.log('Selected files:', Array.from(files));
                      alert(`Selected ${files.length} photo(s)`);
                      // Handle file upload logic here
                    }
                  }}
                />
                <Button 
                  type="button" 
                  variant="outline" 
                  className="mt-2"
                  onClick={() => document.getElementById('photo-upload')?.click()}
                >
                  Choose Photos
                </Button>
              </div>
            </div>

            {/* Submit Button */}
            <Button 
              type="button" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
              onClick={handleSubmit}
            >
              Share Experience
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareExperience;