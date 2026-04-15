# NABHA TELE - Quick Setup Guide

## Step-by-Step Installation

### 1. Install Dependencies

From the root directory:

```bash
npm run install:all
```

This installs dependencies for root, frontend, and backend.

### 2. Setup Environment

Create `.env` file in root directory:

```bash
MONGODB_URI=mongodb://localhost:27017/nabha-tele
PORT=5000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Start MongoDB

Make sure MongoDB is running:

```bash
# macOS with Homebrew
brew services start mongodb-community

# Or run directly
mongod
```

### 4. Seed Database (Optional)

Populate the database with sample medicines:

```bash
cd backend
npm run seed
cd ..
```

### 5. Start the Application

From root directory:

```bash
npm run dev
```

This starts both frontend (port 5173) and backend (port 5000).

## Access the Application

Open your browser and go to: http://localhost:5173

## Test Accounts

### Patient Account
- **Aadhaar**: 111111111111
- **OTP**: 123456
- **Name**: Rajesh Kumar

### Doctor Account
- **Aadhaar**: 222222222222
- **OTP**: 123456
- **Name**: Dr. Priya Singh
- **Specialization**: General Medicine

### Pharmacist Account
- **Aadhaar**: 333333333333
- **OTP**: 123456
- **Name**: Amit Pharmacy

## Testing Video Calls on Multiple Devices

### Setup for MacBook + Phone Testing

1. **Find your MacBook's IP address**:
   ```bash
   ifconfig | grep "inet " | grep -v 127.0.0.1
   ```
   Or go to: System Settings > Network > Wi-Fi > Details
   
   Example IP: `192.168.1.5`

2. **Start the app on MacBook**:
   ```bash
   npm run dev
   ```

3. **On your phone**:
   - Connect to the same Wi-Fi network
   - Open browser (Chrome/Safari)
   - Navigate to: `http://192.168.1.5:5173`

4. **Test the video call**:
   - MacBook: Login as Doctor (222222222222)
   - Phone: Login as Patient (111111111111)
   - Patient: Book an appointment
   - Doctor: Click "Start Call" on the appointment
   - Phone: Accept the incoming call
   - Both devices join the Jitsi video room

## Workflow Testing

### Complete Patient Journey

1. **Login as Patient** (111111111111)
2. Go to **Schedule** tab
3. Click **Book Appointment** with Dr. Priya Singh
4. Go to **Consult** tab to see your appointment
5. Wait for doctor to start the call
6. Accept incoming call and join video consultation
7. After consultation, go to **Vault** tab to see prescription
8. Go to **Pharmacy** tab to check medicine availability

### Complete Doctor Journey

1. **Login as Doctor** (222222222222)
2. Go to **Appointments** tab to see scheduled appointments
3. Click **Start Call** to initiate video consultation
4. After call, go to **Consult** tab
5. Select the appointment from dropdown
6. Fill in diagnosis and medicines
7. Click **Submit Prescription**
8. Check **Inventory** tab to verify medicine stock

### Complete Pharmacist Journey

1. **Login as Pharmacist** (333333333333)
2. Go to **Inventory** tab
3. Click **Add Medicine** to add new stock
4. Edit existing medicine quantities by clicking edit icon
5. Watch for real-time notifications when doctors write prescriptions
6. Go to **Prescriptions** tab to see all prescriptions
7. Verify medicine availability for prescriptions

## Real-Time Features to Test

### Medicine Sync
1. Open two browser windows
2. Login as Pharmacist in one, Patient in another
3. Pharmacist: Update medicine quantity
4. Patient: See instant update in Pharmacy tab (no refresh needed)

### Prescription Alerts
1. Login as Pharmacist
2. In another window, login as Doctor
3. Doctor: Write a prescription
4. Pharmacist: Receive instant notification

### Video Call Signaling
1. Login as Patient on phone
2. Login as Doctor on MacBook
3. Doctor: Start video call
4. Patient: Receive incoming call modal instantly

## Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Start MongoDB
brew services start mongodb-community
```

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

### Socket.io Not Connecting
- Check if backend is running on port 5000
- Verify FRONTEND_URL in .env matches your frontend URL
- Check browser console for connection errors

### Video Call Not Working
- Ensure Jitsi script is loaded (check browser console)
- Allow camera/microphone permissions
- Test on HTTPS in production (Jitsi requires secure context)

### Phone Can't Connect
- Ensure phone and MacBook are on same Wi-Fi
- Check firewall settings (allow port 5173 and 5000)
- Use IP address, not localhost
- Try disabling VPN if active

## Development Tips

### Hot Reload
Both frontend and backend support hot reload:
- Frontend: Vite HMR (instant updates)
- Backend: Nodemon (auto-restart on file changes)

### Database Inspection
```bash
# Connect to MongoDB shell
mongosh

# Use the database
use nabha-tele

# View collections
show collections

# Query medicines
db.medicines.find().pretty()

# Query appointments
db.appointments.find().pretty()
```

### Clear Database
```bash
mongosh nabha-tele --eval "db.dropDatabase()"
```

Then re-seed:
```bash
cd backend && npm run seed
```

## Production Deployment

### Environment Variables
Update `.env` for production:
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/nabha-tele
PORT=5000
FRONTEND_URL=https://your-domain.com
NODE_ENV=production
```

### Build Frontend
```bash
cd frontend
npm run build
```

### Serve Static Files
Update backend to serve frontend build:
```javascript
app.use(express.static('../frontend/dist'));
```

## Next Steps

1. ✅ Complete basic setup
2. ✅ Test all three user roles
3. ✅ Test video calls on multiple devices
4. ✅ Verify real-time updates
5. 🚀 Deploy to production
6. 📱 Test on actual rural network conditions
7. 🎨 Customize branding and colors
8. 🔐 Implement real Aadhaar integration
9. 📊 Add analytics and reporting
10. 🏥 Integrate with hospital systems

Good luck with your 8-hour build sprint! 🚀
