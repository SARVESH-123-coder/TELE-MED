# NABHA TELE - Feature Documentation

## 🎨 Design System

### Minimalist Ice Theme

**Light Mode (Ice)**
- Background: Frosted white gradient (ice-50 to ice-100)
- Cards: White with 70% opacity + backdrop blur
- Text: Navy (navy-800)
- Accents: Ice blue (ice-500/600)
- Borders: Semi-translucent white

**Dark Mode (Deep Sea)**
- Background: Navy-black gradient (navy-900 to navy-800)
- Cards: Navy-800 with 70% opacity + backdrop blur
- Text: Ice white (ice-100)
- Accents: Neon teal (ice-400/500)
- Borders: Semi-translucent navy

### Glassmorphism Effects
- `backdrop-filter: blur(12px)` on all cards
- 1px semi-translucent borders
- Floating card shadows
- Smooth transitions on all interactions

## 👥 User Roles & Capabilities

### 1. Patient

#### Authentication
- Login with 12-digit Aadhaar number
- OTP verification (mock: 123456)
- Auto-redirect to patient dashboard

#### Schedule Tab
- View all available doctors
- See doctor specializations
- Book appointments with one click
- Select date and time slots

#### Consult Tab
- View all scheduled appointments
- See appointment status (scheduled/in-progress/completed)
- Receive incoming call notifications
- Join video consultations instantly
- Real-time call alerts via Socket.io

#### Pharmacy Tab
- Browse complete medicine inventory
- Check real-time stock availability
- View medicine prices
- See stock status (In Stock/Low Stock/Out of Stock)
- Auto-updates when pharmacist changes inventory

#### Vault Tab
- Access all past prescriptions
- View diagnosis and treatment history
- See prescribed medicines with dosage
- Digital prescription storage
- Organized by date

### 2. Doctor

#### Authentication
- Login with 12-digit Aadhaar number
- OTP verification (mock: 123456)
- Auto-redirect to doctor dashboard

#### Appointments Tab
- View all scheduled appointments
- See patient details
- Check appointment status
- Start video calls with patients
- One-click call initiation
- Real-time appointment notifications

#### Consult Tab
- Write digital prescriptions
- Select appointment from dropdown
- Enter diagnosis
- Add multiple medicines with dosage and duration
- Add treatment notes
- Submit prescription (syncs to patient & pharmacist)

#### Inventory Tab
- View complete medicine inventory
- Check stock levels before prescribing
- See medicine availability status
- Real-time stock updates
- Prevent prescribing out-of-stock medicines

### 3. Pharmacist

#### Authentication
- Login with 12-digit Aadhaar number
- OTP verification (mock: 123456)
- Auto-redirect to pharmacist dashboard

#### Inventory Tab
- Full CRUD operations on medicines
- Add new medicines with details:
  - Name
  - Quantity
  - Price
  - Expiry date
- Edit existing medicine details
- Update stock quantities
- Delete medicines
- Auto-status calculation:
  - Quantity ≥ 20: "In Stock"
  - Quantity < 20: "Low Stock"
  - Quantity = 0: "Out of Stock"
- Real-time broadcast to all users

#### Prescriptions Tab
- View all prescriptions from doctors
- See patient and doctor details
- Check prescribed medicines
- Real-time prescription alerts
- Notification when doctor writes prescription
- Verify medicine availability

## 🔄 Real-Time Features

### Medicine Sync Engine
**How it works:**
1. Pharmacist updates medicine quantity
2. Backend saves to MongoDB
3. Socket.io broadcasts `medicine-updated` event
4. All connected clients receive update
5. Patient and Doctor views refresh automatically
6. No page reload required

**Events:**
- `medicine-updated`: Inventory changed
- `medicine-deleted`: Medicine removed

### Prescription Alerts
**How it works:**
1. Doctor submits prescription
2. Backend saves to MongoDB
3. Socket.io emits `new-prescription` to all pharmacists
4. Pharmacist receives instant notification
5. Patient receives `prescription-received` event
6. Prescription appears in both dashboards

**Events:**
- `new-prescription`: New Rx from doctor
- `prescription-received`: Patient notification

### Video Call Signaling
**How it works:**
1. Doctor clicks "Start Call" on appointment
2. Backend generates unique Jitsi room ID
3. Socket.io sends `incoming-call` to patient's socket
4. Patient sees modal with doctor name
5. Patient accepts → both join same Jitsi room
6. Video consultation begins

**Events:**
- `incoming-call`: Doctor initiated call
- Includes: appointmentId, doctorName, videoRoomId

