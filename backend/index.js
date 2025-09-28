import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the current file path and directory (for ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from the backend directory FIRST
const envPath = path.join(__dirname, '.env');
console.log('Loading .env from:', envPath);
dotenv.config({ path: envPath });

// Import routes AFTER environment variables are loaded
import userRouter from './routes/user.route.js';
import authRouter from './routes/auth.route.js';
import verificationRouter from './routes/verification.route.js';
// Import fileUploadRouter later after env vars are confirmed loaded

// Debug environment variables
console.log('Environment variables loaded:');
console.log('Current working directory:', process.cwd());
console.log('Backend directory:', __dirname);
console.log('MONGO:', process.env.MONGO ? 'Present' : 'Missing');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'Present' : 'Missing');
console.log('PORT:', process.env.PORT || '3000');
console.log('CLOUDINARY_CLOUD_NAME:', process.env.CLOUDINARY_CLOUD_NAME ? 'Present' : 'Missing');
console.log('CLOUDINARY_API_KEY:', process.env.CLOUDINARY_API_KEY ? 'Present' : 'Missing');
console.log('CLOUDINARY_API_SECRET:', process.env.CLOUDINARY_API_SECRET ? 'Present' : 'Missing');

// Set JWT_SECRET if not found (fallback for development)
if (!process.env.JWT_SECRET) {
  console.warn('WARNING: JWT_SECRET not found in environment, setting fallback');
  process.env.JWT_SECRET = 'jharkhand_setu_jwt_secret_2024_secure_key';
}

console.log('Final JWT_SECRET check:', process.env.JWT_SECRET ? 'Present' : 'Still missing');

// Start server setup
async function startServer() {
  try {
    // Connect to MongoDB first
    await mongoose.connect(process.env.MONGO, {
        serverSelectionTimeoutMS: 30000, // 30 seconds
        socketTimeoutMS: 45000, // 45 seconds
        maxPoolSize: 10,
        minPoolSize: 5,
        maxIdleTimeMS: 30000,
        waitQueueTimeoutMS: 5000
    });
    console.log('✅ Connected to MongoDB successfully');
    console.log('📊 Database name:', mongoose.connection.db.databaseName);

    // Import file upload router AFTER environment variables are loaded
    console.log('📦 Importing file upload routes with Cloudinary config...');
    const { default: fileUploadRouter } = await import('./routes/fileUpload.route.js');
    console.log('✅ File upload routes imported successfully');

    const app = express();

    // Middleware
    app.use(cors({
      origin: [
        'http://localhost:5173', // Vite default port
        'http://localhost:8080', // Alternative frontend port
        'http://localhost:8081', // Your current frontend port
        'http://localhost:8082', // Alternative frontend port
        'http://localhost:3000', // Development port
        'http://localhost:4173',  // Vite preview port
        process.env.FRONTEND_URL || 'https://your-app-name.vercel.app' // Production URL
      ],
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'Origin', 'X-Requested-With', 'Accept']
    }));
    app.use(express.json());
    app.use(cookieParser());

    // Handle preflight requests for all routes
    app.options('*', (req, res) => {
      res.status(200).end();
    });

    // Health check endpoint
    app.get('/health', (req, res) => {
      res.json({ 
        status: 'OK', 
        message: 'Server is running',
        timestamp: new Date().toISOString(),
        mongodb: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
        cloudinary: {
          configured: !!(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET)
        }
      });
    });

    app.use("/api/user", userRouter);
    app.use("/api/auth", authRouter);
    app.use("/api/verification", verificationRouter);
    app.use("/api/files", fileUploadRouter);

    // Error handling middleware
    app.use((err, req, res, next) => {
      const statusCode = err.statusCode || 500;
      const message = err.message || 'Internal Server Error';
      
      console.error('Error:', {
        statusCode,
        message,
        stack: err.stack
      });
      
      res.status(statusCode).json({
        success: false,
        statusCode,
        message,
      });
    });

    app.listen(3000, () => {
      console.log('Server is running on port 3000');
    });

    return app;
  } catch (error) {
    console.error('❌ Server startup failed:', error);
    process.exit(1);
  }
}

// Start the server
const app = await startServer();

// Export for Vercel
export default app;
