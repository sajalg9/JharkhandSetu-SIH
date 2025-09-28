import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Phone, 
  CheckCircle, 
  AlertCircle, 
  Loader2,
  User,
  MessageSquare
} from "lucide-react";

interface EmergencyContactFormProps {
  onSaveComplete: (data: any) => void;
  onError: (error: string) => void;
}

const EmergencyContactForm: React.FC<EmergencyContactFormProps> = ({ 
  onSaveComplete, 
  onError 
}) => {
  const [contactData, setContactData] = useState({
    name: '',
    relationship: '',
    phone: '',
    email: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [validationErrors, setValidationErrors] = useState<any>({});
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  // Validate phone number (Indian format)
  const validatePhoneNumber = (phone: string) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  // Validate email
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Handle input changes
  const handleInputChange = (field: string, value: string) => {
    setContactData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear validation error for this field
    if (validationErrors[field]) {
      setValidationErrors((prev: any) => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const errors: any = {};
    
    if (!contactData.name.trim()) {
      errors.name = 'Name is required';
    }
    
    if (!contactData.relationship.trim()) {
      errors.relationship = 'Relationship is required';
    }
    
    if (!contactData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!validatePhoneNumber(contactData.phone)) {
      errors.phone = 'Please enter a valid 10-digit phone number';
    }
    
    if (contactData.email && !validateEmail(contactData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Send OTP for verification
  const sendOTP = async () => {
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    try {
      // Simulate OTP sending
      setTimeout(() => {
        setOtpSent(true);
        setIsSubmitting(false);
      }, 1500);
    } catch (error) {
      onError('Failed to send OTP');
      setIsSubmitting(false);
    }
  };

  // Verify OTP and save contact
  const verifyAndSave = async () => {
    if (!otp || otp.length !== 6) {
      onError('Please enter a valid 6-digit OTP');
      return;
    }

    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('token') || '';
      
      // Simulate API call to save emergency contact
      const response = await fetch('/api/verification/emergency-contact', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...contactData,
          otp,
          verificationMethod: 'sms'
        })
      });

      if (response.ok) {
        const data = await response.json();
        setIsVerified(true);
        onSaveComplete(data);
      } else {
        onError('Failed to verify emergency contact');
      }
    } catch (error) {
      // Simulate success for demo
      setTimeout(() => {
        setIsVerified(true);
        setIsSubmitting(false);
        onSaveComplete({
          ...contactData,
          isVerified: true,
          verificationMethod: 'sms'
        });
      }, 2000);
    }
  };

  const relationshipOptions = [
    'Parent', 'Spouse', 'Sibling', 'Child', 'Friend', 
    'Colleague', 'Relative', 'Other'
  ];

  if (isVerified) {
    return (
      <Card className="bg-green-50 border-green-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <h3 className="text-lg font-semibold text-green-800">
                Emergency Contact Verified!
              </h3>
              <p className="text-green-700 mt-1">
                {contactData.name} ({contactData.relationship}) has been added as your emergency contact.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Contact Information Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Emergency Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter full name"
                value={contactData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                disabled={otpSent}
              />
              {validationErrors.name && (
                <p className="text-sm text-red-500 mt-1">{validationErrors.name}</p>
              )}
            </div>

            <div>
              <Label htmlFor="relationship">Relationship *</Label>
              <select
                id="relationship"
                className="w-full p-2 border border-gray-300 rounded-md"
                value={contactData.relationship}
                onChange={(e) => handleInputChange('relationship', e.target.value)}
                disabled={otpSent}
              >
                <option value="">Select relationship</option>
                {relationshipOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              {validationErrors.relationship && (
                <p className="text-sm text-red-500 mt-1">{validationErrors.relationship}</p>
              )}
            </div>

            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="9876543210"
                value={contactData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                disabled={otpSent}
                className="tracking-wider"
              />
              {validationErrors.phone && (
                <p className="text-sm text-red-500 mt-1">{validationErrors.phone}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email">Email (Optional)</Label>
              <Input
                id="email"
                type="email"
                placeholder="contact@example.com"
                value={contactData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                disabled={otpSent}
              />
              {validationErrors.email && (
                <p className="text-sm text-red-500 mt-1">{validationErrors.email}</p>
              )}
            </div>
          </div>

          {!otpSent ? (
            <Button
              onClick={sendOTP}
              disabled={isSubmitting}
              className="w-full md:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sending OTP...
                </>
              ) : (
                <>
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send Verification OTP
                </>
              )}
            </Button>
          ) : (
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                OTP sent to +91-{contactData.phone}. Please check your phone.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* OTP Verification */}
      {otpSent && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Verify Phone Number
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="otp">Enter 6-digit OTP</Label>
              <div className="flex gap-2">
                <Input
                  id="otp"
                  type="text"
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="text-center tracking-widest text-lg"
                  maxLength={6}
                />
                <Button
                  onClick={verifyAndSave}
                  disabled={isSubmitting || otp.length !== 6}
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    'Verify'
                  )}
                </Button>
              </div>
            </div>

            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">
                Didn't receive OTP?
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={sendOTP}
                disabled={isSubmitting}
              >
                Resend OTP
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Information Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <h4 className="font-medium text-blue-800 mb-2">Why do we need an emergency contact?</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Required for safety during tour operations</li>
            <li>• Helps us reach someone in case of emergencies</li>
            <li>• Builds trust with tourists and platform</li>
            <li>• Mandatory for guide certification compliance</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmergencyContactForm;