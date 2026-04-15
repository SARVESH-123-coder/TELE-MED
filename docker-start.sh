#!/bin/bash

echo "🚀 Starting TELE-MED with Docker..."
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    echo "Visit: https://docs.docker.com/get-docker/"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker and Docker Compose found"
echo ""

# Stop any existing containers
echo "🛑 Stopping existing containers..."
docker-compose down

echo ""
echo "🏗️  Building containers (this may take a few minutes)..."
docker-compose build

echo ""
echo "🚀 Starting all services..."
docker-compose up -d

echo ""
echo "⏳ Waiting for services to be ready..."
sleep 10

# Seed the database
echo ""
echo "🌱 Seeding database with demo data..."
docker-compose exec -T backend node seed.js

echo ""
echo "✅ TELE-MED is now running!"
echo ""
echo "📱 Access the application:"
echo "   Local:    http://localhost"
echo "   Network:  http://$(ipconfig getifaddr en0 2>/dev/null || hostname -I | awk '{print $1}'):80"
echo ""
echo "🔐 Demo Accounts:"
echo "   Patient:     123456789012 / OTP: 123456"
echo "   Doctor:      priya.singh@nabha.health / doctor123"
echo "   Pharmacist:  amit.pharmacy@nabha.health / pharma123"
echo ""
echo "📊 View logs:"
echo "   docker-compose logs -f"
echo ""
echo "🛑 Stop services:"
echo "   docker-compose down"
echo ""
