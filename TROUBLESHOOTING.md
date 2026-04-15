# NABHA TELE - Troubleshooting Guide

## Common Issues & Solutions

### 🔴 Installation Issues

#### Problem: `npm run install:all` fails
**Solution:**
```bash
# Install root dependencies first
npm install

# Then install frontend
cd frontend && npm install && cd ..

# Then install backend
cd backend && npm install && cd ..
```

#### Problem: Node version incompatibility
**Solution:**
```bash
# Check Node version (need v18+)
node --version

# Update Node if needed
brew upgrade node
```

---

### 🔴 MongoDB Issues

#### Problem: "MongoDB connection failed"
**Symptoms:**
- Backend crashes on startup
- Error: "ECONNREFUSED 127.0.0.1:27017"

**Solution:**
```bash
# Check if MongoDB is running
ps aux | grep mongod

# If not running, start it
brew services start mongodb-community

# Or run directly
mongod --config /usr/local/etc/mongod.conf
```

#### Problem: "Database not found"
**Solution:**
```bash
# MongoDB creates database automatically
# Just seed the data
cd backend
npm run seed
```

#### Problem: Can't connect to MongoDB Atlas
**Solution:**
```bash
# Update .env with correct connection string
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nabha-tele

# Whitelist your IP in MongoDB Atlas
# Network Access > Add IP Address > Add Current IP
```

---

### 🔴 Port Conflicts

#### Problem: "Port 5000 already in use"
**Solution:**
```bash
# Find process using port 5000
lsof -ti:5000

# Kill the process
lsof -ti:5000 | xargs kill -9

# Or use different port in .env
PORT=5001
```

#### Problem: "Port 5173 already in use"
**Solution:**
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Or change Vite port in frontend/vite.config.js
server: {
  port: 5174
}
```

---

### 🔴 Socket.io Connection Issues

#### Problem: Real-time updates not working
**Symptoms:**
- Medicine updates don't appear instantly
- No incoming call notifications
- Prescription alerts missing

**Solution:**
```bash
# Check backend console for socket connections
# Should see: "User connected: [socket-id]"

# Check browser console
# Should see: "Socket connected"

# Verify CORS settings in backend/server.js
cors: {
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}
```

#### Problem: Socket disconnects frequently
**Solution:**
```javascript
// In frontend/src/context/SocketContext.jsx
// Add reconnection config
const newSocket = io('http://localhost:5000', {
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionAttempts: 5
});
```

---

### 🔴 Video Call Issues

#### Problem: Jitsi not loading
**Symptoms:**
- Black screen when joining call
- Error: "JitsiMeetExternalAPI is not defined"

**Solution:**
```html
<!-- Verify script in frontend/index.html -->
<script src="https://meet.jit.si/external_api.js"></script>

<!-- Check browser console for script load errors -->
```

#### Problem: Camera/microphone not working
**Solution:**
1. Check browser permissions
2. Allow camera/microphone access
3. Test on HTTPS (required for production)
4. Try different browser (Chrome recommended)

#### Problem: Video call doesn't connect
**Solution:**
```javascript
// Check videoRoomId is generated correctly
// Backend: appointments/:id/start-call
console.log('Room ID:', videoRoomId);

// Verify both users join same room
// Check Jitsi console logs
```

---

### 🔴 Authentication Issues

#### Problem: "Invalid Aadhaar number"
**Solution:**
- Ensure exactly 12 digits
- Use demo accounts:
  - Patient: 111111111111
  - Doctor: 222222222222
  - Pharmacist: 333333333333

#### Problem: "Invalid OTP"
**Solution:**
- Use mock OTP: 123456
- Check backend route: /api/auth/verify-otp

#### Problem: User not redirecting after login
**Solution:**
```javascript
// Check localStorage
localStorage.getItem('user')

// Verify role-based routing in App.jsx
// Should redirect to /{role} after login
```

---

### 🔴 Multi-Device Testing Issues

#### Problem: Phone can't access app
**Symptoms:**
- "Can't reach this page" on phone
- Connection timeout

**Solution:**
```bash
# 1. Verify same Wi-Fi network
# 2. Get MacBook IP
ifconfig | grep "inet " | grep -v 127.0.0.1

# 3. Check firewall
# System Settings > Network > Firewall
# Allow incoming connections

# 4. Use IP address, not localhost
# Phone: http://192.168.1.5:5173

# 5. Restart Vite with --host flag (already in config)
npm run dev
```

#### Problem: Video call works on MacBook but not phone
**Solution:**
1. Check mobile browser (use Chrome/Safari)
2. Allow camera/microphone permissions
3. Test on HTTPS (Jitsi requires secure context)
4. Check mobile data/Wi-Fi speed
5. Try Jitsi mobile app as fallback

---

### 🔴 Data Not Showing

#### Problem: Empty dashboards
**Solution:**
```bash
# Seed the database
cd backend
npm run seed

# Create test appointment manually
# Login as patient and book appointment
```

#### Problem: Medicines not appearing
**Solution:**
```bash
# Check MongoDB
mongosh nabha-tele
db.medicines.find().pretty()

