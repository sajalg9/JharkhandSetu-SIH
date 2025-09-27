# 🚀 Deployment Guide

This guide will help you deploy the JharkhandSetu application to Vercel with both frontend and backend.

## Prerequisites

1. [Vercel Account](https://vercel.com) (free)
2. [MongoDB Atlas Account](https://www.mongodb.com/cloud/atlas) (free tier available)
3. Node.js and npm installed locally

## Quick Deployment Steps

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Set up MongoDB Atlas
1. Create a free MongoDB Atlas account
2. Create a new cluster
3. Create a database user
4. Get your connection string (replace `<password>` with your actual password)

### 3. Deploy to Vercel
```bash
# Login to Vercel
vercel login

# Deploy the application
vercel --prod
```

### 4. Set Environment Variables
In your Vercel Dashboard:
1. Go to Settings > Environment Variables
2. Add these variables:
   - `MONGO`: Your MongoDB Atlas connection string
   - `JWT_SECRET`: A secure random string (e.g., generate with `openssl rand -base64 32`)
   - `FRONTEND_URL`: Will be auto-set by Vercel

### 5. Redeploy
After setting environment variables, redeploy:
```bash
vercel --prod
```

## Alternative: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/divamkant16/JharkhandSetu-SIH)

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/jharkhandsetu` |
| `JWT_SECRET` | Secret key for JWT tokens | `your-super-secure-secret-key-here` |
| `FRONTEND_URL` | Frontend URL (auto-set) | `https://your-app.vercel.app` |

## Troubleshooting

### Build Errors
- Ensure all dependencies are installed: `npm install` in both frontend and backend
- Check if all environment variables are set correctly

### Database Connection Issues
- Verify MongoDB Atlas connection string
- Ensure IP whitelist includes 0.0.0.0/0 for Vercel deployment
- Check database user permissions

### CORS Issues
- Verify `FRONTEND_URL` environment variable is set correctly
- Check if the frontend URL is included in CORS origins

## Custom Domain (Optional)

1. Go to Vercel Dashboard > Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Update `FRONTEND_URL` environment variable

## Support

If you encounter any issues:
1. Check Vercel deployment logs
2. Verify all environment variables
3. Ensure MongoDB Atlas is accessible
4. Check the application logs for detailed error messages

---

**📝 Note**: This deployment setup includes both frontend (React/Vite) and backend (Node.js/Express) in a single Vercel deployment.