# 🚀 TELE-MED - Docker Quick Start

## One-Command Setup

```bash
./docker-start.sh
```

That's it! Your entire TELE-MED platform is now running.

---

## Access

**On your computer:**
```
http://localhost
```

**On your phone (same Wi-Fi):**
```
http://YOUR_IP_ADDRESS
```

Find your IP:
```bash
# macOS
ipconfig getifaddr en0

# Linux
hostname -I | awk '{print $1}'

# Windows
ipconfig
```

---

## Demo Accounts

**Patient (Aadhaar Login):**
- Aadhaar: `123456789012`
- OTP: `123456`

**Doctor (Email Login):**
- Email: `priya.singh@nabha.health`
- Password: `doctor123`

**Pharmacist (Email Login):**
- Email: `amit.pharmacy@nabha.health`
- Password: `pharma123`

---

## Two-Party Video Call Test

### Setup:
1. **Computer**: Login as Doctor
2. **Phone**: Login as Patient (use your IP address)
3. **Patient**: Book appointment
4. **Doctor**: Click "Start Call"
5. **Phone**: Accept incoming call
6. **Both**: Video call connected! 🎥

---

## Making Changes

### Production Mode (Current)
```bash
# Make your code changes
# Then rebuild:
docker-compose build
docker-compose up -d
```

### Development Mode (Hot Reload)
```bash
# Stop production
docker-compose down

# Start development mode
./docker-dev.sh

# Now changes auto-reload!
# Frontend: http://localhost:5173
# Backend: http://localhost:5001
```

---

## Common Commands

```bash
# Start everything
./docker-start.sh

# Stop everything
docker-compose down

# View logs
docker-compose logs -f

# Restart a service
docker-compose restart backend

# Fresh start (delete data)
docker-compose down -v
./docker-start.sh

# Development mode
./docker-dev.sh
```

---

## Moving to Another System

### Method 1: Git Clone (Easiest)
```bash
git clone https://github.com/SARVESH-123-coder/TELE-MED.git
cd TELE-MED
./docker-start.sh
```

### Method 2: Copy Files
```bash
# On current system
tar -czf telemed.tar.gz .

# Copy to new system
# Then:
tar -xzf telemed.tar.gz
cd TELE-MED
./docker-start.sh
```

### Method 3: USB Drive
1. Copy entire TELE-MED folder to USB
2. Plug into new system
3. Run `./docker-start.sh`

---

## System Requirements

**Minimum:**
- Docker installed
- 2GB RAM
- 5GB disk space

**Recommended:**
- 4GB RAM
- 10GB disk space
- Good internet for first build

---

## Troubleshooting

### Port 80 already in use?
Edit `docker-compose.yml`:
```yaml
frontend:
  ports:
    - "8080:80"  # Change to 8080
```
Then access: `http://localhost:8080`

### Can't access from phone?
```bash
# Check firewall (macOS)
sudo pfctl -d

# Verify containers running
docker-compose ps

# Check your IP
ipconfig getifaddr en0
```

### Database issues?
```bash
# Fresh start
docker-compose down -v
./docker-start.sh
```

---

## What's Included?

✅ MongoDB (Database)
✅ Backend API (Node.js)
✅ Frontend (React)
✅ Nginx (Web server)
✅ Socket.io (Real-time)
✅ Jitsi (Video calls)
✅ Demo data pre-loaded

---

## Benefits

✅ **Portable**: Run on any system with Docker
✅ **Consistent**: Same environment everywhere
✅ **Isolated**: No conflicts with other projects
✅ **Easy**: One command to start
✅ **Fast**: No manual setup needed
✅ **Production-ready**: Deploy anywhere

---

## Next Steps

1. ✅ Run `./docker-start.sh`
2. ✅ Open `http://localhost`
3. ✅ Test video calls
4. ✅ Make changes and rebuild
5. ✅ Copy to another system and run

**Your TELE-MED is now fully containerized!** 🎉

For detailed documentation, see `DOCKER_GUIDE.md`
