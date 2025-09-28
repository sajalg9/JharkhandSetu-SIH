# 🔧 Cloudinary Setup Instructions

## Step 1: Create Cloudinary Account
1. Go to https://cloudinary.com
2. Sign up for a free account
3. Verify your email address

## Step 2: Get Your Credentials
1. Log in to your Cloudinary dashboard
2. Copy the following information:
   - Cloud Name
   - API Key
   - API Secret

## Step 3: Update Backend Environment Variables
Replace the placeholder values in `backend/.env` with your actual Cloudinary credentials:

```env
# Replace with your actual Cloudinary credentials
CLOUDINARY_CLOUD_NAME=your_actual_cloud_name
CLOUDINARY_API_KEY=your_actual_api_key  
CLOUDINARY_API_SECRET=your_actual_api_secret
```

## Example:
If your dashboard shows:
- Cloud Name: myapp-jharkhand
- API Key: 123456789012345
- API Secret: abcdef123456789_secret

Then update your .env file:
```env
CLOUDINARY_CLOUD_NAME=myapp-jharkhand
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdef123456789_secret
```

## Step 4: Restart Your Backend Server
After updating the .env file, restart your backend server:
```bash
cd backend
npm start
```

## File Organization
Your uploaded files will be organized in Cloudinary as:
```
jharkhand-setu/
└── verification/
    ├── aadhaar/
    ├── pan/
    └── photos/
```

## Free Tier Limits
- Storage: 25GB
- Bandwidth: 25GB/month
- Transformations: 25,000/month

This is sufficient for development and small-scale production use.