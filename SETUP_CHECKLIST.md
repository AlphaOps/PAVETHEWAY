# ✅ Setup Checklist

Use this checklist to ensure your Civic Issue Management System (India Smart City Initiative) is properly configured.

## Pre-Installation

### System Requirements
- [ ] Node.js v16 or higher installed
- [ ] npm or yarn package manager
- [ ] Git installed (for version control)
- [ ] Code editor (VS Code recommended)
- [ ] Terminal/Command line access

### Account Setup
- [ ] MongoDB Atlas account created
- [ ] SendGrid account created and verified
- [ ] Cloudinary account created
- [ ] Twilio account created (optional, for SMS)

## Installation Steps

### 1. Project Setup
- [ ] Clone or download the project
- [ ] Navigate to project directory
- [ ] Run `chmod +x setup.sh` (Mac/Linux)
- [ ] Run `./setup.sh` or manually install dependencies

### 2. Backend Configuration

#### Install Dependencies
- [ ] Navigate to `backend` folder
- [ ] Run `npm install`
- [ ] Verify all packages installed successfully

#### Environment Variables
- [ ] Copy `.env.example` to `.env`
- [ ] Configure the following variables:

**Database:**
- [ ] `MONGODB_URI` - MongoDB Atlas connection string
- [ ] Test connection by starting server

**Authentication:**
- [ ] `JWT_SECRET` - Random string (min 32 characters)
- [ ] `ADMIN_USERNAME` - Admin username (default: admin)
- [ ] `ADMIN_PASSWORD` - Strong admin password

**Email (SendGrid):**
- [ ] `SENDGRID_API_KEY` - API key from SendGrid
- [ ] `SENDGRID_FROM_EMAIL` - Verified sender email
- [ ] Test by requesting OTP

**Image Storage (Cloudinary):**
- [ ] `CLOUDINARY_CLOUD_NAME` - Cloud name from dashboard
- [ ] `CLOUDINARY_API_KEY` - API key
- [ ] `CLOUDINARY_API_SECRET` - API secret
- [ ] Test by uploading an image

**SMS (Optional - Twilio):**
- [ ] `TWILIO_ACCOUNT_SID` - Account SID
- [ ] `TWILIO_AUTH_TOKEN` - Auth token
- [ ] `TWILIO_PHONE_NUMBER` - Twilio phone number

**Other:**
- [ ] `PORT` - Server port (default: 5000)
- [ ] `NODE_ENV` - Environment (development/production)
- [ ] `FRONTEND_URL` - Frontend URL for CORS

### 3. Frontend Configuration

#### Install Dependencies
- [ ] Navigate to `frontend` folder
- [ ] Run `npm install`
- [ ] Verify all packages installed successfully

