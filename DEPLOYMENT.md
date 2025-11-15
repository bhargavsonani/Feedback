# Deployment Guide

This guide will help you deploy the Feedback Management Dashboard to production.

## Prerequisites

- GitHub account
- Accounts on:
  - Vercel/Netlify (for frontend)
  - Render/Railway (for backend)

## Step 1: Push to GitHub

1. Initialize git repository (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Feedback Dashboard"
```

2. Create a new repository on GitHub and push:
```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

## Step 2: Deploy Backend (Render/Railway)

### Option A: Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name:** feedback-api
   - **Environment:** Node
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
   - **Root Directory:** (leave empty or set to `backend`)
5. Add Environment Variable:
   - `PORT` (usually auto-set by Render)
6. Click "Create Web Service"
7. Wait for deployment and copy your backend URL (e.g., `https://feedback-api.onrender.com`)

### Option B: Railway

1. Go to [Railway Dashboard](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add Service → Select your repo
5. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Deploy and copy your backend URL

## Step 3: Deploy Frontend (Vercel/Netlify)

### Option A: Vercel

1. Go to [Vercel Dashboard](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset:** Create React App
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Output Directory:** `build`
5. Add Environment Variable:
   - `REACT_APP_API_URL` = `https://your-backend-url.onrender.com`
6. Click "Deploy"
7. Copy your frontend URL (e.g., `https://feedback-dashboard.vercel.app`)

### Option B: Netlify

1. Go to [Netlify Dashboard](https://app.netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repository
4. Configure:
   - **Base directory:** `frontend`
   - **Build command:** `npm install && npm run build`
   - **Publish directory:** `frontend/build`
5. Add Environment Variable:
   - `REACT_APP_API_URL` = `https://your-backend-url.onrender.com`
6. Click "Deploy site"
7. Copy your frontend URL

## Step 4: Update Frontend API URL

After deploying the backend, update the frontend environment variable:

1. Go to your frontend deployment platform (Vercel/Netlify)
2. Navigate to Settings → Environment Variables
3. Update `REACT_APP_API_URL` with your backend URL
4. Redeploy the frontend

## Step 5: Test Deployment

1. Visit your frontend URL
2. Submit a test feedback
3. Verify it appears in the table
4. Check analytics cards update correctly

## Troubleshooting

### Backend Issues

- **Database not persisting:** SQLite files on Render/Railway may reset. Consider using MongoDB Atlas for production.
- **CORS errors:** Ensure CORS is enabled in `server.js` (already configured)
- **Port issues:** Use `process.env.PORT` (already configured)

### Frontend Issues

- **API calls failing:** Verify `REACT_APP_API_URL` is set correctly
- **Build errors:** Check Node version compatibility (use Node 16+)
- **Blank page:** Check browser console for errors

## Production Database (Optional)

For production, consider using MongoDB Atlas instead of SQLite:

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster and database
3. Get connection string
4. Update backend to use MongoDB instead of SQLite
5. Add connection string as environment variable

## Example URLs

- Frontend: `https://feedback-dashboard.vercel.app`
- Backend: `https://feedback-api.onrender.com`
- API Health: `https://feedback-api.onrender.com/api/health`

## Notes

- SQLite database file (`feedback.db`) is created automatically on first run
- For persistent storage in production, consider MongoDB Atlas or PostgreSQL
- Free tiers on Render/Railway may spin down after inactivity (cold starts)


