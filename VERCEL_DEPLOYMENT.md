# Vercel Deployment Guide

This guide will help you deploy both the frontend and backend to Vercel.

## ⚠️ Important Notes

### SQLite Database Limitation
**SQLite on Vercel has limitations:**
- Vercel uses serverless functions, which means each function invocation may run in a different environment
- The SQLite database file (`feedback.db`) may not persist between deployments or function invocations
- **Recommended:** Use a hosted database service like:
  - MongoDB Atlas (free tier available)
  - PostgreSQL on Railway/Render
  - Supabase (free tier available)

## Deployment Steps

### Option 1: Deploy Frontend and Backend Separately

#### Frontend Deployment

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

3. **Deploy to Vercel:**
   ```bash
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy? **Yes**
   - Which scope? (Select your account)
   - Link to existing project? **No**
   - Project name: `feedback-dashboard` (or your choice)
   - Directory: `./` (current directory)
   - Override settings? **No**

5. **Add Environment Variable:**
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add: `REACT_APP_API_URL` = `https://your-backend-url.vercel.app`

6. **Redeploy** after adding environment variable

#### Backend Deployment

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Deploy to Vercel:**
   ```bash
   vercel
   ```

3. **Follow the prompts:**
   - Set up and deploy? **Yes**
   - Which scope? (Select your account)
   - Link to existing project? **No**
   - Project name: `feedback-api` (or your choice)
   - Directory: `./` (current directory)
   - Override settings? **No**

4. **Update Frontend API URL:**
   - Copy your backend URL from Vercel (e.g., `https://feedback-api.vercel.app`)
   - Update frontend environment variable `REACT_APP_API_URL` with this URL
   - Redeploy frontend

### Option 2: Deploy via GitHub Integration

1. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Ready for Vercel deployment"
   git push origin main
   ```

2. **Deploy Frontend:**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure:
     - **Root Directory:** `frontend`
     - **Framework Preset:** Create React App
     - **Build Command:** `npm run build`
     - **Output Directory:** `build`
   - Add Environment Variable: `REACT_APP_API_URL` = (will add after backend deployment)
   - Click "Deploy"

3. **Deploy Backend:**
   - Click "Add New Project" again
   - Import the same GitHub repository
   - Configure:
     - **Root Directory:** `backend`
     - **Framework Preset:** Other
     - **Build Command:** (leave empty or `npm install`)
     - **Output Directory:** (leave empty)
   - Click "Deploy"

4. **Update Frontend Environment Variable:**
   - Copy backend URL from Vercel
   - Go to frontend project settings
   - Update `REACT_APP_API_URL` with backend URL
   - Redeploy frontend

## Environment Variables

### Frontend
- `REACT_APP_API_URL` - Your backend API URL (e.g., `https://feedback-api.vercel.app`)

### Backend
- `NODE_ENV` - Automatically set to `production` by Vercel
- `PORT` - Automatically handled by Vercel

## Testing Deployment

1. **Test Backend:**
   ```bash
   curl https://your-backend-url.vercel.app/api/health
   ```
   Should return: `{"status":"OK","message":"Feedback API is running"}`

2. **Test Frontend:**
   - Visit your frontend URL
   - Try submitting feedback
   - Check if it appears in the table

## Troubleshooting

### Backend Issues

**Issue:** Database not persisting
- **Solution:** Use a hosted database (MongoDB Atlas, PostgreSQL, etc.)

**Issue:** CORS errors
- **Solution:** CORS is already configured in `server.js` to allow all origins

**Issue:** Function timeout
- **Solution:** Vercel free tier has 10s timeout. Consider upgrading or optimizing queries

### Frontend Issues

**Issue:** API calls failing
- **Solution:** Check `REACT_APP_API_URL` is set correctly
- **Solution:** Ensure backend is deployed and accessible

**Issue:** Blank page after deployment
- **Solution:** Check browser console for errors
- **Solution:** Verify build completed successfully

## Production Database Setup (Recommended)

### Using MongoDB Atlas

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get connection string
4. Update backend to use MongoDB instead of SQLite
5. Add connection string as environment variable in Vercel

### Using Supabase (PostgreSQL)

1. Create account at [Supabase](https://supabase.com)
2. Create a new project
3. Get connection string
4. Update backend to use PostgreSQL
5. Add connection string as environment variable in Vercel

## Custom Domains

1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. SSL certificates are automatically provisioned

## Monitoring

- Check Vercel Dashboard for deployment logs
- Monitor function invocations and errors
- Set up alerts for failed deployments

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Community](https://github.com/vercel/vercel/discussions)

