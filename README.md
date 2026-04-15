# 🏥 TELE-MED - Rural Healthcare Platform

> A high-performance, low-bandwidth telemedicine platform connecting rural Punjab to healthcare.

[![Built with React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6+-brightgreen.svg)](https://www.mongodb.com/)
[![Socket.io](https://img.shields.io/badge/Socket.io-4-black.svg)](https://socket.io/)

---

## 🚀 Quick Start (3 Commands)

### Option 1: Docker (Recommended - Easiest!)

```bash
./docker-start.sh
```

**Open**: http://localhost

✅ **Portable** - Run on any system with Docker
✅ **Consistent** - Same environment everywhere  
✅ **Easy** - One command to start everything

See **START_HERE.md** for Docker quick start!

### Option 2: Traditional Setup

```bash
npm run install:all              # Install all dependencies
brew services start mongodb-community  # Start MongoDB
./start.sh                       # Launch the app
```

**Open**: http://localhost:5173
**Backend API**: http://localhost:5001

**Demo Accounts**:
- Patient: `111111111111` / OTP: `123456`
- Doctor: `222222222222` / OTP: `123456`
- Pharmacist: `333333333333` / OTP: `123456`

---

## 📚 Documentation Hub

| Document | Purpose | Read Time |
|----------|---------|-----------|
| **[START_HERE.md](START_HERE.md)** | 🐳 Docker quick start (30 seconds!) | 1 min |
| **[CONTAINERIZATION_COMPLETE.md](CONTAINERIZATION_COMPLETE.md)** | Complete Docker guide | 10 min |
| **[QUICK_START_DOCKER.md](QUICK_START_DOCKER.md)** | Docker basics | 5 min |
| **[DOCKER_GUIDE.md](DOCKER_GUIDE.md)** | Advanced Docker usage | 15 min |
| **[GUIDE.md](GUIDE.md)** | Complete application guide | 15 min |
| **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** | Project overview | 10 min |
| **[SETUP.md](SETUP.md)** | Traditional setup guide | 20 min |
| **[ARCHITECTURE.md](ARCHITECTURE.md)** | System architecture | 15 min |
| **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** | Deployment options | 20 min |
| **[PRD.md](PRD.md)** | Product requirements | 10 min |

---

## 🎯 What's Included

### ✅ Complete Features
- 🔐 Mock Aadhaar authentication with OTP
- 👥 3 role-based dashboards (Patient, Doctor, Pharmacist)
- 📅 Appointment booking system
- 🎥 Video consultations via Jitsi Meet
- 💊 Real-time medicine inventory management
- 📋 Digital prescription system
- 🔄 Socket.io real-time updates
- 🎨 Glassmorphism UI with dark/light modes
- 📱 Mobile responsive design

### 🎨 Design System
- **Light Mode (Ice)**: Frosted white, navy text
- **Dark Mode (Deep Sea)**: Navy-black, neon teal accents
- **Glassmorphism**: Backdrop blur, floating cards, smooth transitions

---

## 🏥 TELE-MED - Rural Healthcare Platform

A high-performance, low-bandwidth telemedicine platform connecting rural Punjab to healthcare.

## Features

### Patient Dashboard
- Schedule appointments with available doctors
- Join video consultations via Jitsi
- View real-time medicine availability
- Access digital prescriptions and medical history

### Doctor Dashboard
- View and manage appointments
- Initiate video calls with patients
- Write digital prescriptions
- Check medicine inventory before prescribing

### Pharmacist Dashboard
- Full CRUD operations on medicine inventory
- Real-time alerts for new prescriptions
- Auto-flagging of low stock items (< 20 units)
- View all prescriptions

## Tech Stack

- **Frontend**: React + Vite, Tailwind CSS (Glassmorphism design)
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Real-time**: Socket.io
- **Video**: Jitsi Meet API

## Installation

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally or connection string)

### Setup

1. Clone the repository and install dependencies:
```bash
npm run install:all
```

2. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection:
```
MONGODB_URI=mongodb://localhost:27017/nabha-tele
PORT=5000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Start the application:
```bash
npm run dev
```

This will start:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## Demo Accounts

### Patient
- Aadhaar: `111111111111`
- OTP: `123456`

### Doctor
- Aadhaar: `222222222222`
- OTP: `123456`

### Pharmacist
- Aadhaar: `333333333333`
- OTP: `123456`

## Testing on Multiple Devices

To test the video call feature between devices (e.g., MacBook and Phone):

1. Find your MacBook's IP address:
   - Go to System Settings > Network
   - Note your IP (e.g., 192.168.1.5)

2. Start the application on your MacBook:
```bash
npm run dev
```

3. On your phone's browser, navigate to:
```
http://192.168.1.5:5173
```

4. Log in as Doctor on MacBook and Patient on phone
5. Doctor initiates a call, Patient receives incoming call notification
6. Both join the same Jitsi room for video consultation

## Key Features

### Real-Time Updates
- Medicine inventory updates broadcast instantly to all users
- Prescription notifications sent to pharmacists immediately
- Incoming call alerts for patients

### Video Consultation
- Low-bandwidth optimized Jitsi integration
- Unique room IDs for each appointment
- Seamless call initiation and acceptance flow

### Medicine Sync Engine
- Pharmacist updates inventory → Real-time sync to Doctor & Patient views
- Auto-status updates (In Stock / Low Stock / Out of Stock)
- Stock threshold: < 20 units = Low Stock

### Glassmorphism UI
- Light Mode (Ice): Frosted white with navy text
- Dark Mode (Deep Sea): Navy-black with neon teal accents
- Backdrop blur effects for modern aesthetic

## Project Structure

```
nabha-tele/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── IncomingCallModal.jsx
│   │   │   └── VideoCall.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── PatientDashboard.jsx
│   │   │   ├── DoctorDashboard.jsx
│   │   │   └── PharmacistDashboard.jsx
│   │   ├── context/
│   │   │   └── SocketContext.jsx
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Medicine.js
│   │   ├── Appointment.js
│   │   └── Prescription.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── medicine.js
│   │   ├── appointment.js
│   │   └── prescription.js
│   ├── server.js
│   └── package.json
├── PRD.md
├── .env.example
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Mock Aadhaar login
- `POST /api/auth/verify-otp` - Verify OTP (123456)
- `GET /api/auth/doctors` - Get all doctors

### Medicines
- `GET /api/medicines` - Get all medicines
- `POST /api/medicines` - Create medicine
- `PUT /api/medicines/:id` - Update medicine
- `DELETE /api/medicines/:id` - Delete medicine

### Appointments
- `GET /api/appointments/user/:userId` - Get user appointments
- `POST /api/appointments` - Create appointment
- `POST /api/appointments/:id/start-call` - Start video call
- `PUT /api/appointments/:id/status` - Update status

### Prescriptions
- `GET /api/prescriptions/patient/:patientId` - Get patient prescriptions
- `GET /api/prescriptions` - Get all prescriptions
- `POST /api/prescriptions` - Create prescription

## Socket.io Events

### Client → Server
- `register` - Register user with socket connection

### Server → Client
- `medicine-updated` - Medicine inventory changed
- `medicine-deleted` - Medicine removed
- `new-appointment` - New appointment created
- `incoming-call` - Doctor initiated video call
- `new-prescription` - Prescription created
- `prescription-received` - Patient received prescription

## Development Timeline

- **Hr 1-2**: Design & Auth ✅
- **Hr 3-5**: Dashboards & Medicine Sync ✅
- **Hr 6-7**: Scheduling & Video Integration ✅
- **Hr 8**: Testing & Bug Fixes

## License

MIT

## Author

Sarvesh - Building for rural healthcare access in Punjab


---

## 🔄 Git Workflow

### Auto-Commit Script
Use the provided script for quick commits:

```bash
./git-auto-commit.sh "Your commit message"
```

### Manual Git Commands
```bash
# Stage changes
git add -A

# Commit
git commit -m "Your message"

# Push to GitHub
git push origin main

# Pull latest changes
git pull origin main

# Check status
git status
```

### Repository
**GitHub**: https://github.com/SARVESH-123-coder/TELE-MED.git

---

## 🎯 Current Status

✅ **Application Running**
- Frontend: http://localhost:5173
- Backend: http://localhost:5001
- MongoDB: Connected
- Socket.io: Active

✅ **Git Repository**
- Initial commit pushed
- Auto-commit script ready
- All documentation included

✅ **Ready for Development**
- All dependencies installed
- Database seeded with sample data
- Demo accounts configured
- Multi-device testing ready

---

## 📱 Access on Phone

Your local IP: `192.168.1.11`

On your phone (same Wi-Fi):
- Open: http://192.168.1.11:5173
- Login with demo accounts
- Test video calls with MacBook

---

## 🛠️ Development Commands

```bash
# Start development servers
npm run dev

# Seed database
cd backend && npm run seed

# Auto-commit changes
./git-auto-commit.sh "Feature: Added new functionality"

# Check running processes
lsof -ti:5173  # Frontend
lsof -ti:5001  # Backend

# Kill processes if needed
lsof -ti:5173 | xargs kill -9
lsof -ti:5001 | xargs kill -9
```

---

## 🎉 You're All Set!

Your TELE-MED platform is now:
- ✅ Fully installed and running
- ✅ **Fully containerized with Docker** 🐳
- ✅ **Portable to any system**
- ✅ Connected to GitHub
- ✅ Ready for development
- ✅ Ready for testing
- ✅ Ready for demo
- ✅ **Easy to edit with hot reload**

**Next Steps:**
1. Open http://localhost in your browser
2. Login with demo accounts
3. Test all features
4. **Test video calls on phone** (use your IP address)
5. **Try development mode:** `./docker-dev.sh`
6. Make changes and use `./git-auto-commit.sh` to commit
7. Deploy when ready!

**See START_HERE.md for Docker quick start!** 🚀

Good luck with your 8-hour sprint! 🚀
