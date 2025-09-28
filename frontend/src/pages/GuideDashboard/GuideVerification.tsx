import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import VerificationWizard from './Verification/VerificationWizard';

export default function GuideVerification() {
  const { currentUser } = useAuth();

  const handleVerificationStatusChange = (status: string) => {
    console.log('Verification status changed:', status);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Guide Verification
          </h1>
          <p className="text-lg text-gray-600">
            Complete your verification process to become a certified guide on Jharkhand Setu
          </p>
        </div>

        <VerificationWizard
          userId={currentUser?._id || ''}
          onStatusChange={handleVerificationStatusChange}
        />
      </div>
    </div>
  );
}