# If empty, seed again
npm run seed
```

#### Problem: Prescriptions not showing
**Solution:**
1. Complete a full workflow:
   - Patient books appointment
   - Doctor starts call
   - Doctor writes prescription
2. Check Socket.io events in browser console
3. Verify prescription route: GET /api/prescriptions/patient/:id

---

### 🔴 UI/Styling Issues

#### Problem: Glassmorphism not working
**Solution:**
```bash
# Ensure Tailwind is configured
# Check frontend/tailwind.config.js exists

# Rebuild Tailwind
cd frontend
npm run dev
```

#### Problem: Dark mode not working
**Solution:**
```javascript
// Check if 'dark' class is added to <html>
document.documentElement.classList.toggle('dark');

// Verify Tailwind dark mode config
darkMode: 'class'
```

---

### 🔴 Performance Issues

#### Problem: Slow page loads
**Solution:**
```bash
# Check bundle size
cd frontend
npm run build
# Look for large chunks

# Optimize imports
# Use lazy loading for routes
const PatientDashboard = lazy(() => import('./pages/PatientDashboard'));
```

#### Problem: High memory usage
**Solution:**
```bash
# Check for memory leaks
# Clean up Socket.io listeners
useEffect(() => {
  socket.on('event', handler);
  return () => socket.off('event', handler);
}, [socket]);
```

---

### 🔴 Development Issues

#### Problem: Hot reload not working
**Solution:**
```bash
# Frontend: Check Vite HMR
# Should see updates instantly

# Backend: Check nodemon
# Should restart on file changes

# If not working, restart dev server
npm run dev
```

#### Problem: Changes not reflecting
**Solution:**
```bash
# Clear browser cache
# Hard refresh: Cmd+Shift+R (Mac)

# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

---

## 🐛 Debugging Tips

### Enable Verbose Logging

**Backend:**
```javascript
// In server.js
mongoose.set('debug', true);

// Socket.io debug
const io = new Server(httpServer, {
  cors: { /* ... */ },
  debug: true
});
```

**Frontend:**
```javascript
// In SocketContext.jsx
socket.on('connect', () => {
  console.log('✅ Socket connected:', socket.id);
});

socket.on('disconnect', () => {
  console.log('❌ Socket disconnected');
});

socket.onAny((event, ...args) => {
  console.log('📡 Socket event:', event, args);
});
```

### Check Network Requests

1. Open browser DevTools (F12)
2. Go to Network tab
3. Filter by XHR/Fetch
4. Check API responses
5. Look for 4xx/5xx errors

### Monitor Socket Events

```javascript
// Add to any component
useEffect(() => {
  if (socket) {
    socket.onAny((event, data) => {
      console.log(`📡 ${event}:`, data);
    });
  }
}, [socket]);
```

### Database Inspection

```bash
# Connect to MongoDB
mongosh nabha-tele

# Check collections
show collections

# Count documents
db.users.countDocuments()
db.medicines.countDocuments()
db.appointments.countDocuments()
db.prescriptions.countDocuments()

# Find specific data
db.users.find({ role: 'doctor' }).pretty()
db.medicines.find({ status: 'Low Stock' }).pretty()
```

---

## 🆘 Getting Help

### Check Logs

**Backend logs:**
```bash
# Should show:
# ✅ MongoDB Connected
# 🚀 Server running on port 5000
# User connected: [socket-id]
```

**Frontend console:**
```bash
# Should show:
# Socket connected
# No CORS errors
# No 404 errors
```

### Common Error Messages

| Error | Meaning | Solution |
|-------|---------|----------|
| ECONNREFUSED | Can't connect to server | Start backend |
| CORS error | Cross-origin blocked | Check CORS config |
| 404 Not Found | Route doesn't exist | Check API endpoint |
| 401 Unauthorized | Auth failed | Check login flow |
| 500 Server Error | Backend crash | Check backend logs |

### Reset Everything

```bash
# Nuclear option - start fresh
rm -rf node_modules frontend/node_modules backend/node_modules
rm -rf frontend/dist
npm run install:all

# Drop database
mongosh nabha-tele --eval "db.dropDatabase()"

# Seed fresh data
cd backend && npm run seed && cd ..

# Start clean
npm run dev
```

---

## 📞 Support Checklist

Before asking for help, verify:

- [ ] Node.js v18+ installed
- [ ] MongoDB running
- [ ] All dependencies installed
- [ ] .env file exists and configured
- [ ] No port conflicts
- [ ] Browser console checked
- [ ] Backend logs checked
- [ ] Same Wi-Fi for multi-device testing
- [ ] Firewall allows connections
- [ ] Camera/microphone permissions granted

---

## 🎯 Quick Fixes

```bash
# Restart everything
pkill -f node
brew services restart mongodb-community
npm run dev

# Clear all caches
rm -rf node_modules/.cache
rm -rf frontend/node_modules/.cache
rm -rf backend/node_modules/.cache

# Reset database
mongosh nabha-tele --eval "db.dropDatabase()"
cd backend && npm run seed

# Fresh install
rm -rf node_modules frontend/node_modules backend/node_modules
npm run install:all
```

Good luck! 🚀
