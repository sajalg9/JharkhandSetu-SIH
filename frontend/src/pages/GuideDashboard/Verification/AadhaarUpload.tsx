import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Loader2,
  Camera,
  Shield,
  X
} from "lucide-react";

interface AadhaarUploadProps {
  onUploadComplete: (data: any) => void;
  onError: (error: string) => void;
}

const AadhaarUpload: React.FC<AadhaarUploadProps> = ({ 
  onUploadComplete, 
  onError 
}) => {
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<{
    front?: { file: File; url: string; status: string };
    back?: { file: File; url: string; status: string };
  }>({});
  const [isUploading, setIsUploading] = useState<{front: boolean; back: boolean}>({
    front: false,
    back: false
  });
  const [uploadProgress, setUploadProgress] = useState<{front: number; back: number}>({
    front: 0,
    back: 0
  });
  const [validationError, setValidationError] = useState('');
  const [extractedData, setExtractedData] = useState<any>(null);

  // Validate Aadhaar number format
  const validateAadhaarNumber = (number: string) => {
    const aadhaarRegex = /^\d{12}$/;
    return aadhaarRegex.test(number);
  };

  // Handle Aadhaar number input
  const handleAadhaarNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length <= 12) {
      setAadhaarNumber(value);
      setValidationError('');
    }
  };

  // Format Aadhaar number for display (XXXX XXXX XXXX)
  const formatAadhaarNumber = (number: string) => {
    return number.replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3');
  };

  // Handle file selection and upload
  const handleFileUpload = async (file: File, documentType: 'front' | 'back') => {
    if (!validateAadhaarNumber(aadhaarNumber)) {
      setValidationError('Please enter a valid 12-digit Aadhaar number');
      return;
    }

    setIsUploading(prev => ({ ...prev, [documentType]: true }));
    setUploadProgress(prev => ({ ...prev, [documentType]: 0 }));

    try {
      const formData = new FormData();
      formData.append('document', file);
      formData.append('aadhaarNumber', aadhaarNumber);
      formData.append('documentType', documentType);

      const token = localStorage.getItem('token') || '';
      
      // Create XMLHttpRequest for progress tracking
      const xhr = new XMLHttpRequest();
      
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const percentComplete = (event.loaded / event.total) * 100;
          setUploadProgress(prev => ({ ...prev, [documentType]: Math.round(percentComplete) }));
        }
      });

      const uploadPromise = new Promise<any>((resolve, reject) => {
        xhr.onload = () => {
          if (xhr.status === 200) {
            resolve(JSON.parse(xhr.responseText));
          } else {
            try {
              const errorResponse = JSON.parse(xhr.responseText);
              reject(new Error(errorResponse.message || 'Upload failed'));
            } catch {
              reject(new Error('Upload failed'));
            }
          }
        };
        xhr.onerror = () => reject(new Error('Network error'));
      });

      xhr.open('POST', '/api/files/upload/aadhaar');
      xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      xhr.send(formData);

      const data = await uploadPromise;

      // Update uploaded files state
      setUploadedFiles(prev => ({
        ...prev,
        [documentType]: {
          file,
          url: data.data.documentUrl,
          status: 'uploaded'
        }
      }));

      // Simulate OCR processing for front document
      if (documentType === 'front') {
        setTimeout(() => {
          setExtractedData({
            name: 'John Doe',
            dob: '01/01/1990',
            address: 'Sample Address, City, State'
          });
        }, 2000);
      }

      // Check if both documents are uploaded
      const currentUploads = { ...uploadedFiles, [documentType]: { file, url: data.data.documentUrl, status: 'uploaded' } };
      if (currentUploads.front && currentUploads.back) {
        onUploadComplete?.(data);
      }

    } catch (error: any) {
      console.error('Upload error:', error);
      onError?.(error.message || 'Upload failed');
      setUploadProgress(prev => ({ ...prev, [documentType]: 0 }));
    } finally {
      setIsUploading(prev => ({ ...prev, [documentType]: false }));
    }
  };

  // Handle file input change
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, documentType: 'front' | 'back') => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        onError?.('Please select an image file');
        return;
      }
      
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        onError?.('File size must be less than 5MB');
        return;
      }

      handleFileUpload(file, documentType);
    }
  };

  // Remove uploaded file
  const removeFile = (documentType: 'front' | 'back') => {
    setUploadedFiles(prev => {
      const updated = { ...prev };
      delete updated[documentType];
      return updated;
    });
    setUploadProgress(prev => ({ ...prev, [documentType]: 0 }));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Aadhaar Card Verification
          </CardTitle>
          <p className="text-sm text-gray-600">
            Upload clear photos of both sides of your Aadhaar card for identity verification.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Aadhaar Number Input */}
          <div className="space-y-2">
            <Label htmlFor="aadhaar-number">Aadhaar Number *</Label>
            <Input
              id="aadhaar-number"
              placeholder="Enter 12-digit Aadhaar number"
              value={formatAadhaarNumber(aadhaarNumber)}
              onChange={handleAadhaarNumberChange}
              maxLength={14} // Including spaces
              className="font-mono text-lg tracking-wide"
            />
            {validationError && (
              <p className="text-sm text-red-500">{validationError}</p>
            )}
          </div>

          {/* Document Upload Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Front Side Upload */}
            <Card className="border-dashed border-2">
              <CardContent className="p-4 text-center">
                <h4 className="font-medium mb-2">Aadhaar Front Side</h4>
                
                {!uploadedFiles.front ? (
                  <div className="space-y-3">
                    <div className="mx-auto w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-8 h-8 text-gray-400" />
                    </div>
                    
                    <div>
                      <input
                        type="file"
                        id="front-upload"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, 'front')}
                        className="hidden"
                        disabled={isUploading.front || !validateAadhaarNumber(aadhaarNumber)}
                      />
                      <Button
                        onClick={() => document.getElementById('front-upload')?.click()}
                        disabled={isUploading.front || !validateAadhaarNumber(aadhaarNumber)}
                        variant="outline"
                        size="sm"
                      >
                        {isUploading.front ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Uploading...
                          </>
                        ) : (
                          <>
                            <Upload className="mr-2 h-4 w-4" />
                            Choose File
                          </>
                        )}
                      </Button>
                    </div>

                    {isUploading.front && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>Uploading...</span>
                          <span>{uploadProgress.front}%</span>
                        </div>
                        <Progress value={uploadProgress.front} className="h-2" />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                    <p className="text-sm text-green-600 font-medium">Front side uploaded</p>
                    <p className="text-xs text-gray-500">{uploadedFiles.front.file.name}</p>
                    <Button
                      onClick={() => removeFile('front')}
                      variant="outline"
                      size="sm"
                    >
                      <X className="mr-2 h-4 w-4" />
                      Remove
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Back Side Upload */}
            <Card className="border-dashed border-2">
              <CardContent className="p-4 text-center">
                <h4 className="font-medium mb-2">Aadhaar Back Side</h4>
                
                {!uploadedFiles.back ? (
                  <div className="space-y-3">
                    <div className="mx-auto w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-8 h-8 text-gray-400" />
                    </div>
                    
                    <div>
                      <input
                        type="file"
                        id="back-upload"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, 'back')}
                        className="hidden"
                        disabled={isUploading.back || !validateAadhaarNumber(aadhaarNumber)}
                      />
                      <Button
                        onClick={() => document.getElementById('back-upload')?.click()}
                        disabled={isUploading.back || !validateAadhaarNumber(aadhaarNumber)}
                        variant="outline"
                        size="sm"
                      >
                        {isUploading.back ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Uploading...
                          </>
                        ) : (
                          <>
                            <Upload className="mr-2 h-4 w-4" />
                            Choose File
                          </>
                        )}
                      </Button>
                    </div>

                    {isUploading.back && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span>Uploading...</span>
                          <span>{uploadProgress.back}%</span>
                        </div>
                        <Progress value={uploadProgress.back} className="h-2" />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                    <p className="text-sm text-green-600 font-medium">Back side uploaded</p>
                    <p className="text-xs text-gray-500">{uploadedFiles.back.file.name}</p>
                    <Button
                      onClick={() => removeFile('back')}
                      variant="outline"
                      size="sm"
                    >
                      <X className="mr-2 h-4 w-4" />
                      Remove
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* OCR Extracted Data */}
          {extractedData && (
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-blue-800">Extracted Information</CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-1">
                <p><strong>Name:</strong> {extractedData.name}</p>
                <p><strong>Date of Birth:</strong> {extractedData.dob}</p>
                <p><strong>Address:</strong> {extractedData.address}</p>
              </CardContent>
            </Card>
          )}

          {/* Instructions */}
          <Alert>
            <Camera className="h-4 w-4" />
            <AlertDescription>
              <strong>Tips for better verification:</strong>
              <ul className="list-disc list-inside mt-1 text-sm">
                <li>Ensure all text is clearly visible and readable</li>
                <li>Avoid shadows, glare, or blurry images</li>
                <li>Include all four corners of the card</li>
                <li>Use good lighting for clear photos</li>
              </ul>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
};

export default AadhaarUpload;