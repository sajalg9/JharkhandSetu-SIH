import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Upload, 
  FileText, 
  Camera, 
  Shield,
  User,
  CreditCard,
  Award,
  Phone
} from "lucide-react";
import AadhaarUpload from './AadhaarUpload';
import PANUpload from './PANUpload';
import IdentityPhotoUpload from './IdentityPhotoUpload';
import EmergencyContactForm from './EmergencyContactForm.tsx';
import VerificationStatus from './VerificationStatus.tsx';

interface VerificationStep {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  required: boolean;
}

interface VerificationWizardProps {
  userId: string;
  onStatusChange?: (status: string) => void;
}

const VerificationWizard: React.FC<VerificationWizardProps> = ({ 
  userId, 
  onStatusChange 
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [verificationData, setVerificationData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [overallProgress, setOverallProgress] = useState(0);

  const steps: VerificationStep[] = [
    {
      id: 'aadhaar',
      title: 'Aadhaar Verification',
      description: 'Upload your Aadhaar card for identity verification',
      icon: <CreditCard className="w-6 h-6" />,
      status: 'pending',
      required: true
    },
    {
      id: 'pan',
      title: 'PAN Card Verification',
      description: 'Upload your PAN card for tax verification',
      icon: <FileText className="w-6 h-6" />,
      status: 'pending',
      required: false
    },
    {
      id: 'identity_photos',
      title: 'Identity Photos',
      description: 'Upload profile photo and selfie with ID',
      icon: <Camera className="w-6 h-6" />,
      status: 'pending',
      required: true
    },
    {
      id: 'emergency_contact',
      title: 'Emergency Contact',
      description: 'Provide emergency contact information',
      icon: <Phone className="w-6 h-6" />,
      status: 'pending',
      required: true
    },
    {
      id: 'review',
      title: 'Review & Submit',
      description: 'Review all information and submit for approval',
      icon: <Shield className="w-6 h-6" />,
      status: 'pending',
      required: true
    }
  ];

  // Start verification process
  const startVerification = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token') || '';
      const response = await fetch('/api/verification/start', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setVerificationData(data);
        updateProgress();
        onStatusChange?.(data.data.verificationStatus);
      }
    } catch (error) {
      console.error('Error starting verification:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch verification status
  const fetchVerificationStatus = async () => {
    try {
      const token = localStorage.getItem('token') || '';
      const response = await fetch('/api/verification/status', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setVerificationData(data);
        updateProgress();
      }
    } catch (error) {
      console.error('Error fetching verification status:', error);
    }
  };

  // Update progress based on verification data
  const updateProgress = () => {
    if (!verificationData?.data) return;

    const { data } = verificationData;
    let completedSteps = 0;
    const totalSteps = steps.length;

    // Check Aadhaar completion
    if (data.aadhaar?.isVerified) completedSteps++;
    
    // Check PAN completion
    if (data.pan?.isVerified) completedSteps++;
    
    // Check identity photos completion
    if (data.identityPhotos > 0) completedSteps++;
    
    // Check emergency contact (would need to add this to backend)
    // if (data.emergencyContact?.isVerified) completedSteps++;
    
    // Check overall verification
    if (data.isVerified) completedSteps = totalSteps;

    const progress = (completedSteps / totalSteps) * 100;
    setOverallProgress(progress);
  };

  // Initialize verification on component mount
  useEffect(() => {
    fetchVerificationStatus();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in_progress': return 'bg-blue-500';
      case 'failed': return 'bg-red-500';
      default: return 'bg-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in_progress': return <Clock className="w-5 h-5 text-blue-500" />;
      case 'failed': return <AlertCircle className="w-5 h-5 text-red-500" />;
      default: return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const renderStepContent = () => {
    const step = steps[currentStep];
    
    switch (step.id) {
      case 'aadhaar':
        return (
          <AadhaarUpload
            onUploadComplete={(data) => {
              fetchVerificationStatus();
              setCurrentStep(currentStep + 1);
            }}
            onError={(error) => console.error('Aadhaar upload error:', error)}
          />
        );
      case 'pan':
        return (
          <PANUpload
            onUploadComplete={(data) => {
              fetchVerificationStatus();
              setCurrentStep(currentStep + 1);
            }}
            onError={(error) => console.error('PAN upload error:', error)}
          />
        );
      case 'identity_photos':
        return (
          <IdentityPhotoUpload
            onUploadComplete={(data) => {
              fetchVerificationStatus();
              setCurrentStep(currentStep + 1);
            }}
            onError={(error) => console.error('Photo upload error:', error)}
          />
        );
      case 'emergency_contact':
        return (
          <EmergencyContactForm
            onSaveComplete={(data) => {
              fetchVerificationStatus();
              setCurrentStep(currentStep + 1);
            }}
            onError={(error) => console.error('Emergency contact error:', error)}
          />
        );
      case 'review':
        return (
          <VerificationStatus
            verificationData={verificationData}
            onSubmitForReview={() => {
              // Handle final submission
              fetchVerificationStatus();
            }}
          />
        );
      default:
        return <div>Unknown step</div>;
    }
  };

  if (!verificationData) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            Guide Verification
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-12">
          <div className="mb-6">
            <User className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Start Your Verification Process</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Complete the verification process to become a certified guide on Jharkhand Setu. 
              This helps build trust with tourists and improves your profile visibility.
            </p>
          </div>
          
          <Button 
            onClick={startVerification}
            disabled={isLoading}
            size="lg"
            className="min-w-[200px]"
          >
            {isLoading ? 'Starting...' : 'Start Verification'}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Progress Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              Guide Verification Process
            </CardTitle>
            <Badge variant="outline" className="text-sm">
              Step {currentStep + 1} of {steps.length}
            </Badge>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span>{Math.round(overallProgress)}%</span>
            </div>
            <Progress value={overallProgress} className="h-2" />
          </div>
        </CardHeader>
      </Card>

      {/* Steps Overview */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex flex-col items-center p-4 rounded-lg border-2 transition-all cursor-pointer ${
                  index === currentStep
                    ? 'border-primary bg-primary/5'
                    : index < currentStep
                    ? 'border-green-200 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setCurrentStep(index)}
              >
                <div className={`p-3 rounded-full mb-2 ${
                  index === currentStep
                    ? 'bg-primary text-white'
                    : index < currentStep
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-400'
                }`}>
                  {step.icon}
                </div>
                <h4 className="font-medium text-sm text-center">{step.title}</h4>
                <p className="text-xs text-gray-500 text-center mt-1">{step.description}</p>
                {step.required && (
                  <Badge variant="secondary" className="mt-2 text-xs">Required</Badge>
                )}
                <div className="mt-2">
                  {getStatusIcon(step.status)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Current Step Content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {steps[currentStep].icon}
            {steps[currentStep].title}
          </CardTitle>
          <p className="text-gray-600">{steps[currentStep].description}</p>
        </CardHeader>
        <CardContent>
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation */}
      <Card>
        <CardContent className="p-4">
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              Previous Step
            </Button>
            <Button
              onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
              disabled={currentStep === steps.length - 1}
            >
              Next Step
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VerificationWizard;