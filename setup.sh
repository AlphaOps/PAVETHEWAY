#!/bin/bash

# Civic Issue Management System - Setup Script
# India Smart City Initiative
# This script helps you set up the project quickly

echo "🏙️  Civic Issue Management System - Setup Script"
echo "   India Smart City Initiative"
echo "=================================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16 or higher."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
if [ ! -f "package.json" ]; then
    echo "❌ backend/package.json not found!"
    exit 1
fi
npm install
echo "✅ Backend dependencies installed"
echo ""

# Setup backend .env
if [ ! -f ".env" ]; then
    echo "📝 Creating backend .env file..."
    cp .env.example .env
    echo "✅ Created backend/.env - Please edit this file with your credentials"
else
    echo "⚠️  backend/.env already exists, skipping..."
fi
echo ""

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd ../frontend
if [ ! -f "package.json" ]; then
    echo "❌ frontend/package.json not found!"
    exit 1
fi
npm install
echo "✅ Frontend dependencies installed"
echo ""

# Setup frontend .env
if [ ! -f ".env" ]; then
    echo "📝 Creating frontend .env file..."
    cp .env.example .env
    echo "✅ Created frontend/.env"
else
    echo "⚠️  frontend/.env already exists, skipping..."
fi
echo ""

cd ..

echo "=================================================="
echo "✅ Setup Complete!"
echo ""
echo "📋 Next Steps:"
echo ""
echo "1. Configure your environment variables:"
echo "   - Edit backend/.env with your MongoDB, SendGrid, and Cloudinary credentials"
echo "   - Edit frontend/.env if needed (default should work for local development)"
echo ""
echo "2. Start the backend server:"
echo "   cd backend && npm run dev"
echo ""
echo "3. Start the frontend (in a new terminal):"
echo "   cd frontend && npm run dev"
echo ""
echo "4. Access the application:"
echo "   - Citizen Portal: http://localhost:5173"
echo "   - Admin Portal: http://localhost:5173/admin/login"
echo "   - Default Admin: username=admin, password=Admin@123"
echo ""
echo "📚 Documentation:"
echo "   - README.md - Full documentation"
echo "   - QUICKSTART.md - Quick start guide"
echo "   - DEPLOYMENT.md - Deployment instructions"
echo ""
echo "Need help? Check the documentation or open an issue on GitHub."
echo "=================================================="
