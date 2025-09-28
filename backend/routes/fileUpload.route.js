import express from 'express';
import { verifyToken } from '../utils/verifyUser.js';
import { aadhaarUpload, panUpload, photoUpload } from '../config/cloudinary.js';
import { uploadAadhaar, uploadPAN, uploadIdentityPhoto } from '../controllers/fileUpload.controller.js';

const router = express.Router();

// Test endpoint to verify upload configuration
router.get('/test-config', verifyToken, (req, res) => {
  res.json({
    success: true,
    message: 'File upload configuration test',
    user: {
      id: req.user?.id,
      email: req.user?.email || 'N/A'
    },
    cloudinary: {
      configured: !!(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET),
      cloudName: process.env.CLOUDINARY_CLOUD_NAME ? 'Present' : 'Missing'
    },
    timestamp: new Date().toISOString()
  });
});

// Debug middleware to log incoming requests
router.post('/upload/aadhaar', (req, res, next) => {
  console.log('\n🔍 INCOMING AADHAAR UPLOAD REQUEST');
  console.log('📄 Content-Type:', req.get('Content-Type'));
  console.log('🔑 Authorization:', req.get('Authorization') ? 'Present' : 'Missing');
  console.log('📊 Body keys:', Object.keys(req.body));
  console.log('📁 Files:', req.files ? 'Present' : 'Missing');
  next();
}, verifyToken, (req, res, next) => {
  console.log('✅ Token verification passed');
  console.log('👤 User ID:', req.user.id);
  next();
}, aadhaarUpload.single('document'), (req, res, next) => {
  console.log('✅ Multer processing complete');
  console.log('📁 File processed:', req.file ? 'Yes' : 'No');
  if (req.file) {
    console.log('📄 File details:', {
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size
    });
  }
  next();
}, uploadAadhaar);
router.post('/upload/pan', verifyToken, panUpload.single('document'), uploadPAN);
router.post('/upload/identity-photo', verifyToken, photoUpload.single('photo'), uploadIdentityPhoto);

// Error handling middleware for multer errors
router.use((error, req, res, next) => {
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      message: 'File too large. Maximum size allowed is 10MB.'
    });
  }
  
  if (error.message) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
  
  next(error);
});

export default router;