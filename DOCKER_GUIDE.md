# 🐳 TELE-MED - Docker Deployment Guide

## Why Docker?

✅ **Portable**: Run on any system with Docker installed
✅ **Consistent**: Same environment everywhere
✅ **Easy Setup**: One command to start everything
✅ **Isolated**: No conflicts with other projects
✅ **Easy to Edit**: Make changes and rebuild quickly

---

## Prerequisites

### Install Docker

**macOS:**
```bash
# Download Docker Desktop from:
https://www.docker.com/products/docker-desktop

# Or install via Homebrew:
brew install --cask docker
```

**Windows:**
```bash
# Download Docker Desktop from:
https://www.docker.com/products/docker-desktop
```

**Linux (Ubuntu/Debian):**
```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
```

### Verify Installation
```bash
docker --version
docker-compose --version
```

---

## Quick Start (One Command!)

```bash
./docker-start.sh
```

That's it! The script will:
1. Build all containers
2. Start MongoDB, Backend, Frontend
3. Seed the database
4. Show you the access URLs

---

## Manual Docker Commands

### Build and Start
```bash
# Build all containers
docker-compose build

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Seed database
docker-compose exec backend node seed.js
```

### Stop and Clean
```bash
# Stop all services
docker-compose down

# Stop and remove volumes (fresh start)
docker-compose down -v

# Remove all images
docker-compose down --rmi all
```

### Individual Service Control
```bash
# Restart backend only
docker-compose restart backend

# View backend logs
docker-compose logs -f backend

# Access backend shell
docker-compose exec backend sh

# Access MongoDB shell
docker-compose exec mongodb mongosh nabha-tele
```

---

## Access the Application

### On Your Computer
```
http://localhost
```

### On Another Device (Same Network)

1. **Find your IP address:**
   ```bash
   # macOS
   ipconfig getifaddr en0
   
   # Linux
   hostname -I | awk '{print $1}'
   
   # Windows
   ipconfig
   ```

2. **Access from phone/tablet:**
   ```
   http://YOUR_IP_ADDRESS
   ```
   Example: `http://192.168.1.11`

---

## Two-Party Video Calls

### Setup for Testing

**Device 1 (Computer):**
1. Open: `http://localhost`
2. Login as Doctor: `priya.singh@nabha.health` / `doctor123`

**Device 2 (Phone/Tablet):**
1. Connect to same Wi-Fi
2. Open: `http://YOUR_IP_ADDRESS`
3. Login as Patient: `123456789012` / OTP: `123456`

**Start Video Call:**
1. Patient books appointment
2. Doctor clicks "Start Call"
3. Patient accepts incoming call
4. Both join Jitsi video room

✅ **Works perfectly with Docker!**

---

## Editing and Modifying

### Make Changes to Code

1. **Edit files normally** in your IDE
2. **Rebuild the changed service:**
   ```bash
   # Frontend changes
   docker-compose build frontend
   docker-compose up -d frontend
   
   # Backend changes
   docker-compose build backend
   docker-compose up -d backend
   ```

3. **Or rebuild everything:**
   ```bash
   docker-compose down
   docker-compose build
   docker-compose up -d
   ```

### Hot Reload for Development

For faster development, use development mode:

```bash
# Stop production containers
docker-compose down

# Start in development mode (with hot reload)
docker-compose -f docker-compose.dev.yml up
```

---

## Moving to Another System

### Export Your Project

**Option 1: Git Clone (Recommended)**
```bash
# On new system
git clone https://github.com/SARVESH-123-coder/TELE-MED.git
cd TELE-MED
./docker-start.sh
```

**Option 2: Copy Files**
```bash
# Zip the project
tar -czf telemed.tar.gz .

# Copy to new system
# Extract and run
tar -xzf telemed.tar.gz
cd TELE-MED
./docker-start.sh
```

**Option 3: Docker Images**
```bash
# Save images
docker save telemed-backend:latest | gzip > backend.tar.gz
docker save telemed-frontend:latest | gzip > frontend.tar.gz

# On new system, load images
docker load < backend.tar.gz
docker load < frontend.tar.gz
docker-compose up -d
```

---

