import User from '../models/user.model.js';
import { errorHandler } from '../utils/error.js';
import crypto from 'crypto';

// Utility function to generate verification step tracking
const createVerificationStep = (step, status = 'pending', notes = '') => ({
    step,
    status,
    completedAt: status === 'completed' ? new Date() : null,
    notes
});

// Utility function to add audit trail entry
const addAuditTrail = (action, userId, details = {}, req) => ({
    action,
    performedBy: userId,  
    timestamp: new Date(),
    details,
    ipAddress: req.ip || req.connection.remoteAddress,
    userAgent: req.get('User-Agent')
});

// Check if all verification requirements are met and update status accordingly
const checkAndUpdateVerificationStatus = async (user, req) => {
    const verification = user.verification;
    
    // Check if all required documents are submitted
    const hasAadhaar = verification.aadhaar && verification.aadhaar.documents && verification.aadhaar.documents.length >= 2; // front and back
    const hasPAN = verification.pan && (verification.pan.document || verification.pan.number); // PAN uploaded
    const hasIdentityPhotos = verification.identityPhotos && verification.identityPhotos.length >= 2; // profile and selfie
    const hasEmergencyContact = verification.emergencyContact && verification.emergencyContact.isVerified;
    
    console.log('Verification Status Check:', {
        hasAadhaar,
        hasPAN, 
        hasIdentityPhotos,
        hasEmergencyContact,
        currentStatus: verification.overallStatus
    });
    
    // If all required documents are submitted, move to pending admin review
    if (hasAadhaar && hasPAN && hasIdentityPhotos && hasEmergencyContact) {
        if (verification.overallStatus !== 'pending_review' && verification.overallStatus !== 'verified') {
            verification.overallStatus = 'pending_review';
            verification.verificationScore = 85; // High score for complete submission
            
            // Mark all document steps as completed
            verification.verificationSteps.forEach(step => {
                if (['aadhaar_upload', 'photo_upload', 'pan_upload', 'emergency_contact'].includes(step.step)) {
                    step.status = 'completed';
                    step.completedAt = new Date();
                }
            });
            
            // Add pending review step if not exists
            const reviewStepExists = verification.verificationSteps.find(step => step.step === 'admin_review');
            if (!reviewStepExists) {
                verification.verificationSteps.push(createVerificationStep('admin_review', 'pending', 'All documents submitted, awaiting admin review'));
            }
            
            // Add audit trail
            verification.auditTrail.push(addAuditTrail('documents_complete', user._id, {
                message: 'All required documents submitted, moved to admin review'
            }, req));
            
            console.log('✅ All documents complete - moved to pending_review status');
            return true;
        }
    }
    
    return false;
};

// Start verification process
export const startVerification = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const user = await User.findById(userId);

        if (!user) {
            return next(errorHandler(404, 'User not found'));
        }

        if (user.role !== 'guide') {
            return next(errorHandler(403, 'Only guides can start verification process'));
        }

        // Initialize verification object if not exists
        if (!user.verification) {
            user.verification = {
                overallStatus: 'in_progress',
                verificationScore: 0,
                verificationSteps: [
                    createVerificationStep('aadhaar_upload'),
                    createVerificationStep('photo_upload'),
                    createVerificationStep('emergency_contact'),
                    createVerificationStep('admin_review')
                ],
                auditTrail: [addAuditTrail('verification_started', userId, {}, req)]
            };
        } else {
            user.verification.overallStatus = 'in_progress';
            user.verification.auditTrail.push(addAuditTrail('verification_restarted', userId, {}, req));
        }

        await user.save();

        res.status(200).json({
            success: true,
            message: 'Verification process started successfully',
            data: {
                verificationStatus: user.verification.overallStatus,
                steps: user.verification.verificationSteps,
                score: user.verification.verificationScore
            }
        });
    } catch (error) {
        next(error);
    }
};

