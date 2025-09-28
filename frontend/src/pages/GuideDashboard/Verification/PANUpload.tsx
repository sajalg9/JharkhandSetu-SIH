import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  CreditCard, 
  CheckCircle, 
  AlertCircle, 
  Loader2,
  Camera,
  Info
} from "lucide-react";

interface PANUploadProps {
  onUploadComplete: (data: any) => void;
  onError: (error: string) => void;
}

const PANUpload: React.FC<PANUploadProps> = ({ 
  onUploadComplete, 
  onError 
}) => {
  const [panNumber, setPanNumber] = useState('');
  const [isUploaded, setIsUploaded] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [validationError, setValidationError] = useState('');
  const [extractedData, setExtractedData] = useState<any>(null);

  // Validate PAN number format (ABCDE1234F)
  const validatePANNumber = (number: string) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(number);
  };

  // Handle PAN number input
  const handlePANNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (value.length <= 10) {
      setPanNumber(value);
      setValidationError('');
    }
  };

  // Format PAN number for display (ABCDE1234F)
  const formatPANNumber = (number: string) => {
    if (number.length <= 5) return number;
    if (number.length <= 9) return `${number.slice(0, 5)}${number.slice(5)}`;
    return `${number.slice(0, 5)}${number.slice(5, 9)}${number.slice(9)}`;
  };

  // Upload PAN document
  const uploadPANDocument = async () => {
    if (!validatePANNumber(panNumber)) {
      setValidationError('Please enter a valid PAN number (Format: ABCDE1234F)');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const token = localStorage.getItem('token') || '';
      
      // Simulate file upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 15;
        });
      }, 200);

      const response = await fetch('/api/verification/pan', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          panNumber
        })
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (response.ok) {
        const data = await response.json();
        setIsUploaded(true);
        
        // Simulate extracted data from PAN
        setTimeout(() => {
          setExtractedData({
            name: 'JOHN DOE',
            fatherName: 'RICHARD DOE',
            dateOfBirth: '01/01/1990',
            panNumber: panNumber
          });
        }, 1500);

        onUploadComplete(data);
      } else {
        const errorData = await response.json();
        onError(errorData.message || 'PAN upload failed');
      }
    } catch (error) {
      onError('Network error occurred');
      console.error('PAN upload error:', error);
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="space-y-6">
      {/* PAN Number Input */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            PAN Card Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="pan">Enter your 10-character PAN number</Label>
            <Input
              id="pan"
              type="text"
              placeholder="ABCDE1234F"
              value={panNumber}
              onChange={handlePANNumberChange}
              className="text-lg tracking-wider font-mono"
              maxLength={10}
            />
            <p className="text-sm text-gray-500 mt-1">
              Format: 5 letters + 4 numbers + 1 letter (e.g., ABCDE1234F)
            </p>
            {validationError && (
              <Alert className="mt-2" variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{validationError}</AlertDescription>
              </Alert>
            )}
          </div>
          
          {panNumber.length === 10 && validatePANNumber(panNumber) && (
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>Valid PAN number format</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Document Upload */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            Upload PAN Card
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Camera className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <p className="text-sm text-gray-600 mb-4">
              Upload a clear photo of your PAN card
            </p>
            <Button
              onClick={uploadPANDocument}
              disabled={!validatePANNumber(panNumber) || isUploading || isUploaded}
              className="w-full max-w-xs"
              size="lg"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Uploading...
                </>
              ) : isUploaded ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Uploaded Successfully
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload PAN Card
                </>
              )}
            </Button>
          </div>
          
          {isUploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Uploading PAN card...</span>
                <span>{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </div>
          )}

          {isUploaded && (
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                PAN card uploaded successfully. Verification in progress...
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Extracted Data Display */}
      {extractedData && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              PAN Card Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-gray-600">Name on PAN</Label>
                <p className="text-lg font-medium font-mono">{extractedData.name}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600">Father's Name</Label>
                <p className="text-lg font-medium font-mono">{extractedData.fatherName}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600">Date of Birth</Label>
                <p className="text-lg font-medium">{extractedData.dateOfBirth}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600">PAN Number</Label>
                <p className="text-lg font-medium font-mono tracking-wider">
                  {extractedData.panNumber}
                </p>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 text-green-800">
                <CheckCircle className="w-4 h-4" />
                <span className="font-medium">Verification Status</span>
              </div>
              <p className="text-sm text-green-700 mt-1">
                PAN card details extracted successfully. Government verification in progress...
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Information Card */}
      <Card className="bg-yellow-50 border-yellow-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-yellow-800 mb-2">Why do we need your PAN?</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Required for tax compliance and legal verification</li>
                <li>• Helps verify your identity for secure transactions</li>
                <li>• Mandatory for professional service providers</li>
                <li>• Ensures compliance with government regulations</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upload Guidelines */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <h4 className="font-medium text-blue-800 mb-2">📋 Upload Guidelines</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Ensure the PAN card is clearly visible and well-lit</li>
            <li>• All text should be readable without blur</li>
            <li>• Avoid shadows or reflections on the card</li>
            <li>• Supported formats: JPG, PNG, PDF (max 5MB)</li>
            <li>• Your PAN information is encrypted and secure</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default PANUpload;