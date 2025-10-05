# 🚀 Quick Start Guide

**Project:** Civic Issue Management System (India Smart City Initiative)

Get the Civic Issue Management System running in 5 minutes!

## Prerequisites Checklist
- [ ] Node.js installed (v16+)
- [ ] MongoDB Atlas account created
- [ ] SendGrid account created

## Step-by-Step Setup

### 1. Install Dependencies (2 minutes)

```bash
# Backend
cd backend
npm install

# Frontend (in new terminal)
cd frontend
npm install
```

### 2. Configure Environment Variables (2 minutes)

**Backend `.env`:**
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` with your credentials:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/civic-issues
JWT_SECRET=mysecretkey123
SENDGRID_API_KEY=SG.xxxxxxxxxxxxx
SENDGRID_FROM_EMAIL=your-verified-email@example.com
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=your-api-secret
ADMIN_USERNAME=admin
ADMIN_PASSWORD=Admin@123
FRONTEND_URL=http://localhost:5173
```

**Frontend `.env`:**
```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run the Application (1 minute)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 4. Access the Application

- **Citizen Portal**: http://localhost:5173
- **Admin Portal**: http://localhost:5173/admin/login
- **API Health Check**: http://localhost:5000/api/health

## Test the Application

### Test Citizen Flow
1. Go to http://localhost:5173
2. Enter your email address
3. Check your email for OTP
4. Enter OTP to login
5. Submit a complaint with image
6. View your complaints dashboard

### Test Admin Flow
1. Go to http://localhost:5173/admin/login
2. Login with:
   - Username: `admin`
   - Password: `Admin@123`
3. View all complaints
4. Click "View Details" on any complaint
5. Update status and add notes

## Quick Configuration Guide

### Get MongoDB URI
1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create free cluster (M0)
3. Create database user
4. Click "Connect" → "Connect your application"
5. Copy connection string
6. Replace `<password>` with your password

### Get SendGrid API Key
1. Go to [SendGrid](https://app.sendgrid.com)
2. Settings → API Keys → Create API Key
3. Select "Full Access" or "Mail Send"
4. Copy the key (shown only once!)
5. Go to Settings → Sender Authentication
6. Verify your sender email

### Get Cloudinary Credentials
1. Go to [Cloudinary](https://cloudinary.com/console)
2. Dashboard shows:
   - Cloud Name
   - API Key
   - API Secret
3. Copy all three values

## Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"
**Solution:** 
- Check if IP is whitelisted (Network Access in Atlas)
- Add `0.0.0.0/0` for development
- Verify connection string format

### Issue: "OTP email not received"
**Solution:**
- Check spam folder
- Verify sender email in SendGrid
- Check SendGrid Activity logs
- Ensure API key has Mail Send permission

### Issue: "Image upload failed"
**Solution:**
- Verify Cloudinary credentials
- Check image size (max 5MB)
- Ensure file is an image format

### Issue: "CORS error"
**Solution:**
- Ensure `FRONTEND_URL` in backend `.env` matches frontend URL
- Restart backend server after changing `.env`

## Development Tips

### Auto-reload on Changes
Both frontend and backend have hot-reload enabled:
- Backend: Uses `nodemon`
- Frontend: Uses Vite HMR

### View API Logs
Backend terminal shows all API requests and responses.

### Clear Browser Data
If you face login issues:
1. Open DevTools (F12)
2. Application → Local Storage
3. Clear all items
4. Refresh page

## Production Deployment

### Quick Deploy to Render + Netlify

**Backend (Render):**
1. Push code to GitHub
2. Create Web Service on Render
3. Connect repository
4. Add environment variables
5. Deploy!

**Frontend (Netlify):**
1. Run `npm run build` in frontend folder
2. Drag `dist` folder to Netlify
3. Add `VITE_API_URL` environment variable
4. Done!

## Next Steps

- [ ] Customize categories in `backend/models/Complaint.js`
- [ ] Add your logo to `frontend/index.html`
- [ ] Configure Twilio for SMS notifications (optional)
- [ ] Set up custom domain
- [ ] Add more admin users

## Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Review API endpoints in README
- Check console logs for errors
- Open an issue on GitHub

---

**Estimated Setup Time:** 5 minutes  
**Difficulty:** Easy  
**Support:** Community-driven