### Appointment Notifications
**How it works:**
1. Patient books appointment
2. Backend saves to MongoDB
3. Socket.io emits `new-appointment` to doctor
4. Doctor sees new appointment instantly
5. No refresh needed

**Events:**
- `new-appointment`: Patient booked slot

## 🎥 Video Consultation System

### Technology
- **Jitsi Meet API**: Open-source, low-bandwidth optimized
- **No WebRTC coding**: Jitsi handles all video/audio
- **Unique room IDs**: Format `Nabha_{appointmentId}`

### Flow

1. **Doctor Initiates**
   - Clicks "Start Call" button
   - Backend creates video room
   - Updates appointment status to "in-progress"

2. **Patient Receives**
   - Incoming call modal appears
   - Shows doctor name
   - Options: Accept or Decline

3. **Video Connection**
   - Both users join same Jitsi room
   - Embedded in iframe
   - Full video controls (mute, camera, screen share)

4. **Call End**
   - Either party can close
   - Appointment remains for prescription writing

### Features
- Audio/video controls
- Screen sharing
- Chat functionality
- Recording (optional)
- Low-bandwidth mode
- Mobile responsive

## 📊 Data Models

### User
```javascript
{
  aadhaar: String (12 digits, unique),
  name: String,
  role: 'patient' | 'doctor' | 'pharmacist',
  phone: String,
  specialization: String (doctors only),
  availability: Array (doctors only)
}
```

### Medicine
```javascript
{
  name: String,
  quantity: Number,
  price: Number,
  expiryDate: Date,
  status: 'In Stock' | 'Low Stock' | 'Out of Stock'
}
```

### Appointment
```javascript
{
  patientId: ObjectId (ref: User),
  doctorId: ObjectId (ref: User),
  date: Date,
  timeSlot: String,
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled',
  videoRoomId: String,
  symptoms: String
}
```

### Prescription
```javascript
{
  appointmentId: ObjectId (ref: Appointment),
  patientId: ObjectId (ref: User),
  doctorId: ObjectId (ref: User),
  medicines: [{
    medicineId: ObjectId (ref: Medicine),
    name: String,
    dosage: String,
    duration: String
  }],
  diagnosis: String,
  notes: String
}
```

## 🔐 Security Features

### Mock Authentication
- 12-digit Aadhaar validation
- OTP verification (123456 for demo)
- Role-based routing
- Protected dashboard routes
- Session persistence via localStorage

### Production Recommendations
- Implement real Aadhaar API integration
- Add JWT token authentication
- Enable HTTPS for video calls
- Add rate limiting
- Implement proper session management
- Add CORS whitelist
- Encrypt sensitive data

## 🌐 Network Optimization

### Low-Bandwidth Features
- Glassmorphism uses CSS (no images)
- Minimal API calls
- Socket.io for efficient real-time updates
- Jitsi's adaptive bitrate
- Lazy loading components
- Optimized bundle size

### Performance
- Vite for fast builds
- React lazy loading
- MongoDB indexing
- Socket.io connection pooling
- Efficient re-renders

## 📱 Mobile Responsiveness

### Design Considerations
- Touch-friendly buttons
- Readable text sizes
- Responsive grid layouts
- Mobile-optimized video player
- Swipe-friendly modals
- Network-aware features

### Testing
- Test on actual mobile devices
- Verify video calls on 3G/4G
- Check touch interactions
- Validate form inputs
- Test landscape/portrait modes

## 🚀 Deployment Checklist

- [ ] Update MongoDB URI to production
- [ ] Set NODE_ENV to production
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Add real authentication
- [ ] Setup monitoring
- [ ] Add error tracking
- [ ] Configure backups
- [ ] Load testing
- [ ] Security audit

## 📈 Future Enhancements

### Phase 2
- [ ] SMS notifications
- [ ] Payment integration
- [ ] Lab reports upload
- [ ] Multi-language support (Punjabi)
- [ ] Voice commands
- [ ] Offline mode

### Phase 3
- [ ] AI symptom checker
- [ ] Medicine delivery tracking
- [ ] Health records integration
- [ ] Insurance claims
- [ ] Analytics dashboard
- [ ] Mobile apps (iOS/Android)

## 🎯 Success Metrics

### User Engagement
- Appointment booking rate
- Video call completion rate
- Prescription fulfillment rate
- User retention

### Performance
- Page load time < 2s
- Video call latency < 200ms
- Real-time update delay < 100ms
- API response time < 500ms

### Business
- Active users per day
- Consultations per doctor
- Medicine inventory turnover
- Patient satisfaction score
