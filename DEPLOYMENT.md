# 🚀 Deployment Guide

Complete guide to deploy the Civic Issue Management System (India Smart City Initiative) to production.

## Table of Contents
- [Backend Deployment (Render)](#backend-deployment-render)
- [Frontend Deployment (Netlify)](#frontend-deployment-netlify)
- [Alternative: Vercel Backend](#alternative-vercel-backend)
- [Post-Deployment Checklist](#post-deployment-checklist)
- [Monitoring & Maintenance](#monitoring--maintenance)

---

## Backend Deployment (Render)

### Prerequisites
- GitHub account
- Render account (free tier available)
- Production MongoDB cluster
- SendGrid, Cloudinary accounts configured

### Step 1: Prepare Backend for Deployment

1. **Push code to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Verify package.json scripts:**
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

### Step 2: Deploy to Render

1. **Create Web Service:**
   - Go to [Render Dashboard](https://dashboard.render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the repository

2. **Configure Service:**
   - **Name:** `civic-issue-backend`
   - **Region:** Choose closest to your users
   - **Branch:** `main`
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free

3. **Add Environment Variables:**
   Click "Advanced" → "Add Environment Variable"
   
   ```
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=<your-production-mongodb-uri>
   JWT_SECRET=<generate-strong-secret>
   SENDGRID_API_KEY=<your-sendgrid-key>
   SENDGRID_FROM_EMAIL=<your-verified-email>
   CLOUDINARY_CLOUD_NAME=<your-cloud-name>
   CLOUDINARY_API_KEY=<your-api-key>
   CLOUDINARY_API_SECRET=<your-api-secret>
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=<strong-password>
   FRONTEND_URL=<will-add-after-frontend-deployment>
   ```

4. **Deploy:**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Note your backend URL: `https://civic-issue-backend.onrender.com`

### Step 3: Test Backend

```bash
# Health check
curl https://civic-issue-backend.onrender.com/api/health

# Expected response:
{
  "status": "OK",
  "message": "Civic Issue Management API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## Frontend Deployment (Netlify)

### Step 1: Prepare Frontend

1. **Update API URL:**
   - Create `frontend/.env.production`:
   ```env
   VITE_API_URL=https://civic-issue-backend.onrender.com/api
   ```

2. **Test production build locally:**
```bash
cd frontend
npm run build
npm run preview
```

### Step 2: Deploy to Netlify

#### Method A: Netlify CLI (Recommended)

1. **Install Netlify CLI:**
```bash
npm install -g netlify-cli
```

2. **Login to Netlify:**
```bash
netlify login
```

3. **Deploy:**
```bash
cd frontend
npm run build
netlify deploy --prod
```

4. **Follow prompts:**
   - Create & configure new site: Yes
   - Team: Select your team
   - Site name: `civic-issue-management`
   - Publish directory: `dist`

#### Method B: GitHub Integration

1. **Push to GitHub** (if not already done)

2. **Connect to Netlify:**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select repository
   - Configure build settings:
     - **Base directory:** `frontend`
     - **Build command:** `npm run build`
     - **Publish directory:** `frontend/dist`

3. **Add Environment Variables:**
   - Go to Site settings → Environment variables
   - Add: `VITE_API_URL` = `https://civic-issue-backend.onrender.com/api`

4. **Deploy:**
   - Click "Deploy site"
   - Wait for deployment
   - Note your URL: `https://civic-issue-management.netlify.app`

### Step 3: Update Backend CORS

1. **Go back to Render:**
   - Open your backend service
   - Environment → Edit
   - Update `FRONTEND_URL` to your Netlify URL
   - Save changes (triggers redeploy)

### Step 4: Test Frontend

1. Visit your Netlify URL
2. Test citizen login with OTP
3. Submit a test complaint
4. Test admin login
5. Verify complaint appears in admin dashboard

---

## Alternative: Vercel Backend

### Deploy Backend to Vercel

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Deploy:**
```bash
cd backend
vercel --prod
```

3. **Add Environment Variables:**
```bash
vercel env add MONGODB_URI
vercel env add JWT_SECRET
# ... add all other variables
```

4. **Redeploy:**
```bash
vercel --prod
```

**Note:** Vercel has 10-second timeout on free tier. Render is recommended for backend.

---

## Post-Deployment Checklist

### Security
- [ ] Change default admin password
- [ ] Use strong JWT secret (32+ characters)
- [ ] Enable MongoDB IP whitelist (remove 0.0.0.0/0)
- [ ] Verify CORS settings
- [ ] Enable HTTPS (automatic on Render/Netlify)

### Functionality
- [ ] Test citizen OTP login
- [ ] Test complaint submission with image
- [ ] Test admin login
- [ ] Test status updates
- [ ] Verify email notifications work
- [ ] Check image uploads to Cloudinary

### Performance
- [ ] Enable MongoDB indexes
- [ ] Monitor API response times
- [ ] Check Cloudinary storage usage
- [ ] Review SendGrid email delivery rates

### Monitoring
- [ ] Set up Render/Netlify alerts
- [ ] Monitor MongoDB Atlas metrics
- [ ] Check error logs regularly
- [ ] Set up uptime monitoring (UptimeRobot)

---

## Environment Variables Reference

### Backend (Render/Vercel)
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/civic-issues
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
SENDGRID_API_KEY=SG.xxxxxxxxxxxxx
SENDGRID_FROM_EMAIL=noreply@yourdomain.com
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=your-api-secret
ADMIN_USERNAME=admin
ADMIN_PASSWORD=YourStrongPassword123!
FRONTEND_URL=https://your-app.netlify.app
TWILIO_ACCOUNT_SID=ACxxxxx (optional)
TWILIO_AUTH_TOKEN=xxxxx (optional)
TWILIO_PHONE_NUMBER=+1234567890 (optional)
```

### Frontend (Netlify)
```env
VITE_API_URL=https://your-backend.onrender.com/api
```

---

## Custom Domain Setup

### Backend (Render)
1. Go to Settings → Custom Domain
2. Add your domain (e.g., `api.yourdomain.com`)
3. Update DNS records as instructed
4. Wait for SSL certificate (automatic)

### Frontend (Netlify)
1. Go to Domain settings
2. Add custom domain (e.g., `yourdomain.com`)
3. Update DNS records
4. Enable HTTPS (automatic)
5. Update `FRONTEND_URL` in backend

---

## Monitoring & Maintenance

### Render Dashboard
- View logs: Service → Logs
- Monitor metrics: Service → Metrics
- Set up alerts: Service → Settings → Notifications

### Netlify Dashboard
- View deploys: Site → Deploys
- Check analytics: Site → Analytics
- Monitor functions: Site → Functions

### MongoDB Atlas
- Monitor performance: Cluster → Metrics
- Set up alerts: Project → Alerts
- Review slow queries: Performance Advisor

### SendGrid
- Check delivery: Activity
- Monitor reputation: Sender Authentication
- Review bounces: Suppressions

### Cloudinary
- Monitor usage: Dashboard
- Check storage: Media Library
- Review bandwidth: Reports

---

## Troubleshooting

### Backend Issues

**Issue: "Application failed to respond"**
- Check Render logs for errors
- Verify MongoDB connection
- Ensure all environment variables are set

**Issue: "CORS error in production"**
- Verify `FRONTEND_URL` matches exactly
- Check CORS configuration in `server.js`
- Clear browser cache

### Frontend Issues

**Issue: "Failed to fetch"**
- Verify `VITE_API_URL` is correct
- Check if backend is running
- Review browser console for errors

**Issue: "Environment variables not working"**
- Ensure variables start with `VITE_`
- Rebuild after adding variables
- Check Netlify environment settings

### Database Issues

**Issue: "MongoServerError: Authentication failed"**
- Verify MongoDB credentials
- Check database user permissions
- Ensure IP is whitelisted

---

## Scaling Considerations

### When to Upgrade

**Render:**
- Free tier: 750 hours/month, sleeps after 15 min inactivity
- Upgrade to Starter ($7/mo) for:
  - No sleep
  - More resources
  - Better performance

**MongoDB Atlas:**
- Free tier: 512MB storage
- Upgrade when:
  - Storage > 400MB
  - Need backups
  - Require better performance

**Cloudinary:**
- Free tier: 25GB storage, 25GB bandwidth
- Upgrade when approaching limits

---

## Backup Strategy

### Database Backups
1. Enable MongoDB Atlas backups (paid plans)
2. Or use `mongodump` manually:
```bash
mongodump --uri="<your-mongodb-uri>" --out=./backup
```

### Code Backups
- Keep code in GitHub
- Tag releases: `git tag v1.0.0`
- Create branches for major versions

---

## Support & Resources

- **Render Docs:** https://render.com/docs
- **Netlify Docs:** https://docs.netlify.com
- **MongoDB Atlas:** https://docs.atlas.mongodb.com
- **SendGrid:** https://docs.sendgrid.com
- **Cloudinary:** https://cloudinary.com/documentation

---

**Deployment Complete!** 🎉

Your Civic Issue Management System is now live and ready to serve citizens!
