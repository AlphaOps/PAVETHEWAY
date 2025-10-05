# 🏙️ Civic Issue Management System (India Smart City Initiative)

A full-stack web application that enables citizens to report civic issues (potholes, broken streetlights, sanitation problems) and allows municipal staff to manage and resolve them through a dedicated admin dashboard.

![Tech Stack](https://img.shields.io/badge/Stack-MERN-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [Contributing](#contributing)

## ✨ Features

### Citizen Features
- **OTP-based Authentication**: Secure email-based login using SendGrid
- **Submit Complaints**: Report civic issues with category, description, image, and location
- **Track Complaints**: View all submitted complaints with real-time status updates
- **Filter & Search**: Filter complaints by status (Pending, In Progress, Resolved)
- **Image Upload**: Attach photos of issues (stored in Cloudinary)
- **Email Notifications**: Receive updates when complaint status changes

### Admin Features
- **Secure Login**: Username/password authentication with bcrypt hashing
- **Dashboard Overview**: View statistics and analytics of all complaints
- **Complaint Management**: View, filter, and update complaint status
- **Add Notes**: Add administrative notes to complaints with timestamp
- **Multi-filter Support**: Filter by status and category
- **Real-time Updates**: Changes reflect immediately for citizens

## 🛠️ Technology Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **SendGrid** for email (OTP)
- **Cloudinary** for image storage
- **Multer** for file uploads
- **Helmet** & **CORS** for security

### Optional
- **Twilio** for SMS notifications

## 📁 Project Structure

```
PaveTheWay/
├── backend/
│   ├── config/
│   │   ├── database.js
│   │   └── cloudinary.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── complaintController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Admin.js
│   │   └── Complaint.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── complaintRoutes.js
│   ├── utils/
│   │   ├── otp.js
│   │   ├── sendEmail.js
│   │   └── sendSMS.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintCard.jsx
│   │   │   ├── ComplaintModal.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── citizen/
│   │   │   │   ├── CitizenLogin.jsx
│   │   │   │   ├── CitizenDashboard.jsx
│   │   │   │   └── SubmitComplaint.jsx
│   │   │   └── admin/
│   │   │       ├── AdminLogin.jsx
│   │   │       └── AdminDashboard.jsx
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   ├── auth.js
│   │   │   └── constants.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account
- SendGrid account (for OTP emails)
- Cloudinary account (for image storage)
- Twilio account (optional, for SMS)

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd PaveTheWay
```

### Step 2: Backend Setup
```bash
cd backend
npm install
```

Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

Edit `.env` with your credentials:
```env
PORT=5000
NODE_ENV=development

MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key

SENDGRID_API_KEY=your_sendgrid_api_key
SENDGRID_FROM_EMAIL=noreply@civicissues.com

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

ADMIN_USERNAME=admin
ADMIN_PASSWORD=Admin@123

FRONTEND_URL=http://localhost:5173
```

### Step 3: Frontend Setup
```bash
cd ../frontend
npm install
```

Create `.env` file:
```bash
cp .env.example .env
```

Edit `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

## ⚙️ Configuration

### MongoDB Atlas Setup
1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a database user
3. Whitelist your IP address (or use 0.0.0.0/0 for development)
4. Get your connection string and add it to `.env`

### SendGrid Setup
1. Sign up at [SendGrid](https://sendgrid.com/)
2. Create an API key with "Mail Send" permissions
3. Verify a sender email address
4. Add API key and sender email to `.env`

### Cloudinary Setup
1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Get your Cloud Name, API Key, and API Secret from dashboard
3. Add credentials to `.env`

### Twilio Setup (Optional)
1. Sign up at [Twilio](https://www.twilio.com/)
2. Get a phone number
3. Get Account SID and Auth Token
4. Add credentials to `.env`

## 🏃 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend runs on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:5173`

### Production Build

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## 📡 API Documentation

### Authentication Endpoints

#### Citizen - Request OTP
```http
POST /api/auth/user/request-otp
Content-Type: application/json

{
  "email": "user@example.com"
}
```

#### Citizen - Verify OTP
```http
POST /api/auth/user/verify-otp
Content-Type: application/json

{
  "email": "user@example.com",
  "otp": "123456"
}
```

#### Admin - Login
```http
POST /api/auth/admin/login
Content-Type: application/json

{
  "username": "admin",
  "password": "Admin@123"
}
```

### Complaint Endpoints

#### Create Complaint (Citizen)
```http
POST /api/complaints
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "category": "Pothole",
  "description": "Large pothole on Main Street",
  "location": "Main Street, Downtown",
  "image": <file>
}
```

#### Get User Complaints (Citizen)
```http
GET /api/complaints/my-complaints
Authorization: Bearer <token>
```

#### Get All Complaints (Admin)
```http
GET /api/complaints/admin/all?status=Pending&category=Pothole
Authorization: Bearer <token>
```

#### Update Complaint (Admin)
```http
PATCH /api/complaints/admin/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "In Progress",
  "note": "Work has been scheduled"
}
```

#### Get Statistics (Admin)
```http
GET /api/complaints/admin/stats/overview
Authorization: Bearer <token>
```

## 🌐 Deployment

### Backend Deployment (Render/Vercel)

**Render:**
1. Create a new Web Service
2. Connect your GitHub repository
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables from `.env`

**Vercel:**
```bash
cd backend
vercel --prod
```

### Frontend Deployment (Netlify)

**Method 1 - Netlify CLI:**
```bash
cd frontend
npm run build
netlify deploy --prod
```

**Method 2 - GitHub:**
1. Push code to GitHub
2. Connect repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variable: `VITE_API_URL=<your-backend-url>`

### Environment Variables for Production

**Backend (Render/Vercel):**
- Set all variables from `.env.example`
- Update `FRONTEND_URL` to your Netlify URL
- Use production MongoDB cluster

**Frontend (Netlify):**
- Set `VITE_API_URL` to your backend URL

## 🎨 Default Credentials

**Admin Login:**
- Username: `admin`
- Password: `Admin@123`

**Citizen Login:**
- Use any valid email address
- OTP will be sent via SendGrid

## 📸 Screenshots

### Citizen Dashboard
View and track all submitted complaints with status updates.

### Admin Dashboard
Comprehensive overview with statistics and complaint management.

### Submit Complaint
Easy-to-use form with image upload and category selection.

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- OTP expiration (5 minutes)
- CORS protection
- Helmet security headers
- Input validation
- File upload restrictions
- Protected routes

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error:**
- Check if IP is whitelisted in MongoDB Atlas
- Verify connection string format
- Ensure database user has correct permissions

**SendGrid Email Not Sending:**
- Verify API key is correct
- Check sender email is verified
- Review SendGrid activity logs

**Cloudinary Upload Failing:**
- Verify credentials are correct
- Check file size (max 5MB)
- Ensure file type is an image

**CORS Error:**
- Update `FRONTEND_URL` in backend `.env`
- Check if frontend URL matches exactly

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

Built with ❤️ for India Smart City Initiative

## 🙏 Acknowledgments

- MERN Stack Community
- Open Source Contributors

---

{{ ... }}
