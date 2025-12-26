# Netlify Deployment Guide

This project is a **fullstack application** with a React frontend and Express backend. Netlify can only host the **static frontend** portion.

## Frontend Deployment (Netlify)

Your frontend will be deployed to Netlify with these settings:

- **Build command**: `npm run build`
- **Publish directory**: `dist/public`
- **Framework**: Vite + React SPA

### Setup Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to https://app.netlify.com
   - Click "New site from Git"
   - Select your GitHub repository
   - Leave build settings as default (Netlify will auto-detect and use netlify.toml)

3. **Deploy**
   - Netlify will automatically build and deploy on every push to `main`

## Backend Hosting (Separate Required)

**The Express backend CANNOT run on Netlify** because Netlify doesn't support long-running servers.

You need to host the backend separately on one of these platforms:

### Option 1: Keep on Replit (Recommended for now)
- Your backend will continue running on Replit
- Update your frontend `.env` to point to your Replit backend URL:
  ```
  VITE_API_URL=https://your-replit-url.replit.dev
  ```

### Option 2: Deploy to Other Platforms
- **Heroku**: Free tier deprecated, but paid options available
- **Railway**: Simple Node.js deployment, free tier available
- **Render**: Full-stack hosting with free tier
- **AWS EC2**: More complex but scalable
- **DigitalOcean App Platform**: Affordable and easy

## Frontend Environment Variables

Create `.env.production` for production build:

```
VITE_API_URL=https://your-backend-url.com
```

Or set in Netlify dashboard:
- Site Settings → Build & Deploy → Environment
- Add `VITE_API_URL` variable

## API Communication

Your frontend code already communicates with `/api/*` endpoints. When deploying:

1. **Development**: Backend runs locally at http://localhost:5173
2. **Production**: Update `VITE_API_URL` to your backend's production URL

Example in frontend code:
```typescript
const API_URL = import.meta.env.VITE_API_URL || '/api';
```

## Database

Your PostgreSQL database is currently hosted on Replit. If you move the backend:

1. Export your Replit database
2. Import to your new backend hosting platform
3. Update `DATABASE_URL` environment variable

## Testing Production Build Locally

```bash
npm run build
npm run preview  # This will NOT include the backend server
```

The preview will only show the frontend. You still need the backend running separately.

## Summary

| Component | Host | Status |
|-----------|------|--------|
| React Frontend | Netlify | ✅ Fully supported |
| Express Backend | Separate (Replit/Railway/etc) | ⚠️ Required |
| Database | Separate (Replit/PostgreSQL/etc) | ⚠️ Required |
