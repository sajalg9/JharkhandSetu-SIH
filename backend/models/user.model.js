import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        default: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
    },
    role: {
        type: String,
        enum: ['tourist', 'guide', 'admin'],
        default: 'tourist',
        required: true,
    },
    profile: {
        firstName: {
            type: String,
            default: '',
        },
        lastName: {
            type: String,
            default: '',
        },
        phone: {
            type: String,
            default: '',
        },
        dateOfBirth: {
            type: Date,
        },
        location: {
            type: String,
            default: '',
        },
        bio: {
            type: String,
            default: '',
        },
        // Guide-specific fields
        experience: {
            type: Number,
            default: 0,
            min: 0,
        },
        languages: [{
            type: String,
        }],
        specializations: [{
            type: String,
        }],
        rating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },
        totalReviews: {
            type: Number,
            default: 0,
        },
        // Tourist-specific fields
        interests: [{
            type: String,
        }],
        travelHistory: [{
            place: String,
            date: Date,
            rating: Number,
        }],
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'suspended'],
        default: 'active',
    },
    
    // Enhanced Verification System
    verification: {
        // Overall verification status
        overallStatus: {
            type: String,
            enum: ['not_started', 'in_progress', 'pending_review', 'verified', 'rejected', 'resubmission_required'],
            default: 'not_started'
        },
        verificationScore: {
            type: Number,
            default: 0,
            min: 0,
            max: 100
        },
        
        // Aadhaar Card Verification (Primary ID)
        aadhaar: {
            number: {
                type: String,
                validate: {
                    validator: function(v) {
                        return !v || /^\d{12}$/.test(v); // 12-digit validation
                    },
                    message: 'Aadhaar number must be exactly 12 digits'
                }
            },
            name: String, // Extracted from Aadhaar
            dateOfBirth: Date, // Extracted from Aadhaar
            address: String, // Extracted from Aadhaar
            isVerified: { type: Boolean, default: false },
            verificationStatus: {
                type: String,
                enum: ['not_submitted', 'pending', 'verified', 'rejected'],
                default: 'not_submitted'
            },
            documents: [{
                type: { type: String, enum: ['front', 'back'] },
                url: String,
                uploadDate: { type: Date, default: Date.now },
                isProcessed: { type: Boolean, default: false },
                extractedData: mongoose.Schema.Types.Mixed
            }],
            verificationDate: Date,
            rejectionReason: String,
            ocrData: mongoose.Schema.Types.Mixed
        },
        
        // PAN Card Verification
        pan: {
            number: {
                type: String,
                validate: {
                    validator: function(v) {
                        return !v || /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(v); // PAN format validation
                    },
                    message: 'Invalid PAN format'
                }
            },
            name: String,
            fatherName: String,
            dateOfBirth: Date,
            isVerified: { type: Boolean, default: false },
            verificationStatus: {
                type: String,
                enum: ['not_submitted', 'pending', 'verified', 'rejected'],
                default: 'not_submitted'
            },
            document: {
                url: String,
                uploadDate: { type: Date, default: Date.now },
                extractedData: mongoose.Schema.Types.Mixed
            },
            verificationDate: Date,
            rejectionReason: String
        },
        
        // Driving License Verification
        drivingLicense: {
            number: String,
            issueDate: Date,
            expiryDate: Date,
            issuingAuthority: String,
            vehicleClasses: [String],
            isVerified: { type: Boolean, default: false },
            verificationStatus: {
                type: String,
                enum: ['not_submitted', 'pending', 'verified', 'rejected'],
                default: 'not_submitted'
            },
            documents: [{
                type: { type: String, enum: ['front', 'back'] },
                url: String,
                uploadDate: { type: Date, default: Date.now }
            }],
            verificationDate: Date,
            rejectionReason: String
        },
        
        // Professional Certifications
        certifications: [{
            type: {
                type: String,
                enum: ['tourism_guide', 'language_proficiency', 'first_aid', 'cultural_heritage', 'adventure_sports', 'other']
            },
            name: String,
            issuingBody: String,
            certificateNumber: String,
            issueDate: Date,
            expiryDate: Date,
            document: {
                url: String,
                uploadDate: { type: Date, default: Date.now }
            },
            isVerified: { type: Boolean, default: false },
            verificationStatus: {
                type: String,
                enum: ['not_submitted', 'pending', 'verified', 'rejected'],
                default: 'not_submitted'
            },
            verificationDate: Date,
            rejectionReason: String
        }],
        
        // Educational Qualifications
        education: [{
            level: {
                type: String,
                enum: ['high_school', 'intermediate', 'bachelor', 'master', 'doctorate', 'diploma', 'certificate']
            },
            field: String,
            institution: String,
            year: Number,
            percentage: Number,
            document: {
                url: String,
                uploadDate: { type: Date, default: Date.now }
            },
            isVerified: { type: Boolean, default: false },
            verificationStatus: {
                type: String,
                enum: ['not_submitted', 'pending', 'verified', 'rejected'],
                default: 'not_submitted'
            }
        }],
        
        // Identity Verification Photos
        identityPhotos: [{
            type: {
                type: String,
                enum: ['profile_photo', 'selfie_with_id', 'live_selfie']
            },
            url: String,
            uploadDate: { type: Date, default: Date.now },
            isVerified: { type: Boolean, default: false },
            confidenceScore: Number // For face matching
        }],
        
        // Emergency Contact Verification
        emergencyContact: {
            name: String,
            relationship: String,
            phone: String,
            isVerified: { type: Boolean, default: false },
            verificationMethod: String, // 'sms', 'call', 'email'
            verificationDate: Date
        },
        
        // Verification Steps Tracking
        verificationSteps: [{
            step: {
                type: String,
                enum: ['aadhaar_upload', 'aadhaar_verification', 'pan_upload', 'pan_verification', 
                       'dl_upload', 'dl_verification', 'photo_upload', 'photo_verification',
                       'certification_upload', 'education_upload', 'emergency_contact', 
                       'admin_review', 'final_approval']
            },
            status: {
                type: String,
                enum: ['pending', 'completed', 'failed', 'skipped'],
                default: 'pending'
            },
            completedAt: Date,
            notes: String
        }],
        
        // Security and Audit Trail
        auditTrail: [{
            action: String,
            performedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
            timestamp: { type: Date, default: Date.now },
            details: mongoose.Schema.Types.Mixed,
            ipAddress: String,
            userAgent: String
        }],
        
        // Fraud Detection
        riskScore: {
            type: Number,
            default: 0,
            min: 0,
            max: 100
        },
        flagged: {
            type: Boolean,
            default: false
        },
        flagReason: String,
        
        // Admin Review
        adminReview: {
            reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
            reviewDate: Date,
            status: {
                type: String,
                enum: ['pending', 'approved', 'rejected', 'needs_clarification']
            },
            comments: String,
            documentsRequested: [String]
        }
    },
    
    // Enhanced Guide-specific features
    guideProfile: {
        // Availability Management
        availability: {
            isActive: { type: Boolean, default: true },
            workingDays: [{
                type: String,
                enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
            }],
            workingHours: {
                start: String, // "09:00"
                end: String    // "18:00"
            },
            blockedDates: [{
                date: Date,
                reason: String
            }],
            advanceBookingDays: { type: Number, default: 30 }
        },
        
        // Pricing and Packages
        pricing: {
            baseRate: { type: Number, default: 0 }, // Per day
            currency: { type: String, default: 'INR' },
            packages: [{
                name: String,
                description: String,
                duration: String, // "Half Day", "Full Day", "Multi-day"
                price: Number,
                inclusions: [String],
                exclusions: [String],
                maxGroupSize: Number
            }]
        },
        
        // Geographic Coverage
        serviceAreas: [{
            district: String,
            state: { type: String, default: 'Jharkhand' },
            specialities: [String], // Tourist spots they specialize in
            travelDistance: Number // km radius they can cover
        }],
        
        // Performance Metrics
        performance: {
            completedTours: { type: Number, default: 0 },
            cancellationRate: { type: Number, default: 0 },
            responseTime: { type: Number, default: 0 }, // in minutes
            customerSatisfaction: { type: Number, default: 0 }
        }
    },
}, { timestamps: true});

const User = mongoose.model('User', userSchema);

export default User;