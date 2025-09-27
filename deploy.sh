#!/bin/bash

echo "🚀 Deploying JharkhandSetu to Vercel..."

# Install Vercel CLI if not already installed
if ! command -v vercel &> /dev/null; then
    echo "Installing Vercel CLI..."
    npm install -g vercel
fi

# Build frontend
echo "📦 Building frontend..."
cd frontend
npm install
npm run build
cd ..

# Deploy to Vercel
echo "🌐 Deploying to Vercel..."
vercel --prod

echo "✅ Deployment complete!"
echo "🔧 Remember to set environment variables in Vercel Dashboard:"
echo "   - MONGO (MongoDB connection string)"
echo "   - JWT_SECRET (Secure JWT secret)"
echo "   - FRONTEND_URL (Auto-set by Vercel)"