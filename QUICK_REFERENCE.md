# 📋 Quick Reference Card - India Smart City Initiative

## 🚀 Start Commands

```bash
# Backend
cd backend && npm run dev

# Frontend  
cd frontend && npm run dev
```

## 🌐 URLs

| Service | URL |
|---------|-----|
| Citizen Portal | http://localhost:5173 |
| Admin Portal | http://localhost:5173/admin/login |
| API Health | http://localhost:5000/api/health |

## 🔑 Default Credentials

**Admin Login:**
- Username: `admin`
- Password: `Admin@123`

## 📁 Important Files

```
backend/.env          # Backend configuration
frontend/.env         # Frontend configuration
backend/server.js     # Main server file
frontend/src/App.jsx  # Main React app
```

## 🔧 Environment Variables

### Backend (.env)
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
SENDGRID_API_KEY=your_sendgrid_key
SENDGRID_FROM_EMAIL=your_email
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
ADMIN_USERNAME=admin
ADMIN_PASSWORD=Admin@123
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 📡 API Endpoints

### Authentication
```
POST /api/auth/user/request-otp      # Request OTP
POST /api/auth/user/verify-otp       # Verify OTP
POST /api/auth/admin/login           # Admin login
```

### Complaints (Citizen)
```
POST   /api/complaints               # Create complaint
GET    /api/complaints/my-complaints # Get user complaints
GET    /api/complaints/:id           # Get single complaint
```

### Complaints (Admin)
```
GET    /api/complaints/admin/all            # Get all complaints
PATCH  /api/complaints/admin/:id            # Update complaint
GET    /api/complaints/admin/stats/overview # Get statistics
```

## 🗄️ Database Models

### User
```javascript
{
  email: String,
  verified: Boolean,
  otpHash: String,
  otpExpiry: Date
}
```

### Admin
```javascript
{
  username: String,
  passwordHash: String,
  role: String
}
```

### Complaint
```javascript
{
  userId: ObjectId,
  userEmail: String,
  category: String,
  description: String,
  imageUrl: String,
  location: String,
  status: String,
  notes: [{ message, timestamp, addedBy }]
}
```

## 📦 Package Management

```bash
# Install dependencies
npm install

# Update dependencies
npm update

# Check outdated packages
npm outdated
```

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Port already in use | Change PORT in .env or kill process |
| MongoDB connection error | Check connection string and IP whitelist |
| OTP not received | Check spam folder, verify SendGrid setup |
| Image upload fails | Verify Cloudinary credentials |
| CORS error | Update FRONTEND_URL in backend .env |

## 🔍 Debugging

```bash
# View backend logs
cd backend && npm run dev

# Check MongoDB connection
# Look for "MongoDB Connected" in console

# Test API
curl http://localhost:5000/api/health

# Check frontend build
cd frontend && npm run build
```

## 📊 Project Structure

```
PaveTheWay/
├── backend/          # Node.js + Express API
│   ├── config/       # Database, Cloudinary
│   ├── controllers/  # Business logic
│   ├── middleware/   # Auth, Upload
│   ├── models/       # MongoDB schemas
│   ├── routes/       # API routes
│   └── utils/        # Helpers (OTP, Email)
├── frontend/         # React + Vite app
│   └── src/
│       ├── components/  # Reusable components
│       ├── pages/       # Page components
│       └── utils/       # API client, helpers
└── docs/            # Documentation files
```

## 🎨 Status Colors

| Status | Color | Class |
|--------|-------|-------|
| Pending | Yellow | `status-pending` |
| In Progress | Blue | `status-in-progress` |
| Resolved | Green | `status-resolved` |
| Rejected | Red | `status-rejected` |

## 📝 Complaint Categories

1. Pothole
2. Streetlight
3. Sanitation
4. Water Supply
5. Road Damage
6. Garbage Collection
7. Other

## 🔒 Security Features

- ✅ JWT Authentication
- ✅ Password Hashing (bcrypt)
- ✅ OTP Expiration (5 min)
- ✅ Protected Routes
- ✅ CORS Configuration
- ✅ Helmet Security Headers
- ✅ Input Validation
- ✅ File Size Limits (5MB)

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| README.md | Main documentation |
| QUICKSTART.md | 5-minute setup guide |
| DEPLOYMENT.md | Production deployment |
| PROJECT_SUMMARY.md | Technical overview |
| SETUP_CHECKLIST.md | Step-by-step checklist |
| PROJECT_COMPLETE.md | Completion summary |
| QUICK_REFERENCE.md | This file |

## 🚀 Deployment

### Backend (Render)
1. Push to GitHub
2. Connect to Render
3. Add environment variables
4. Deploy

### Frontend (Netlify)
1. Build: `npm run build`
2. Deploy `dist` folder
3. Add `VITE_API_URL` env var

## 📞 Support Resources

- **MongoDB:** https://docs.atlas.mongodb.com
- **SendGrid:** https://docs.sendgrid.com
- **Cloudinary:** https://cloudinary.com/documentation
- **React:** https://react.dev
- **Express:** https://expressjs.com

## ⚡ Quick Tips

1. Always restart backend after changing `.env`
2. Clear browser cache if login issues occur
3. Check spam folder for OTP emails
4. Use MongoDB Compass to view database
5. Monitor Cloudinary storage usage
6. Keep dependencies updated
7. Review logs regularly

## 🎯 Testing Workflow

1. Start backend → Check "Server running" message
2. Start frontend → Browser opens automatically
3. Test citizen login → Enter email → Check OTP
4. Submit complaint → Upload image → Verify
5. Test admin login → View complaints → Update status
6. Check email notification received

## 📈 Monitoring

```bash
# Backend logs
tail -f backend/logs/app.log

# MongoDB Atlas
# Dashboard → Metrics

# SendGrid
# Activity → Recent Activity

# Cloudinary
# Dashboard → Usage
```

## 🔄 Update Workflow

```bash
# Pull latest changes
git pull origin main

# Update dependencies
cd backend && npm update
cd frontend && npm update

# Test locally
npm run dev

# Deploy
git push origin main
```

---

**Keep this reference handy for quick access to common commands and information!**
