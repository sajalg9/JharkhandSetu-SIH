import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import userRouter from './routes/user.route.js';
import authRouter from './routes/auth.route.js';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the current file path and directory (for ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from the backend directory
const envPath = path.join(__dirname, '.env');
console.log('Loading .env from:', envPath);
dotenv.config({ path: envPath });

// Debug environment variables
console.log('Environment variables loaded:');
console.log('Current working directory:', process.cwd());
console.log('Backend directory:', __dirname);
console.log('MONGO:', process.env.MONGO ? 'Present' : 'Missing');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'Present' : 'Missing');
console.log('PORT:', process.env.PORT || '3000');

// Set JWT_SECRET if not found (fallback for development)
if (!process.env.JWT_SECRET) {
  console.warn('WARNING: JWT_SECRET not found in environment, setting fallback');
  process.env.JWT_SECRET = 'jharkhand_setu_jwt_secret_2024_secure_key';
}

console.log('Final JWT_SECRET check:', process.env.JWT_SECRET ? 'Present' : 'Still missing');

mongoose.connect(process.env.MONGO).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});

const app = express();

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173', // Vite default port
    'http://localhost:8080', // Your current frontend port
    'http://localhost:3000', // Development port
    'http://localhost:4173',  // Vite preview port
    process.env.FRONTEND_URL || 'https://your-app-name.vercel.app' // Production URL
  ],
  credentials: true
}));
app.use(express.json());

app.use("/api/user", userRouter);
app.use("/api/auth", authRouter);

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

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Export for Vercel
export default app;