// Upload and verify Aadhaar card
export const uploadAadhaarCard = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { aadhaarNumber, documentType } = req.body; // documentType: 'front' or 'back'
        
        if (!aadhaarNumber || !documentType) {
            return next(errorHandler(400, 'Aadhaar number and document type are required'));
        }

        // Validate Aadhaar number format
        if (!/^\d{12}$/.test(aadhaarNumber)) {
            return next(errorHandler(400, 'Invalid Aadhaar number format. Must be 12 digits'));
        }

        const user = await User.findById(userId);
        if (!user) {
            return next(errorHandler(404, 'User not found'));
        }

        // Initialize verification object if needed
        if (!user.verification) {
            user.verification = { verificationSteps: [], auditTrail: [] };
        }

        // Initialize Aadhaar object if needed
        if (!user.verification.aadhaar) {
            user.verification.aadhaar = {
                documents: [],
                verificationStatus: 'pending',
                isVerified: false
            };
        }

        // Update Aadhaar number
        user.verification.aadhaar.number = aadhaarNumber;
        user.verification.aadhaar.verificationStatus = 'pending';

        // In a real implementation, you would upload the file to cloud storage
        // For now, we'll simulate the document upload
        const documentUrl = `https://storage.example.com/aadhaar/${userId}/${documentType}_${Date.now()}.jpg`;
        
        user.verification.aadhaar.documents.push({
            type: documentType,
            url: documentUrl,
            uploadDate: new Date(),
            isProcessed: false
        });

        // Update verification steps
        const stepIndex = user.verification.verificationSteps.findIndex(step => step.step === 'aadhaar_upload');
        if (stepIndex !== -1) {
            user.verification.verificationSteps[stepIndex].status = 'completed';
            user.verification.verificationSteps[stepIndex].completedAt = new Date();
        }

        // Add audit trail
        user.verification.auditTrail.push(addAuditTrail('aadhaar_uploaded', userId, { 
            documentType, 
            aadhaarNumber: aadhaarNumber.replace(/\d(?=\d{4})/g, '*') // Mask Aadhaar number
        }, req));

        // Simulate OCR processing (in real implementation, integrate with OCR service)
        setTimeout(async () => {
            try {
                const userToUpdate = await User.findById(userId);
                if (userToUpdate && userToUpdate.verification.aadhaar) {
                    // Simulate OCR extracted data
                    userToUpdate.verification.aadhaar.ocrData = {
                        extractedName: 'John Doe', // This would come from OCR
                        extractedDOB: '1990-01-01',
                        extractedAddress: 'Sample Address',
                        confidence: 0.95
                    };
                    
                    const docIndex = userToUpdate.verification.aadhaar.documents.findIndex(
                        doc => doc.type === documentType && !doc.isProcessed
                    );
                    if (docIndex !== -1) {
                        userToUpdate.verification.aadhaar.documents[docIndex].isProcessed = true;
                        userToUpdate.verification.aadhaar.documents[docIndex].extractedData = userToUpdate.verification.aadhaar.ocrData;
                    }
                    
                    await userToUpdate.save();
                }
            } catch (error) {
                console.error('OCR processing error:', error);
            }
        }, 3000); // Simulate 3-second OCR processing

        // Check if all verification requirements are now met
        const statusUpdated = await checkAndUpdateVerificationStatus(user, req);
        
        await user.save();

        res.status(200).json({
            success: true,
            message: `Aadhaar ${documentType} document uploaded successfully`,
            data: {
                aadhaarStatus: user.verification.aadhaar.verificationStatus,
                documentsUploaded: user.verification.aadhaar.documents.length,
                processingStatus: 'OCR processing started',
                overallStatus: user.verification.overallStatus,
                statusUpdated: statusUpdated
            }
        });
    } catch (error) {
        next(error);
    }
};

// Upload PAN Card
export const uploadPanCard = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { panNumber } = req.body;
        
        if (!panNumber) {
            return next(errorHandler(400, 'PAN number is required'));
        }

        // Validate PAN format
        if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNumber)) {
            return next(errorHandler(400, 'Invalid PAN format'));
        }

        const user = await User.findById(userId);
        if (!user) {
            return next(errorHandler(404, 'User not found'));
        }

        // Initialize verification objects if needed
        if (!user.verification) {
            user.verification = { verificationSteps: [], auditTrail: [] };
        }

        const documentUrl = `https://storage.example.com/pan/${userId}_${Date.now()}.jpg`;

        user.verification.pan = {
            number: panNumber,
            verificationStatus: 'pending',
            isVerified: false,
            document: {
                url: documentUrl,
                uploadDate: new Date()
            }
        };

        // Add audit trail
        user.verification.auditTrail.push(addAuditTrail('pan_uploaded', userId, { 
            panNumber: panNumber.replace(/.(?=.{4})/g, '*') // Mask PAN number
        }, req));

        // Check if all verification requirements are now met
        const statusUpdated = await checkAndUpdateVerificationStatus(user, req);
        
        await user.save();

        res.status(200).json({
            success: true,
            message: 'PAN card uploaded successfully',
            data: {
                panStatus: user.verification.pan.verificationStatus,
                overallStatus: user.verification.overallStatus,
                statusUpdated: statusUpdated
            }
        });
    } catch (error) {
        next(error);
    }
};

