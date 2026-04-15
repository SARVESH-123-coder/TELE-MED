# 🚀 NABHA TELE - 5-Minute Quickstart

## Prerequisites Check

```bash
# Check Node.js (need v18+)
node --version

# Check npm
npm --version

# Check MongoDB
mongod --version
```

If any are missing, install them first.

---

## 🏃 Fast Setup (3 commands)

```bash
# 1. Install everything
npm run install:all

# 2. Start MongoDB (if not running)
brew services start mongodb-community

# 3. Start the app
./start.sh
```

That's it! Open http://localhost:5173

---

## 🎯 First Test (2 minutes)

### Test 1: Login as Patient
1. Go to http://localhost:5173
2. Enter Aadhaar: `111111111111`
3. Click Continue
4. Enter OTP: `123456`
5. Click Verify & Login
6. ✅ You're in the Patient Dashboard!

### Test 2: View Medicines
1. Click "Pharmacy" in sidebar
2. See list of medicines with prices and stock
3. ✅ Real-time inventory working!

### Test 3: Book Appointment
1. Click "Schedule" in sidebar
2. Click "Book Appointment" for Dr. Priya Singh
3. ✅ Appointment created!

---

## 🎥 Test Video Call (5 minutes)

### On MacBook:
1. Open http://localhost:5173
2. Login as Doctor: `222222222222` / OTP: `123456`
3. Go to "Appointments" tab
4. Click "Start Call" on the appointment

### On Phone:
1. Find your MacBook IP:
   ```bash
   ifconfig | grep "inet " | grep -v 127.0.0.1
   ```
   Example: `192.168.1.5`

2. On phone browser: `http://192.168.1.5:5173`
3. Login as Patient: `111111111111` / OTP: `123456`
4. Accept the incoming call
5. ✅ Video call connected!

---

## 🔄 Test Real-Time Updates (2 minutes)

### Setup:
1. Open two browser windows side-by-side
2. Window 1: Login as Pharmacist (`333333333333`)
3. Window 2: Login as Patient (`111111111111`)

### Test:
1. Pharmacist: Go to "Inventory" tab
2. Pharmacist: Click edit on any medicine
3. Pharmacist: Change quantity to 5
4. Patient: Go to "Pharmacy" tab
5. ✅ Watch it update instantly without refresh!

---

## 📝 Test Prescription Flow (3 minutes)

### As Doctor:
1. Login as Doctor: `222222222222`
2. Go to "Consult" tab
3. Select an appointment from dropdown
4. Fill in:
   - Diagnosis: "Common Cold"
   - Medicine: "Paracetamol 500mg"
   - Dosage: "1 tablet"
   - Duration: "3 days"
5. Click "Submit Prescription"

### As Patient:
1. Login as Patient: `111111111111`
2. Go to "Vault" tab
3. ✅ See your prescription!

### As Pharmacist:
1. Login as Pharmacist: `333333333333`
2. ✅ See notification pop up!
3. Go to "Prescriptions" tab
4. ✅ See the new prescription!

---

## 🎨 Test Dark Mode

1. Click the moon icon in sidebar
2. ✅ Watch the beautiful dark theme!
3. Click sun icon to go back to light mode

---

## 📊 Project Structure Overview

```
nabha-tele/
├── frontend/          # React + Vite + Tailwind
│   ├── src/
│   │   ├── pages/     # Patient, Doctor, Pharmacist dashboards
│   │   ├── components/# Reusable UI components
│   │   └── context/   # Socket.io context
│   └── package.json
│
├── backend/           # Node + Express + MongoDB
│   ├── models/        # Mongoose schemas
│   ├── routes/        # API endpoints
│   ├── server.js      # Main server + Socket.io
│   └── seed.js        # Sample data
│
├── PRD.md            # Product requirements
├── README.md         # Full documentation
├── SETUP.md          # Detailed setup guide
├── FEATURES.md       # Feature documentation
├── TROUBLESHOOTING.md# Debug guide
└── start.sh          # Quick start script
```

---

## 🔑 Demo Accounts Reference

| Role | Aadhaar | OTP | Name |
|------|---------|-----|------|
| Patient | 111111111111 | 123456 | Rajesh Kumar |
| Doctor | 222222222222 | 123456 | Dr. Priya Singh |
| Pharmacist | 333333333333 | 123456 | Amit Pharmacy |

---

## 🎯 8-Hour Build Sprint Checklist

### Hour 1-2: Setup & Auth ✅
- [x] Project structure created
- [x] Authentication working
- [x] Role-based routing
- [x] Glassmorphism UI

### Hour 3-5: Dashboards & Medicine Sync ✅
- [x] Patient dashboard
- [x] Doctor dashboard
- [x] Pharmacist dashboard
- [x] Real-time medicine updates
- [x] Socket.io integration

### Hour 6-7: Scheduling & Video ✅
- [x] Appointment booking
- [x] Video call integration
- [x] Incoming call notifications
- [x] Prescription system

### Hour 8: Testing & Polish
- [ ] Test all user flows
- [ ] Test on multiple devices
- [ ] Test video calls
- [ ] Fix any bugs
- [ ] Deploy (optional)

---

## 🚨 Common First-Time Issues

### Issue: "MongoDB connection failed"
```bash
# Start MongoDB
brew services start mongodb-community
```

### Issue: "Port already in use"
```bash
# Kill processes
lsof -ti:5000 | xargs kill -9
lsof -ti:5173 | xargs kill -9
```

### Issue: "No medicines showing"
```bash
# Seed database
cd backend && npm run seed
```

### Issue: "Phone can't connect"
```bash
# Get your IP
ifconfig | grep "inet " | grep -v 127.0.0.1

# Use IP on phone, not localhost
# Example: http://192.168.1.5:5173
```

---

## 📚 Next Steps

1. ✅ Complete quickstart
2. 📖 Read [FEATURES.md](FEATURES.md) for detailed features
3. 🔧 Read [SETUP.md](SETUP.md) for advanced setup
4. 🐛 Keep [TROUBLESHOOTING.md](TROUBLESHOOTING.md) handy
5. 🚀 Start building!

---

## 💡 Pro Tips

1. **Keep both browser windows open** while developing to see real-time updates
2. **Use browser DevTools** (F12) to debug Socket.io events
3. **Check backend console** for connection logs
4. **Test on phone early** to catch mobile issues
5. **Seed database often** if you're testing data changes

---

## 🎉 You're Ready!

The entire NABHA TELE platform is now set up and ready to use. You have:

✅ Complete authentication system
✅ Three role-based dashboards
✅ Real-time medicine sync
✅ Video consultation system
✅ Prescription management
✅ Beautiful glassmorphism UI
✅ Dark/light mode
✅ Mobile responsive design

**Time to build something amazing for rural Punjab! 🏥**

---

## 📞 Quick Commands Reference

```bash
# Start everything
./start.sh

# Or manually
npm run dev

# Seed database
cd backend && npm run seed

# Reset database
mongosh nabha-tele --eval "db.dropDatabase()"

# Check MongoDB
mongosh nabha-tele
> show collections
> db.medicines.find().pretty()

# Get your IP for phone testing
ifconfig | grep "inet " | grep -v 127.0.0.1
```

Good luck with your 8-hour sprint! 🚀
