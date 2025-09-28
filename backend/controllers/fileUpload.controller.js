import User from '../models/user.model.js';
import { errorHandler } from '../utils/error.js';

// Upload Aadhaar Document
export const uploadAadhaar = async (req, res, next) => {
  try {
    console.log('\n🔄 AADHAAR UPLOAD STARTED');
    console.log('📄 Request Body:', req.body);
    console.log('� User ID:', req.user?.id);
    console.log('�📁 File Info:', req.file ? {
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      cloudinaryUrl: req.file.path,
      publicId: req.file.filename
    } : 'No file');

    // Enhanced validation with specific error messages
    if (!req.user || !req.user.id) {
      console.log('❌ User authentication failed');
      return res.status(401).json({
        success: false,
        message: 'User authentication required',
        error: 'AUTHENTICATION_FAILED'
      });
    }

    const { aadhaarNumber, documentType } = req.body;
    const file = req.file;

    if (!file) {
      console.log('❌ No file uploaded');
      return res.status(400).json({
        success: false,
        message: 'No file uploaded',
        error: 'MISSING_FILE'
      });
    }

    if (!aadhaarNumber || !documentType) {
      console.log('❌ Missing required fields:', { aadhaarNumber: !!aadhaarNumber, documentType: !!documentType });
      return res.status(400).json({
        success: false,
        message: 'Aadhaar number and document type are required',
        error: 'MISSING_REQUIRED_FIELDS',
        details: {
          aadhaarNumber: !aadhaarNumber ? 'required' : 'provided',
          documentType: !documentType ? 'required' : 'provided'
        }
      });
    }

    // Validate Aadhaar number format
    const aadhaarRegex = /^\d{12}$/;
    if (!aadhaarRegex.test(aadhaarNumber)) {
      console.log('❌ Invalid Aadhaar format:', aadhaarNumber);
      return res.status(400).json({
        success: false,
        message: 'Invalid Aadhaar number format. Must be exactly 12 digits.',
        error: 'INVALID_AADHAAR_FORMAT',
        provided: aadhaarNumber
      });
    }

    if (!['front', 'back'].includes(documentType)) {
      console.log('❌ Invalid document type:', documentType);
      return res.status(400).json({
        success: false,
        message: 'Document type must be either front or back',
        error: 'INVALID_DOCUMENT_TYPE',
        provided: documentType,
        allowed: ['front', 'back']
      });
    }

    console.log('🔍 Finding user in database...');
    const user = await User.findById(req.user.id);
    if (!user) {
      console.log('❌ User not found in database:', req.user.id);
      return res.status(404).json({
        success: false,
        message: 'User not found',
        error: 'USER_NOT_FOUND',
        userId: req.user.id
      });
    }
    console.log('✅ User found:', user.email);

    // Initialize verification object if it doesn't exist
    if (!user.verification) {
      user.verification = {
        aadhaar: { documents: [], isVerified: false },
        pan: { documents: [], isVerified: false },
        identityPhotos: [],
        emergencyContact: {},
        overallStatus: 'in_progress',
        verificationScore: 0,
        verificationSteps: [],
        auditTrail: []
      };
    }

    if (!user.verification.aadhaar) {
      user.verification.aadhaar = { documents: [], isVerified: false };
    }

    // Check if document type already exists
    const existingDocIndex = user.verification.aadhaar.documents.findIndex(
      doc => doc.type === documentType
    );

    const documentData = {
      type: documentType,
      url: file.path, // Cloudinary URL
      publicId: file.filename, // Cloudinary public ID
      uploadDate: new Date(),
      verificationStatus: 'pending_review',
      fileSize: file.size,
      originalName: file.originalname
    };

    if (existingDocIndex !== -1) {
      // Replace existing document
      user.verification.aadhaar.documents[existingDocIndex] = documentData;
    } else {
      // Add new document
      user.verification.aadhaar.documents.push(documentData);
    }

    user.verification.aadhaar.number = aadhaarNumber;
    user.verification.aadhaar.verificationStatus = 'pending_review';

    // Add audit trail
    user.verification.auditTrail = user.verification.auditTrail || [];
    user.verification.auditTrail.push({
      action: 'aadhaar_document_uploaded',
      performedBy: user._id,
      timestamp: new Date(),
      details: { documentType, fileName: file.originalname },
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get('User-Agent')
    });

    console.log('💾 Saving user to database...');
    await user.save();

    console.log('✅ AADHAAR UPLOAD SUCCESSFUL');
    console.log('🌐 Cloudinary URL:', file.path);
    console.log('🆔 Public ID:', file.filename);
    console.log('📊 Total Documents:', user.verification.aadhaar.documents.length);

    res.status(200).json({
      success: true,
      message: `Aadhaar ${documentType} document uploaded successfully`,
      data: {
        documentUrl: file.path,
        documentType: documentType,
        uploadDate: documentData.uploadDate,
        totalDocuments: user.verification.aadhaar.documents.length,
        publicId: file.filename
      }
    });

  } catch (error) {
    console.error('❌ AADHAAR UPLOAD ERROR:');
    console.error('Error Type:', error.name);
    console.error('Error Message:', error.message);
    console.error('Stack Trace:', error.stack);
    
    // Handle specific error types
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Data validation failed',
        error: 'VALIDATION_ERROR',
        details: error.errors
      });
    }
    
    if (error.name === 'MongoError' || error.name === 'MongooseError') {
      return res.status(500).json({
        success: false,
        message: 'Database operation failed',
        error: 'DATABASE_ERROR',
        details: error.message
      });
    }
    
    if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      return res.status(500).json({
        success: false,
        message: 'External service connection failed',
        error: 'CONNECTION_ERROR',
        service: 'cloudinary'
      });
    }
    
    // Generic error response
    res.status(500).json({
      success: false,
      message: 'File upload failed due to server error',
      error: 'INTERNAL_SERVER_ERROR',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Upload PAN Document
export const uploadPAN = async (req, res, next) => {
  try {
    console.log('\n🔄 PAN UPLOAD STARTED');
    console.log('📄 Request Body:', req.body);
    console.log('👤 User ID:', req.user?.id);
    console.log('📁 File Info:', req.file ? {
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      cloudinaryUrl: req.file.path,
      publicId: req.file.filename
    } : 'No file');

    const { panNumber } = req.body;
    const file = req.file;

    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'User authentication required',
        error: 'AUTHENTICATION_FAILED'
      });
    }

    if (!file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded',
        error: 'MISSING_FILE'
      });
    }

    if (!panNumber) {
      return res.status(400).json({
        success: false,
        message: 'PAN number is required',
        error: 'MISSING_PAN_NUMBER'
      });
    }

    // Validate PAN format
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(panNumber)) {
      return next(errorHandler(400, 'Invalid PAN number format. Format: ABCDE1234F'));
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return next(errorHandler(404, 'User not found'));
    }

    // Initialize verification if needed
    if (!user.verification) {
      user.verification = {
        aadhaar: { documents: [], isVerified: false },
        pan: { documents: [], isVerified: false },
        identityPhotos: [],
        emergencyContact: {},
        overallStatus: 'in_progress',
        verificationScore: 0,
        verificationSteps: [],
        auditTrail: []
      };
    }

    if (!user.verification.pan) {
      user.verification.pan = { documents: [], isVerified: false };
    }

    const documentData = {
      url: file.path,
      publicId: file.filename,
      uploadDate: new Date(),
      verificationStatus: 'pending_review',
      fileSize: file.size,
      originalName: file.originalname
    };

    user.verification.pan.number = panNumber;
    user.verification.pan.documents = [documentData]; // Replace any existing PAN document
    user.verification.pan.verificationStatus = 'pending_review';

    // Add audit trail
    user.verification.auditTrail = user.verification.auditTrail || [];
    user.verification.auditTrail.push({
      action: 'pan_document_uploaded',
      performedBy: user._id,
      timestamp: new Date(),
      details: { fileName: file.originalname },
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get('User-Agent')
    });

    await user.save();

    res.status(200).json({
      success: true,
      message: 'PAN document uploaded successfully',
      data: {
        documentUrl: file.path,
        uploadDate: documentData.uploadDate
      }
    });

  } catch (error) {
    console.error('❌ PAN UPLOAD ERROR:');
    console.error('Error Type:', error.name);
    console.error('Error Message:', error.message);
    console.error('Stack Trace:', error.stack);
    
    // Handle specific error types
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Data validation failed',
        error: 'VALIDATION_ERROR',
        details: error.errors
      });
    }
    
    if (error.name === 'MongoError' || error.name === 'MongooseError') {
      return res.status(500).json({
        success: false,
        message: 'Database operation failed',
        error: 'DATABASE_ERROR',
        details: error.message
      });
    }
    
    // Generic error response
    res.status(500).json({
      success: false,
      message: 'PAN upload failed due to server error',
      error: 'INTERNAL_SERVER_ERROR',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Upload Identity Photo
export const uploadIdentityPhoto = async (req, res, next) => {
  try {
    const { photoType } = req.body; // 'profile_photo' or 'selfie_with_id'
    const file = req.file;

    if (!file) {
      return next(errorHandler(400, 'No file uploaded'));
    }

    if (!photoType) {
      return next(errorHandler(400, 'Photo type is required'));
    }

    if (!['profile_photo', 'selfie_with_id'].includes(photoType)) {
      return next(errorHandler(400, 'Photo type must be either profile_photo or selfie_with_id'));
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return next(errorHandler(404, 'User not found'));
    }

    // Initialize verification if needed
    if (!user.verification) {
      user.verification = {
        aadhaar: { documents: [], isVerified: false },
        pan: { documents: [], isVerified: false },
        identityPhotos: [],
        emergencyContact: {},
        overallStatus: 'in_progress',
        verificationScore: 0,
        verificationSteps: [],
        auditTrail: []
      };
    }

    if (!user.verification.identityPhotos) {
      user.verification.identityPhotos = [];
    }

    // Check if photo type already exists
    const existingPhotoIndex = user.verification.identityPhotos.findIndex(
      photo => photo.type === photoType
    );

    const photoData = {
      type: photoType,
      url: file.path,
      publicId: file.filename,
      uploadDate: new Date(),
      verificationStatus: 'pending_review',
      fileSize: file.size,
      originalName: file.originalname
    };

    if (existingPhotoIndex !== -1) {
      // Replace existing photo
      user.verification.identityPhotos[existingPhotoIndex] = photoData;
    } else {
      // Add new photo
      user.verification.identityPhotos.push(photoData);
    }

    // Add audit trail
    user.verification.auditTrail = user.verification.auditTrail || [];
    user.verification.auditTrail.push({
      action: 'identity_photo_uploaded',
      performedBy: user._id,
      timestamp: new Date(),
      details: { photoType, fileName: file.originalname },
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get('User-Agent')
    });

    await user.save();

    res.status(200).json({
      success: true,
      message: `${photoType.replace('_', ' ')} uploaded successfully`,
      data: {
        photoUrl: file.path,
        photoType: photoType,
        uploadDate: photoData.uploadDate,
        totalPhotos: user.verification.identityPhotos.length
      }
    });

  } catch (error) {
    console.error('❌ PHOTO UPLOAD ERROR:');
    console.error('Error Type:', error.name);
    console.error('Error Message:', error.message);
    console.error('Stack Trace:', error.stack);
    
    // Handle specific error types
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Data validation failed',
        error: 'VALIDATION_ERROR',
        details: error.errors
      });
    }
    
    if (error.name === 'MongoError' || error.name === 'MongooseError') {
      return res.status(500).json({
        success: false,
        message: 'Database operation failed',
        error: 'DATABASE_ERROR',
        details: error.message
      });
    }
    
    // Generic error response
    res.status(500).json({
      success: false,
      message: 'Photo upload failed due to server error',
      error: 'INTERNAL_SERVER_ERROR',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};