// Upload identity photos
export const uploadIdentityPhoto = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { photoType } = req.body; // 'profile_photo', 'selfie_with_id', 'live_selfie'
        
        if (!photoType || !['profile_photo', 'selfie_with_id', 'live_selfie'].includes(photoType)) {
            return next(errorHandler(400, 'Valid photo type is required'));
        }

        const user = await User.findById(userId);
        if (!user) {
            return next(errorHandler(404, 'User not found'));
        }

        if (!user.verification) {
            user.verification = { verificationSteps: [], auditTrail: [], identityPhotos: [] };
        }

        if (!user.verification.identityPhotos) {
            user.verification.identityPhotos = [];
        }

        const photoUrl = `https://storage.example.com/photos/${userId}_${photoType}_${Date.now()}.jpg`;

        user.verification.identityPhotos.push({
            type: photoType,
            url: photoUrl,
            uploadDate: new Date(),
            isVerified: false,
            confidenceScore: 0 // Will be updated by face matching service
        });

        // Update verification steps
        const stepIndex = user.verification.verificationSteps.findIndex(step => step.step === 'photo_upload');
        if (stepIndex !== -1) {
            user.verification.verificationSteps[stepIndex].status = 'completed';
            user.verification.verificationSteps[stepIndex].completedAt = new Date();
        }

        // Add audit trail
        user.verification.auditTrail.push(addAuditTrail('identity_photo_uploaded', userId, { photoType }, req));

        // Check if all verification requirements are now met
        const statusUpdated = await checkAndUpdateVerificationStatus(user, req);

        await user.save();

        res.status(200).json({
            success: true,
            message: `${photoType.replace('_', ' ')} uploaded successfully`,
            data: {
                photosUploaded: user.verification.identityPhotos.length,
                overallStatus: user.verification.overallStatus,
                statusUpdated: statusUpdated
            }
        });
    } catch (error) {
        next(error);
    }
};

// Get verification status
export const getVerificationStatus = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const user = await User.findById(userId).select('verification isVerified role');

        if (!user) {
            return next(errorHandler(404, 'User not found'));
        }

        res.status(200).json({
            success: true,
            data: {
                overallStatus: user.verification?.overallStatus || 'not_started',
                isVerified: user.isVerified,
                verificationScore: user.verification?.verificationScore || 0,
                steps: user.verification?.verificationSteps || [],
                aadhaar: user.verification?.aadhaar ? {
                    isVerified: user.verification.aadhaar.isVerified,
                    status: user.verification.aadhaar.verificationStatus,
                    documentsCount: user.verification.aadhaar.documents?.length || 0
                } : null,
                pan: user.verification?.pan ? {
                    isVerified: user.verification.pan.isVerified,
                    status: user.verification.pan.verificationStatus
                } : null,
                identityPhotos: user.verification?.identityPhotos?.length || 0
            }
        });
    } catch (error) {
        next(error);
    }
};

