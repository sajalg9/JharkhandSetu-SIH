import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Validate Cloudinary configuration
console.log('🔧 Cloudinary Configuration Check:');
console.log('Cloud Name:', process.env.CLOUDINARY_CLOUD_NAME ? '✅ Present' : '❌ Missing');
console.log('API Key:', process.env.CLOUDINARY_API_KEY ? '✅ Present' : '❌ Missing');
console.log('API Secret:', process.env.CLOUDINARY_API_SECRET ? '✅ Present' : '❌ Missing');

if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
  console.error('❌ CLOUDINARY CONFIGURATION ERROR: Missing required environment variables');
  console.error('Please ensure CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET are set in your .env file');
}

// Storage configuration for different document types
const createStorage = (folder) => {
  return new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
      folder: `jharkhand-setu/verification/${folder}`,
      allowed_formats: ['jpg', 'jpeg', 'png', 'pdf'],
      transformation: [
        { width: 1000, height: 1000, crop: 'limit', quality: 'auto' }
      ],
      // Generate unique filename
      public_id: (req, file) => {
        try {
          const userId = req.user?.id || 'anonymous';
          const timestamp = Date.now();
          const randomSuffix = Math.round(Math.random() * 1E9);
          const publicId = `${userId}_${timestamp}_${randomSuffix}`;
          console.log('📝 Generated Cloudinary public ID:', publicId);
          return publicId;
        } catch (error) {
          console.error('❌ Error generating public ID:', error);
          return `fallback_${Date.now()}_${Math.round(Math.random() * 1E9)}`;
        }
      }
    },
    options: {
      timeout: 60000, // 60 seconds timeout
      resource_type: 'auto'
    }
  });
};

// Multer configurations for different document types
export const aadhaarUpload = multer({ 
  storage: createStorage('aadhaar'),
  limits: { 
    fileSize: 5 * 1024 * 1024, // 5MB limit
    files: 1 // Only 1 file at a time
  },
  fileFilter: (req, file, cb) => {
    try {
      console.log('📄 File filter check:', {
        originalname: file.originalname,
        mimetype: file.mimetype,
        size: file.size || 'unknown'
      });
      
      // Check file type
      if (file.mimetype.startsWith('image/')) {
        console.log('✅ File type accepted');
        cb(null, true);
      } else {
        console.log('❌ File type rejected:', file.mimetype);
        cb(new Error('Only image files are allowed for Aadhaar documents'), false);
      }
    } catch (error) {
      console.error('❌ File filter error:', error);
      cb(error, false);
    }
  }
});

export const panUpload = multer({ 
  storage: createStorage('pan'),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed for PAN documents'), false);
    }
  }
});

export const photoUpload = multer({ 
  storage: createStorage('photos'),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB for photos
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed for identity photos'), false);
    }
  }
});

// Helper function to delete file from cloudinary
export const deleteFromCloudinary = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Error deleting from Cloudinary:', error);
    throw error;
  }
};

export default cloudinary;