## Troubleshooting

### Port Already in Use

**Change ports in docker-compose.yml:**
```yaml
services:
  frontend:
    ports:
      - "8080:80"  # Change 80 to 8080
  
  backend:
    ports:
      - "5002:5001"  # Change 5001 to 5002
```

### Container Won't Start

```bash
# Check logs
docker-compose logs backend
docker-compose logs frontend

# Restart service
docker-compose restart backend

# Fresh start
docker-compose down -v
docker-compose up -d
```

### Database Issues

```bash
# Access MongoDB
docker-compose exec mongodb mongosh nabha-tele

# Drop and reseed
docker-compose exec mongodb mongosh nabha-tele --eval "db.dropDatabase()"
docker-compose exec backend node seed.js
```

### Can't Access from Phone

```bash
# Check if containers are running
docker-compose ps

# Check firewall (macOS)
sudo pfctl -d

# Verify IP address
ipconfig getifaddr en0
```

---

## Production Deployment

### Deploy to Cloud

**Option 1: Docker Hub + Any VPS**
```bash
# Build and push
docker-compose build
docker tag telemed-backend:latest yourusername/telemed-backend
docker tag telemed-frontend:latest yourusername/telemed-frontend
docker push yourusername/telemed-backend
docker push yourusername/telemed-frontend

# On server
docker-compose pull
docker-compose up -d
```

**Option 2: DigitalOcean App Platform**
- Push to GitHub
- Connect repository
- Auto-deploy from docker-compose.yml

**Option 3: AWS ECS / Azure Container Instances**
- Use docker-compose.yml
- Deploy with one click

---

## Development Workflow

### Daily Development

1. **Start containers:**
   ```bash
   docker-compose up -d
   ```

2. **Make changes** to code

3. **Rebuild changed service:**
   ```bash
   docker-compose build backend
   docker-compose restart backend
   ```

4. **View logs:**
   ```bash
   docker-compose logs -f backend
   ```

5. **Stop when done:**
   ```bash
   docker-compose down
   ```

### Testing Changes

```bash
# Test backend
docker-compose exec backend npm test

# Test frontend
docker-compose exec frontend npm test

# Check backend health
curl http://localhost:5001/api/auth/doctors
```

---

## Container Architecture

```
┌─────────────────────────────────────┐
│         Your Computer               │
│                                     │
│  ┌──────────────────────────────┐  │
│  │   Docker Network             │  │
│  │                              │  │
│  │  ┌────────┐  ┌────────┐     │  │
│  │  │Frontend│  │Backend │     │  │
│  │  │ :80    │  │ :5001  │     │  │
│  │  └───┬────┘  └───┬────┘     │  │
│  │      │           │          │  │
│  │      └───────┬───┘          │  │
│  │              │              │  │
│  │         ┌────▼────┐         │  │
│  │         │ MongoDB │         │  │
│  │         │ :27017  │         │  │
│  │         └─────────┘         │  │
│  └──────────────────────────────┘  │
└─────────────────────────────────────┘
```

---

## Benefits of This Setup

✅ **Portable**: Copy to any system and run
✅ **Consistent**: Same environment everywhere
✅ **Isolated**: No conflicts with other projects
✅ **Easy Updates**: Rebuild and restart
✅ **Production Ready**: Same setup for dev and prod
✅ **Multi-Device**: Works on any device on network
✅ **Video Calls**: Jitsi works perfectly
✅ **Easy Backup**: Just backup docker-compose.yml and code

---

## Quick Reference

```bash
# Start everything
./docker-start.sh

# Stop everything
docker-compose down

# View logs
docker-compose logs -f

# Rebuild after changes
docker-compose build
docker-compose up -d

# Fresh start
docker-compose down -v
./docker-start.sh

# Access from phone
http://YOUR_IP_ADDRESS

# Check status
docker-compose ps
```

---

## Next Steps

1. ✅ Run `./docker-start.sh`
2. ✅ Access `http://localhost`
3. ✅ Test on phone with your IP
4. ✅ Make changes and rebuild
5. ✅ Deploy to cloud when ready

**Your TELE-MED is now fully containerized and portable!** 🚀