#### Environment Variables
- [ ] Copy `.env.example` to `.env`
- [ ] Set `VITE_API_URL` to backend URL (default: http://localhost:5000/api)

### 4. Database Setup

#### MongoDB Atlas Configuration
- [ ] Create a new cluster (M0 free tier)
- [ ] Create database user with password
- [ ] Add IP address to whitelist (0.0.0.0/0 for development)
- [ ] Get connection string
- [ ] Replace `<password>` in connection string
- [ ] Test connection

#### Database Indexes (Optional but Recommended)
```javascript
// Run in MongoDB shell or Compass
db.complaints.createIndex({ userId: 1 })
db.complaints.createIndex({ status: 1 })
db.complaints.createIndex({ category: 1 })
db.complaints.createIndex({ createdAt: -1 })
db.users.createIndex({ email: 1 })
```

### 5. SendGrid Setup

- [ ] Sign up for SendGrid account
- [ ] Verify your email address
- [ ] Create API key with "Mail Send" permission
- [ ] Add sender email in Sender Authentication
- [ ] Verify sender email (check inbox)
- [ ] Copy API key to `.env`
- [ ] Test by sending OTP

### 6. Cloudinary Setup

- [ ] Sign up for Cloudinary account
- [ ] Navigate to Dashboard
- [ ] Copy Cloud Name, API Key, API Secret
- [ ] Add credentials to `.env`
- [ ] Test by uploading an image

## Testing

### Backend Testing
- [ ] Start backend: `cd backend && npm run dev`
- [ ] Check console for "Server running" message
- [ ] Check console for "MongoDB Connected" message
- [ ] Visit http://localhost:5000/api/health
- [ ] Should see: `{"status":"OK",...}`

### Frontend Testing
- [ ] Start frontend: `cd frontend && npm run dev`
- [ ] Browser should open automatically
- [ ] Visit http://localhost:5173
- [ ] Should see login page

### Citizen Flow Testing
- [ ] Enter email address
- [ ] Click "Send OTP"
- [ ] Check email for OTP (check spam folder)
- [ ] Enter OTP and login
- [ ] Should redirect to dashboard
- [ ] Click "Submit New Complaint"
- [ ] Fill form and upload image
- [ ] Submit complaint
- [ ] Verify complaint appears in dashboard

### Admin Flow Testing
- [ ] Go to http://localhost:5173/admin/login
- [ ] Login with admin credentials
- [ ] Should see admin dashboard
- [ ] Verify statistics are displayed
- [ ] Click "View Details" on a complaint
- [ ] Update status and add note
- [ ] Click "Update Complaint"
- [ ] Verify changes saved

### Email Notification Testing
- [ ] As admin, update a complaint status
- [ ] Check if user receives email notification
- [ ] Verify email content is correct

## Troubleshooting

### Common Issues

#### Backend won't start
- [ ] Check if port 5000 is already in use
- [ ] Verify all environment variables are set
- [ ] Check MongoDB connection string
- [ ] Review console error messages

#### MongoDB connection error
- [ ] Verify connection string format
- [ ] Check if IP is whitelisted
- [ ] Verify database user credentials
- [ ] Test connection with MongoDB Compass

#### OTP not received
- [ ] Check spam/junk folder
- [ ] Verify SendGrid API key
- [ ] Check if sender email is verified
- [ ] Review SendGrid Activity logs
- [ ] Ensure email format is valid

#### Image upload fails
- [ ] Verify Cloudinary credentials
- [ ] Check image size (max 5MB)
- [ ] Ensure file is an image
- [ ] Check browser console for errors

#### CORS error
- [ ] Verify `FRONTEND_URL` in backend `.env`
- [ ] Restart backend after changing `.env`
- [ ] Clear browser cache
- [ ] Check browser console for exact error

#### Admin login fails
- [ ] Verify username and password
- [ ] Check if admin account was created (backend logs)
- [ ] Try default credentials: admin / Admin@123
- [ ] Check browser console for errors

## Security Checklist

### Development
- [ ] `.env` files are in `.gitignore`
- [ ] Never commit `.env` files
- [ ] Use strong JWT secret
- [ ] Use strong admin password

### Production
- [ ] Change default admin password
- [ ] Use production MongoDB cluster
- [ ] Enable MongoDB IP whitelist
- [ ] Use environment-specific secrets
- [ ] Enable HTTPS (automatic on Render/Netlify)
- [ ] Review CORS settings
- [ ] Monitor error logs regularly

## Performance Optimization

- [ ] Enable MongoDB indexes
- [ ] Configure Cloudinary auto-optimization
- [ ] Enable gzip compression (automatic on hosting)
- [ ] Monitor API response times
- [ ] Check image sizes before upload
- [ ] Review database query performance

## Documentation Review

- [ ] Read README.md for full documentation
- [ ] Review QUICKSTART.md for quick setup
- [ ] Check DEPLOYMENT.md for production deployment
- [ ] Review PROJECT_SUMMARY.md for project overview
- [ ] Understand API endpoints

## Pre-Deployment Checklist

### Code Quality
- [ ] All features tested locally
- [ ] No console errors in browser
- [ ] No errors in backend logs
- [ ] Code is properly formatted
- [ ] Comments added where necessary

### Configuration
- [ ] Production environment variables ready
- [ ] Production MongoDB cluster created
- [ ] SendGrid production limits checked
- [ ] Cloudinary storage limits reviewed

### Deployment Preparation
- [ ] Code pushed to GitHub
- [ ] `.env` files not committed
- [ ] README.md updated
- [ ] Deployment guide reviewed

## Post-Deployment Verification

- [ ] Backend health check passes
- [ ] Frontend loads correctly
- [ ] Citizen login works
- [ ] Admin login works
- [ ] Complaint submission works
- [ ] Image upload works
- [ ] Email notifications work
- [ ] Status updates work
- [ ] All filters work correctly

## Maintenance Tasks

### Daily
- [ ] Check error logs
- [ ] Monitor email delivery

### Weekly
- [ ] Review complaint statistics
- [ ] Check storage usage (Cloudinary)
- [ ] Monitor API performance

### Monthly
- [ ] Update dependencies
- [ ] Review security advisories
- [ ] Backup database
- [ ] Check service limits

## Support Resources

### Documentation
- Main README: `README.md`
- Quick Start: `QUICKSTART.md`
- Deployment: `DEPLOYMENT.md`
- Project Summary: `PROJECT_SUMMARY.md`

### External Resources
- MongoDB Atlas: https://docs.atlas.mongodb.com
- SendGrid: https://docs.sendgrid.com
- Cloudinary: https://cloudinary.com/documentation
- React: https://react.dev
- Express: https://expressjs.com

### Getting Help
- Review documentation first
- Check console logs for errors
- Search for error messages online
- Open GitHub issue with details

---

## Final Verification

Once all items are checked:
- [ ] System is fully functional
- [ ] All tests pass
- [ ] Documentation is complete
- [ ] Ready for production deployment

**Congratulations! Your Civic Issue Management System is ready! 🎉**
