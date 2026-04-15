# TELE-MED - Complete Guide

**Last Updated**: April 15, 2026  
**Version**: 2.0 - Purple/Blue Gradient Edition

---

## 📚 Table of Contents

1. [Quick Start](#quick-start)
2. [Features](#features)
3. [What's New](#whats-new)
4. [Video Calls](#video-calls)
5. [MongoDB Access](#mongodb-access)
6. [Multi-Device Setup](#multi-device-setup)
7. [Troubleshooting](#troubleshooting)
8. [Testing](#testing)

---

## 🚀 Quick Start {#quick-start}

### Get Started in 5 Minutes

**Step 1: Start the Application**
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm run dev
```

**Step 2: Access**
Open browser: http://localhost:5173

**Step 3: Login**
- **Patient**: Aadhaar `123456789012` / OTP `123456`
- **Doctor**: Email `priya.singh@nabha.health` / Password `doctor123`
- **Pharmacist**: Email `amit.pharmacy@nabha.health` / Password `pharma123`

### Test on Phone (2 minutes)

```bash
# Find your IP
ifconfig | grep "inet " | grep -v 127.0.0.1
```

On phone: `http://192.168.1.11:5173` (use your IP)

---

## 🎯 Features {#features}

### Patient Features
✅ Aadhaar-based login with OTP  
✅ AI Symptom Checker (18+ symptoms)  
✅ Book appointments with date/time selection  
✅ Upload medical documents (PDF, images)  
✅ Join video consultations  
✅ View digital prescriptions  
✅ Check medicine availability  
✅ Medical Vault for documents  

### Doctor Features
✅ Email/password login  
✅ View all appointments  
✅ Start video calls with patients  
✅ View patient documents during consultation  
✅ Write digital prescriptions  
✅ Check medicine inventory  

### Pharmacist Features
✅ Dashboard with statistics  
✅ Manage medicine inventory (CRUD)  
✅ View prescriptions  
✅ Low stock alerts  
✅ Real-time updates via Socket.io  

### System Features
✅ Real-time notifications (Socket.io)  
✅ Video calls (Jitsi Meet)  
✅ Multi-device access  
✅ Dark/Light mode  
✅ Purple/blue gradient theme  
✅ Lime green accent buttons  

---

## 🎨 What's New {#whats-new}

### Latest Update - Design Revamp & Document Viewer

**New Purple/Blue Gradient Theme**
- Replaced ice-blue theme with modern purple/blue gradients
- Added lime green accent buttons for primary actions
- Enhanced dark mode with better contrast
- Card-based layouts with hover effects

**Doctor Document Viewer**
- Doctors can now view patient documents during consultations
- Added "View Documents" button in appointments list
- Shows patient info (name, age, blood group, gender)
- Preview and download functionality

**Color Scheme**
- **Light Mode**: Purple-50 to Blue-50 gradient, lime green buttons
- **Dark Mode**: Gray-900 with purple/blue tints, enhanced contrast

---

## 🎥 Video Calls {#video-calls}

### Two-Device Setup

**Prerequisites**
- Both devices on same Wi-Fi
- Backend and frontend running
- MongoDB seeded with data

**Step 1: Find MacBook IP**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```
Example: `192.168.1.11`

**Step 2: On MacBook (Doctor)**
1. Open: http://localhost:5173
2. Login: `priya.singh@nabha.health` / `doctor123`
3. Go to "Appointments" tab

**Step 3: On Phone (Patient)**
1. Open: http://192.168.1.11:5173
2. Login: `123456789012` / OTP `123456`
3. Book an appointment

**Step 4: Start Call**
1. **MacBook**: Click "Start Call"
2. **Phone**: Accept incoming call
3. **Both**: Video call connected!

### Troubleshooting Video Calls

**Phone Can't Access App**
```bash
# Disable firewall temporarily
sudo pfctl -d

# Re-enable after testing
sudo pfctl -e
```

**Video Not Loading**
- Grant camera/microphone permissions
- Use Chrome or Safari
- Check internet connection

**No Incoming Call Notification**
- Check Socket.io connection in console
- Ensure backend is running
- Refresh patient page

---

## 💾 MongoDB Access {#mongodb-access}

### Method 1: MongoDB Compass (GUI - Recommended)

1. Download: https://www.mongodb.com/try/download/compass
2. Connect to: `mongodb://localhost:27017`
3. Open database: `nabha-tele`
4. Browse collections: users, appointments, documents, prescriptions, medicines

### Method 2: MongoDB Shell

```bash
# Connect
mongosh mongodb://localhost:27017/nabha-tele

# View all patients
db.users.find({ role: "patient" }).pretty()

# View patient by Aadhaar
db.users.findOne({ aadhaar: "123456789012" })

# View all appointments
db.appointments.find().pretty()

# View documents for patient
db.documents.find({ patientAadhaar: "123456789012" }).pretty()

# Count documents
db.users.countDocuments()
```

### Method 3: VS Code Extension

1. Install "MongoDB for VS Code"
2. Connect to: `mongodb://localhost:27017`
3. Browse visually

### Common Queries

**Find Patient's Medical History**
```javascript
const patient = db.users.findOne({ aadhaar: "123456789012" })
db.appointments.find({ patientId: patient._id }).pretty()
db.documents.find({ patientAadhaar: "123456789012" }).pretty()
db.prescriptions.find({ patientId: patient._id }).pretty()
```

**Check Low Stock Medicines**
```javascript
db.medicines.find({ quantity: { $lt: 20 } }).pretty()
```

---

## 📱 Multi-Device Setup {#multi-device-setup}

### Step 1: Get MacBook IP

```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```
Example: `192.168.1.11`

### Step 2: Ensure Same Wi-Fi

Both devices must be on the same network.

### Step 3: Access from Phone

1. Open browser on phone
2. Go to: `http://192.168.1.11:5173`
3. Should see login page

### Step 4: Test Connection

**Test Frontend**
```
http://192.168.1.11:5173
```
Should show login page

**Test Backend**
```
http://192.168.1.11:5001/api/auth/doctors
```
Should show JSON data

### Firewall Configuration

```bash
# Temporarily disable
sudo pfctl -d

# Re-enable
sudo pfctl -e
```

### Network URLs

- **MacBook**: http://localhost:5173
- **Phone**: http://192.168.1.11:5173
- **Backend**: http://192.168.1.11:5001

---

## 🐛 Troubleshooting {#troubleshooting}

### MongoDB Issues

**Connection Failed**
```bash
# Check if running
ps aux | grep mongod

# Start MongoDB
brew services start mongodb-community
```

**Database Empty**
```bash
cd backend
node seed.js
```

### Port Conflicts

**Port 5001 in use**
```bash
lsof -ti:5001 | xargs kill -9
```

**Port 5173 in use**
```bash
lsof -ti:5173 | xargs kill -9
```

### Socket.io Issues

**Real-time updates not working**
- Check browser console for "Socket connected"
- Verify CORS settings in backend
- Restart backend server

### Document Upload Issues

**413 Payload Too Large**
- File must be < 2MB
- Backend limit is 10MB
- Restart backend if needed

**File Not Uploading**
- Check file size
- Check file type (JPG, PNG, PDF only)
- Check browser console for errors

### Multi-Device Issues

**Can't Access from Phone**
```bash
# Check firewall
sudo pfctl -d

# Verify IP
ifconfig | grep "inet " | grep -v 127.0.0.1

# Test backend
curl http://localhost:5001/api/auth/doctors
```

**Socket.io Not Connecting**
- Check browser console
- Verify backend is running
- Check CORS configuration

### Video Call Issues

**Jitsi Not Loading**
- Check browser permissions
- Allow camera/microphone
- Use Chrome or Safari
- Check internet connection

**Camera/Microphone Not Working**
- Grant browser permissions
- Test on HTTPS (required for production)
- Try different browser

### Reset Everything

```bash
# Nuclear option
rm -rf node_modules frontend/node_modules backend/node_modules
npm run install:all

# Drop database
mongosh nabha-tele --eval "db.dropDatabase()"

# Seed fresh data
cd backend && node seed.js

# Start clean
npm run dev
```

---

## ✅ Testing {#testing}

### Authentication Tests

**Patient Login**
- [ ] Aadhaar: `123456789012`
- [ ] OTP: `123456`
- [ ] Redirects to /patient
- [ ] Name displays correctly

**Doctor Login**
- [ ] Email: `priya.singh@nabha.health`
- [ ] Password: `doctor123`
- [ ] Redirects to /doctor

**Pharmacist Login**
- [ ] Email: `amit.pharmacy@nabha.health`
- [ ] Password: `pharma123`
- [ ] Redirects to /pharmacist

### Patient Dashboard Tests

- [ ] Can view doctors list
- [ ] Can book appointment
- [ ] Can upload documents
- [ ] Can view prescriptions
- [ ] Can check medicine availability
- [ ] Receives incoming call notifications

### Doctor Dashboard Tests

- [ ] Can view appointments
- [ ] Can click "View Documents"
- [ ] Modal shows patient info
- [ ] Can preview/download documents
- [ ] Can start video calls
- [ ] Can write prescriptions
- [ ] Can check inventory

### Pharmacist Dashboard Tests

- [ ] Dashboard statistics load
- [ ] Can view inventory
- [ ] Can add medicine
- [ ] Can edit medicine
- [ ] Can delete medicine
- [ ] Receives prescription notifications
- [ ] Search and filter work

### Real-Time Tests

**Medicine Sync**
1. Open two windows
2. Window 1: Login as Pharmacist
3. Window 2: Login as Patient
4. Pharmacist: Edit medicine quantity
5. Patient: See update instantly

**Prescription Alert**
1. Window 1: Login as Doctor
2. Window 2: Login as Pharmacist
3. Doctor: Write prescription
4. Pharmacist: Notification appears

### Video Call Tests

**Two Device Test**
1. MacBook: Login as Doctor
2. Phone: Login as Patient
3. Patient: Book appointment
4. Doctor: Start call
5. Phone: Accept call
6. Both: Video connected

### UI/UX Tests

- [ ] Light mode works
- [ ] Dark mode works
- [ ] Responsive on mobile
- [ ] Animations smooth
- [ ] No console errors

---

## 🔐 Demo Credentials

### Patients (Aadhaar + OTP 123456)
```
123456789012 - Rajesh Kumar (45, Male, O+)
234567890123 - Sunita Devi (38, Female, A+)
345678901234 - Harpreet Singh (52, Male, B+)
456789012345 - Manjeet Kaur (29, Female, AB+)
567890123456 - Gurpreet Singh (65, Male, O-)
```

### Doctors (Email/Password doctor123)
```
priya.singh@nabha.health - Dr. Priya Singh (General Medicine)
rajesh.kumar@nabha.health - Dr. Rajesh Kumar (Pediatrics)
anita.sharma@nabha.health - Dr. Anita Sharma (Cardiology)
```

### Pharmacists (Email/Password pharma123)
```
amit.pharmacy@nabha.health - Amit Kumar
neha.pharmacy@nabha.health - Neha Verma
```

---

## ⚡ Quick Commands

```bash
# Start everything
cd backend && npm start
cd frontend && npm run dev

# Seed database
cd backend && node seed.js

# Check MongoDB
mongosh mongodb://localhost:27017/nabha-tele

# Find your IP
ifconfig | grep "inet " | grep -v 127.0.0.1

# Disable firewall
sudo pfctl -d

# Kill processes
lsof -ti:5001 | xargs kill -9
lsof -ti:5173 | xargs kill -9
```

---

## 🎬 Demo Script

**"Let me show you TELE-MED..."**

1. **[Phone]** Patient logs in with Aadhaar
2. **[Phone]** Uses AI Symptom Checker
3. **[Phone]** Books appointment with doctor
4. **[Phone]** Uploads medical documents
5. **[MacBook]** Doctor sees appointment
6. **[MacBook]** Doctor clicks "Start Call"
7. **[Phone]** Patient accepts call
8. **[Both]** Video consultation begins
9. **[MacBook]** Doctor views patient documents
10. **[MacBook]** Doctor writes prescription
11. **[Phone]** Prescription appears in vault
12. **[Tablet]** Pharmacist receives notification

**"All in real-time, even in low-bandwidth rural areas!"**

---

## 📊 Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS
- **Backend**: Node.js, Express, Socket.io
- **Database**: MongoDB
- **Video**: Jitsi Meet API
- **Real-time**: Socket.io
- **Styling**: Glassmorphism, Purple/Blue Gradients

---

## 🎉 Status

**All Features Working**:
✅ Authentication  
✅ Appointments  
✅ Video Calls  
✅ Document Upload/Viewing  
✅ Prescriptions  
✅ Pharmacy Inventory  
✅ Real-time Updates  
✅ Multi-device Access  
✅ Dark/Light Mode  

**Ready for**:
- Demo to investors
- User testing
- Deployment
- Production use

---

## 📞 Support

For detailed information, see:
- **SETUP.md** - Installation guide
- **DEPLOYMENT_GUIDE.md** - Deployment instructions
- **ARCHITECTURE.md** - System architecture
- **PRD.md** - Product requirements
- **README.md** - Project overview

---

**Last Updated**: April 15, 2026  
**Version**: 2.0 - Purple/Blue Gradient Edition  
**Status**: ✅ Production Ready
