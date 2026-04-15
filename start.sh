#!/bin/bash

echo "🏥 NABHA TELE - Starting Application"
echo "===================================="
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating from .env.example..."
    cp .env.example .env
    echo "✅ Created .env file"
    echo ""
fi

# Check if node_modules exist
if [ ! -d "node_modules" ] || [ ! -d "frontend/node_modules" ] || [ ! -d "backend/node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm run install:all
    echo ""
fi

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running!"
    echo "Please start MongoDB first:"
    echo "  brew services start mongodb-community"
    echo "  OR"
    echo "  mongod"
    echo ""
    read -p "Press Enter once MongoDB is running..."
fi

# Ask about seeding
echo ""
read -p "Do you want to seed the database with sample medicines? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🌱 Seeding database..."
    cd backend && npm run seed && cd ..
    echo ""
fi

# Get local IP
LOCAL_IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || echo "localhost")

echo ""
echo "🚀 Starting NABHA TELE..."
echo ""
echo "📱 Access on this device:"
echo "   http://localhost:5173"
echo ""
echo "📱 Access on phone (same Wi-Fi):"
echo "   http://$LOCAL_IP:5173"
echo ""
echo "🔑 Demo Accounts:"
echo "   Patient:    111111111111 (OTP: 123456)"
echo "   Doctor:     222222222222 (OTP: 123456)"
echo "   Pharmacist: 333333333333 (OTP: 123456)"
echo ""
echo "Press Ctrl+C to stop"
echo "===================================="
echo ""

npm run dev
