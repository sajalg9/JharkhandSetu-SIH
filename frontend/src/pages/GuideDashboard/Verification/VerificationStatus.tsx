import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Shield,
  CreditCard,
  FileText,
  Camera,
  Phone,
  User,
  Calendar,
  MapPin
} from "lucide-react";

interface VerificationStatusProps {
  verificationData: any;
  onSubmitForReview: () => void;
}

const VerificationStatus: React.FC<VerificationStatusProps> = ({ 
  verificationData, 
  onSubmitForReview 
}) => {
  if (!verificationData?.data) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-gray-600">Loading verification status...</p>
        </CardContent>
      </Card>
    );
  }

  const { data } = verificationData;
  
  // Calculate completion percentage
  const getCompletionPercentage = () => {
    let completed = 0;
    let total = 5; // Total verification steps
    
    if (data.aadhaar?.isVerified) completed++;
    if (data.pan?.isVerified) completed++;
    if (data.identityPhotos > 0) completed++;
    // Add emergency contact and other checks as needed
    
    return (completed / total) * 100;
  };

  const completionPercentage = getCompletionPercentage();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'rejected':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800 border-green-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const verificationItems = [
    {
      id: 'aadhaar',
      title: 'Aadhaar Card Verification',
      icon: <CreditCard className="w-5 h-5" />,
      status: data.aadhaar?.status || 'not_submitted',
      isVerified: data.aadhaar?.isVerified || false,
      details: data.aadhaar ? {
        number: data.aadhaar.number ? `****-****-${data.aadhaar.number.slice(-4)}` : '',
        documentsCount: data.aadhaar.documentsCount || 0
      } : null
    },
    {
      id: 'pan',
      title: 'PAN Card Verification',
      icon: <FileText className="w-5 h-5" />,
      status: data.pan?.status || 'not_submitted',
      isVerified: data.pan?.isVerified || false,
      details: data.pan ? {
        number: data.pan.number ? `${data.pan.number.slice(0, 3)}****${data.pan.number.slice(-1)}` : ''
      } : null
    },
    {
      id: 'photos',
      title: 'Identity Photos',
      icon: <Camera className="w-5 h-5" />,
      status: data.identityPhotos > 0 ? 'verified' : 'not_submitted',
      isVerified: data.identityPhotos > 0,
      details: {
        count: data.identityPhotos || 0
      }
    },
    {
      id: 'emergency',
      title: 'Emergency Contact',
      icon: <Phone className="w-5 h-5" />,
      status: 'not_submitted', // This would come from backend
      isVerified: false,
      details: null
    }
  ];

  return (
    <div className="space-y-6">
      {/* Overall Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            Verification Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">
                {data.isVerified ? 'Verification Complete' : 'Verification in Progress'}
              </h3>
              <p className="text-gray-600">
                {data.isVerified 
                  ? 'Your guide profile is fully verified' 
                  : `${Math.round(completionPercentage)}% complete`
                }
              </p>
            </div>
            <Badge className={getStatusColor(data.overallStatus || 'not_started')}>
              {data.overallStatus?.replace('_', ' ').toUpperCase() || 'NOT STARTED'}
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Verification Progress</span>
              <span>{Math.round(completionPercentage)}%</span>
            </div>
            <Progress value={completionPercentage} className="h-3" />
          </div>
        </CardContent>
      </Card>

      {/* Verification Items */}
      <div className="grid gap-4">
        {verificationItems.map((item) => (
          <Card key={item.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    item.isVerified ? 'bg-green-100' : 'bg-gray-100'
                  }`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-medium">{item.title}</h4>
                    {item.details && (
                      <div className="text-sm text-gray-600 mt-1">
                        {item.id === 'aadhaar' && item.details.number && (
                          <span>Aadhaar: {item.details.number}</span>
                        )}
                        {item.id === 'pan' && item.details.number && (
                          <span>PAN: {item.details.number}</span>
                        )}
                        {item.id === 'photos' && (
                          <span>{item.details.count} photos uploaded</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {getStatusIcon(item.status)}
                  <Badge 
                    variant="outline" 
                    className={getStatusColor(item.status)}
                  >
                    {item.isVerified ? 'Verified' : item.status.replace('_', ' ')}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Admin Review Status */}
      {data.adminReview && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Admin Review
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">Review Status</span>
              <Badge className={getStatusColor(data.adminReview.status)}>
                {data.adminReview.status.replace('_', ' ').toUpperCase()}
              </Badge>
            </div>
            
            {data.adminReview.reviewDate && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                Reviewed on {new Date(data.adminReview.reviewDate).toLocaleDateString()}
              </div>
            )}
            
            {data.adminReview.comments && (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Admin Comments:</strong> {data.adminReview.comments}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      )}

      {/* Submit for Review */}
      {!data.isVerified && completionPercentage >= 60 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">
                Ready for Review?
              </h3>
              <p className="text-blue-700 mb-4">
                You've completed most of the verification steps. Submit your application for admin review.
              </p>
              <Button onClick={onSubmitForReview} size="lg">
                <Shield className="w-4 h-4 mr-2" />
                Submit for Admin Review
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Verification Benefits */}
      <Card className="bg-green-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Verification Benefits</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-green-700">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Higher visibility in search results</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Build trust with potential tourists</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Access to premium features</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Priority customer support</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Verified badge on profile</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Higher booking conversion rates</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Steps */}
      {!data.isVerified && (
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-6">
            <h4 className="font-medium text-yellow-800 mb-2">📋 Next Steps</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              {!data.aadhaar?.isVerified && (
                <li>• Complete Aadhaar card verification</li>
              )}
              {!data.pan?.isVerified && (
                <li>• Upload and verify PAN card</li>
              )}
              {data.identityPhotos === 0 && (
                <li>• Upload identity photos</li>
              )}
              <li>• Add emergency contact information</li>
              <li>• Wait for admin review after submission</li>
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default VerificationStatus;