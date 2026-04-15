#!/bin/bash

echo "🚀 Starting TELE-MED in Development Mode..."
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

echo "✅ Docker found"
echo ""

# Stop any existing containers
echo "🛑 Stopping existing containers..."
docker-compose -f docker-compose.dev.yml down

echo ""
echo "🚀 Starting development services with hot reload..."
docker-compose -f docker-compose.dev.yml up -d

echo ""
echo "⏳ Waiting for services to be ready..."
sleep 15

# Seed the database
echo ""
echo "🌱 Seeding database..."
docker-compose -f docker-compose.dev.yml exec -T backend node seed.js

echo ""
echo "✅ TELE-MED Development Mode is running!"
echo ""
echo "📱 Access the application:"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:5001"
echo ""
echo "🔥 Hot Reload Enabled:"
echo "   - Edit frontend files → Auto refresh"
echo "   - Edit backend files → Auto restart"
echo ""
echo "📊 View logs:"
echo "   docker-compose -f docker-compose.dev.yml logs -f"
echo ""
echo "🛑 Stop services:"
echo "   docker-compose -f docker-compose.dev.yml down"
echo ""