// Submit Emergency Contact Information
export const submitEmergencyContact = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { 
            name, 
            relationship, 
            phone, 
            email, 
            address, 
            alternatePhone 
        } = req.body;

        if (!name || !relationship || !phone) {
            return next(errorHandler(400, 'Name, relationship, and phone are required'));
        }

        const user = await User.findById(userId);
        if (!user) {
            return next(errorHandler(404, 'User not found'));
        }

        if (!user.verification) {
            user.verification = { verificationSteps: [], auditTrail: [] };
        }

        // Initialize emergency contact if not exists
        if (!user.verification.emergencyContact) {
            user.verification.emergencyContact = {};
        }

        // Store emergency contact information
        user.verification.emergencyContact = {
            name,
            relationship,
            phone,
            email: email || '',
            address: address || '',
            alternatePhone: alternatePhone || '',
            isVerified: true, // In real app, you'd verify via OTP
            verifiedAt: new Date(),
            verificationMethod: 'phone_otp' // Simulated
        };

        // Update verification steps
        const stepIndex = user.verification.verificationSteps.findIndex(step => step.step === 'emergency_contact');
        if (stepIndex !== -1) {
            user.verification.verificationSteps[stepIndex].status = 'completed';
            user.verification.verificationSteps[stepIndex].completedAt = new Date();
        } else {
            // Add emergency contact step if it doesn't exist
            user.verification.verificationSteps.push(createVerificationStep('emergency_contact', 'completed', 'Emergency contact verified'));
        }

        // Add audit trail
        user.verification.auditTrail.push(addAuditTrail('emergency_contact_added', userId, { 
            contactName: name, 
            relationship 
        }, req));

        // Check if all verification requirements are now met
        const statusUpdated = await checkAndUpdateVerificationStatus(user, req);

        await user.save();

        res.status(200).json({
            success: true,
            message: 'Emergency contact information saved successfully',
            data: {
                emergencyContact: {
                    name: user.verification.emergencyContact.name,
                    relationship: user.verification.emergencyContact.relationship,
                    phone: user.verification.emergencyContact.phone.replace(/(\d{3})\d{4}(\d{3})/, '$1****$2'), // Mask phone
                    isVerified: user.verification.emergencyContact.isVerified
                },
                overallStatus: user.verification.overallStatus,
                statusUpdated: statusUpdated
            }
        });
    } catch (error) {
        next(error);
    }
};

// Admin: Review and approve verification
export const adminReviewVerification = async (req, res, next) => {
    try {
        const { userId } = req.params;
        const { status, comments, documentsRequested } = req.body;
        const adminId = req.user.id;

        // Check if the requesting user is admin
        const admin = await User.findById(adminId);
        if (!admin || admin.role !== 'admin') {
            return next(errorHandler(403, 'Only admins can review verifications'));
        }

        const user = await User.findById(userId);
        if (!user) {
            return next(errorHandler(404, 'User not found'));
        }

        if (!user.verification) {
            return next(errorHandler(400, 'No verification process found for this user'));
        }

        // Update admin review
        user.verification.adminReview = {
            reviewedBy: adminId,
            reviewDate: new Date(),
            status,
            comments,
            documentsRequested: documentsRequested || []
        };

        // Update overall status based on admin decision
        if (status === 'approved') {
            user.verification.overallStatus = 'verified';
            user.isVerified = true;
            user.verification.verificationScore = 100;
            
            // Mark verification steps as completed
            user.verification.verificationSteps.forEach(step => {
                if (step.status === 'pending') {
                    step.status = 'completed';
                    step.completedAt = new Date();
                }
            });
        } else if (status === 'rejected') {
            user.verification.overallStatus = 'rejected';
            user.isVerified = false;
        } else if (status === 'needs_clarification') {
            user.verification.overallStatus = 'resubmission_required';
        }

        // Add audit trail
        user.verification.auditTrail.push(addAuditTrail('admin_review', adminId, {
            decision: status,
            comments,
            targetUserId: userId
        }, req));

        await user.save();

        res.status(200).json({
            success: true,
            message: `Verification ${status} successfully`,
            data: {
                overallStatus: user.verification.overallStatus,
                isVerified: user.isVerified,
                adminReview: user.verification.adminReview
            }
        });
    } catch (error) {
        next(error);
    }
};

// Get all pending verifications (Admin only)
export const getPendingVerifications = async (req, res, next) => {
    try {
        const adminId = req.user.id;
        
        // Check if the requesting user is admin
        const admin = await User.findById(adminId);
        if (!admin || admin.role !== 'admin') {
            return next(errorHandler(403, 'Only admins can view pending verifications'));
        }

        const pendingUsers = await User.find({
            role: 'guide',
            'verification.overallStatus': { $in: ['pending_review', 'in_progress'] }
        }).select({
            username: 1,
            email: 1,
            'profile.firstName': 1,
            'profile.lastName': 1,
            'verification.overallStatus': 1,
            'verification.verificationScore': 1,
            'verification.aadhaar.verificationStatus': 1,
            'verification.pan.verificationStatus': 1,
            createdAt: 1
        });

        res.status(200).json({
            success: true,
            count: pendingUsers.length,
            data: pendingUsers
        });
    } catch (error) {
        next(error);
    }
};