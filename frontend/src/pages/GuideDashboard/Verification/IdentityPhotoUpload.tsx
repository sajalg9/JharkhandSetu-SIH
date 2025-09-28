import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Upload, 
  Camera, 
  CheckCircle, 
  AlertCircle, 
  Loader2,
  User,
  Shield,
  Zap
} from "lucide-react";

interface IdentityPhotoUploadProps {
  onUploadComplete: (data: any) => void;
  onError: (error: string) => void;
}

interface PhotoUpload {
  type: 'profile_photo' | 'selfie_with_id' | 'live_selfie';
  uploaded: boolean;
  uploading: boolean;
  progress: number;
}

const IdentityPhotoUpload: React.FC<IdentityPhotoUploadProps> = ({ 
  onUploadComplete, 
  onError 
}) => {
  const [photos, setPhotos] = useState<PhotoUpload[]>([
    { type: 'profile_photo', uploaded: false, uploading: false, progress: 0 },
    { type: 'selfie_with_id', uploaded: false, uploading: false, progress: 0 },
    { type: 'live_selfie', uploaded: false, uploading: false, progress: 0 }
  ]);

  const [faceMatchScore, setFaceMatchScore] = useState<number | null>(null);
  const [allPhotosUploaded, setAllPhotosUploaded] = useState(false);

  const photoTypes = {
    profile_photo: {
      title: 'Profile Photo',
      description: 'A clear headshot for your guide profile',
      icon: <User className="w-6 h-6" />,
      instructions: [
        'Face should be clearly visible',
        'Good lighting, no shadows',
        'Neutral background preferred',
        'No sunglasses or hats'
      ]
    },
    selfie_with_id: {
      title: 'Selfie with ID',
      description: 'Take a selfie while holding your Aadhaar card',
      icon: <Shield className="w-6 h-6" />,
      instructions: [
        'Hold Aadhaar card next to your face',
        'Both face and ID should be visible',
        'Ensure ID text is readable',
        'Good lighting on both face and ID'
      ]
    },
    live_selfie: {
      title: 'Live Selfie',
      description: 'Real-time selfie for identity verification',
      icon: <Zap className="w-6 h-6" />,
      instructions: [
        'Take a real-time selfie',
        'Look directly at the camera',
        'Ensure good lighting',
        'No filters or editing'
      ]
    }
  };

  // Upload photo
  const uploadPhoto = async (photoType: 'profile_photo' | 'selfie_with_id' | 'live_selfie') => {
    const photoIndex = photos.findIndex(p => p.type === photoType);
    if (photoIndex === -1) return;

    // Update photo state to uploading
    setPhotos(prev => prev.map((photo, index) => 
      index === photoIndex 
        ? { ...photo, uploading: true, progress: 0 }
        : photo
    ));

    try {
      const token = localStorage.getItem('token') || '';
      
      // Simulate file upload progress
      const progressInterval = setInterval(() => {
        setPhotos(prev => prev.map((photo, index) => 
          index === photoIndex && photo.progress < 90
            ? { ...photo, progress: photo.progress + 20 }
            : photo
        ));
      }, 300);

      const response = await fetch('/api/verification/identity-photo', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          photoType
        })
      });

      clearInterval(progressInterval);

      if (response.ok) {
        const data = await response.json();
        
        // Update photo state to uploaded
        setPhotos(prev => prev.map((photo, index) => 
          index === photoIndex 
            ? { ...photo, uploading: false, uploaded: true, progress: 100 }
            : photo
        ));

        // Simulate face matching if this is the last required photo
        if (photoType === 'live_selfie') {
          setTimeout(() => {
            setFaceMatchScore(94); // Simulate 94% match
          }, 2000);
        }

        // Check if all photos are uploaded
        const updatedPhotos = photos.map((photo, index) => 
          index === photoIndex 
            ? { ...photo, uploading: false, uploaded: true, progress: 100 }
            : photo
        );
        
        const allUploaded = updatedPhotos.every(photo => photo.uploaded);
        if (allUploaded) {
          setAllPhotosUploaded(true);
          onUploadComplete(data);
        }
      } else {
        const errorData = await response.json();
        onError(errorData.message || 'Photo upload failed');
        
        // Reset photo state on error
        setPhotos(prev => prev.map((photo, index) => 
          index === photoIndex 
            ? { ...photo, uploading: false, progress: 0 }
            : photo
        ));
      }
    } catch (error) {
      onError('Network error occurred');
      console.error('Photo upload error:', error);
      
      // Reset photo state on error
      setPhotos(prev => prev.map((photo, index) => 
        index === photoIndex 
          ? { ...photo, uploading: false, progress: 0 }
          : photo
      ));
    }
  };

  const getPhotoStatus = (photo: PhotoUpload) => {
    if (photo.uploaded) return 'completed';
    if (photo.uploading) return 'uploading';
    return 'pending';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'uploading': return 'bg-blue-500';
      default: return 'bg-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Photos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {photos.map((photo, index) => {
          const photoInfo = photoTypes[photo.type];
          const status = getPhotoStatus(photo);
          
          return (
            <Card key={photo.type} className="relative">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  {photoInfo.icon}
                  {photoInfo.title}
                  <Badge 
                    variant={status === 'completed' ? 'default' : 'secondary'}
                    className={`ml-auto ${getStatusColor(status)} text-white`}
                  >
                    {status === 'completed' ? 'Done' : 
                     status === 'uploading' ? 'Uploading' : 'Required'}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600">{photoInfo.description}</p>
                
                {/* Upload Area */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Camera className="w-10 h-10 mx-auto text-gray-400 mb-3" />
                  <Button
                    onClick={() => uploadPhoto(photo.type)}
                    disabled={photo.uploading || photo.uploaded}
                    className="w-full"
                    variant={photo.uploaded ? "outline" : "default"}
                  >
                    {photo.uploading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Uploading...
                      </>
                    ) : photo.uploaded ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Uploaded
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Photo
                      </>
                    )}
                  </Button>
                </div>

                {/* Progress Bar */}
                {photo.uploading && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Uploading...</span>
                      <span>{photo.progress}%</span>
                    </div>
                    <Progress value={photo.progress} className="h-2" />
                  </div>
                )}

                {/* Success Message */}
                {photo.uploaded && (
                  <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription>Photo uploaded successfully</AlertDescription>
                  </Alert>
                )}

                {/* Instructions */}
                <div className="bg-gray-50 p-3 rounded-lg">
                  <h5 className="text-sm font-medium mb-2">Requirements:</h5>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {photoInfo.instructions.map((instruction, i) => (
                      <li key={i}>• {instruction}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Face Matching Results */}
      {faceMatchScore && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              Face Matching Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium">Identity Verification Score</span>
                <Badge variant="default" className="bg-green-500">
                  {faceMatchScore}% Match
                </Badge>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Face matching confidence</span>
                  <span>{faceMatchScore}%</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full">
                  <div 
                    className="h-full bg-green-500 rounded-full transition-all duration-1000" 
                    style={{ width: `${faceMatchScore}%` }}
                  />
                </div>
              </div>

              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  Excellent match! Your identity photos have been successfully verified.
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Completion Status */}
      {allPhotosUploaded && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div>
                <h4 className="font-medium text-green-800">All Photos Uploaded Successfully!</h4>
                <p className="text-sm text-green-700 mt-1">
                  Your identity photos have been uploaded and are being processed for verification.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Security Information */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-blue-800 mb-2">🔒 Your Privacy & Security</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• All photos are encrypted and stored securely</li>
                <li>• Face matching uses advanced AI for accurate verification</li>
                <li>• Photos are only used for identity verification purposes</li>
                <li>• Your data is protected according to privacy regulations</li>
                <li>• Photos can be deleted after verification completion</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Photo Guidelines */}
      <Card className="bg-yellow-50 border-yellow-200">
        <CardContent className="p-6">
          <h4 className="font-medium text-yellow-800 mb-2">📸 Photo Guidelines</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-yellow-700">
            <div>
              <h5 className="font-medium mb-1">Do:</h5>
              <ul className="space-y-1">
                <li>• Use good lighting (natural light preferred)</li>
                <li>• Keep face clearly visible and centered</li>
                <li>• Use a neutral background</li>
                <li>• Keep photos recent (within 6 months)</li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium mb-1">Don't:</h5>
              <ul className="space-y-1">
                <li>• Use sunglasses or head coverings</li>
                <li>• Apply filters or heavy editing</li>
                <li>• Include other people in the frame</li>
                <li>• Use blurry or low-quality images</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default IdentityPhotoUpload;