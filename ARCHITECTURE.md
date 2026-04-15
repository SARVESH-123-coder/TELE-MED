# NABHA TELE - System Architecture

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Patient    │  │    Doctor    │  │  Pharmacist  │      │
│  │  Dashboard   │  │  Dashboard   │  │  Dashboard   │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
│         │                  │                  │              │
│         └──────────────────┴──────────────────┘              │
│                            │                                 │
│                   React + Vite + Tailwind                    │
│                   Socket.io Client                           │
│                                                               │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            │ HTTP/WebSocket
                            │
┌───────────────────────────┴─────────────────────────────────┐
│                      SERVER LAYER                            │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Express.js Server                       │    │
│  │                                                       │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐          │    │
│  │  │   Auth   │  │ Medicine │  │Appointment│          │    │
│  │  │  Routes  │  │  Routes  │  │  Routes   │          │    │
│  │  └──────────┘  └──────────┘  └──────────┘          │    │
│  │                                                       │    │
│  │  ┌──────────────────────────────────────┐           │    │
│  │  │      Socket.io Server                │           │    │
│  │  │  - Real-time events                  │           │    │
│  │  │  - User connection management        │           │    │
│  │  │  - Event broadcasting                │           │    │
│  │  └──────────────────────────────────────┘           │    │
│  └─────────────────────────────────────────────────────┘    │
│                            │                                 │
└────────────────────────────┴─────────────────────────────────┘
                             │
                             │ Mongoose
                             │
┌────────────────────────────┴─────────────────────────────────┐
│                      DATA LAYER                              │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                  MongoDB                             │    │
│  │                                                       │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐          │    │
│  │  │  Users   │  │Medicines │  │Appointments│         │    │
│  │  │Collection│  │Collection│  │Collection │          │    │
│  │  └──────────┘  └──────────┘  └──────────┘          │    │
│  │                                                       │    │
│  │  ┌──────────────────┐                                │    │
│  │  │  Prescriptions   │                                │    │
│  │  │   Collection     │                                │    │
│  │  └──────────────────┘                                │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                               │
└───────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   EXTERNAL SERVICES                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Jitsi Meet API                          │    │
│  │         (Video Consultation Service)                 │    │
│  │                                                       │    │
│  │  - Video/Audio streaming                             │    │
│  │  - Screen sharing                                    │    │
│  │  - Chat functionality                                │    │
│  │  - Low-bandwidth optimization                        │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow Diagrams

### 1. Authentication Flow

```
┌─────────┐                ┌─────────┐                ┌─────────┐
│ Client  │                │ Server  │                │MongoDB  │
└────┬────┘                └────┬────┘                └────┬────┘
     │                          │                          │
     │ POST /auth/login         │                          │
     │ {aadhaar: "111..."}      │                          │
     ├─────────────────────────>│                          │
     │                          │                          │
     │                          │ findOne({aadhaar})       │
     │                          ├─────────────────────────>│
     │                          │                          │
     │                          │<─────────────────────────┤
     │                          │ User data                │
     │                          │                          │
     │<─────────────────────────┤                          │
     │ {user: {...}}            │                          │
     │                          │                          │
     │ POST /auth/verify-otp    │                          │
     │ {otp: "123456"}          │                          │
     ├─────────────────────────>│                          │
     │                          │                          │
     │<─────────────────────────┤                          │
     │ {success: true}          │                          │
     │                          │                          │
     │ Navigate to /{role}      │                          │
     │                          │                          │
```

### 2. Real-Time Medicine Update Flow

```
┌──────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│Pharmacist│    │ Server  │    │Socket.io│    │ Patient │
└────┬─────┘    └────┬────┘    └────┬────┘    └────┬────┘
     │               │              │              │
     │ PUT /medicines/:id           │              │
     │ {quantity: 50}               │              │
     ├──────────────>│              │              │
     │               │              │              │
     │               │ Update DB    │              │
     │               │              │              │
     │               │ emit('medicine-updated')    │
     │               ├─────────────>│              │
     │               │              │              │
     │               │              │ Broadcast    │
     │               │              ├─────────────>│
     │               │              │              │
     │<──────────────┤              │              │
     │ {medicine}    │              │              │
     │               │              │              │
     │ UI updates    │              │ UI updates   │
     │ instantly     │              │ instantly    │
     │               │              │              │
```

### 3. Video Call Initiation Flow

```
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│ Doctor  │    │ Server  │    │Socket.io│    │ Patient │    │  Jitsi  │
└────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘
     │              │              │              │              │
     │ POST /appointments/:id/start-call         │              │
     ├─────────────>│              │              │              │
     │              │              │              │              │
     │              │ Generate roomId             │              │
     │              │ "Nabha_123"  │              │              │
     │              │              │              │              │
     │              │ emit('incoming-call')       │              │
     │              ├─────────────>│              │              │
     │              │              │              │              │
     │              │              │ To patient   │              │
     │              │              ├─────────────>│              │
     │              │              │              │              │
     │<─────────────┤              │              │              │
     │ {roomId}     │              │              │              │
     │              │              │              │              │
     │ Open Jitsi   │              │              │              │
     │ iframe       │              │              │              │
     ├──────────────┼──────────────┼──────────────┼─────────────>│
     │              │              │              │              │
     │              │              │ Patient      │              │
     │              │              │ accepts      │              │
     │              │              │              │              │
     │              │              │              │ Open Jitsi  │
     │              │              │              ├─────────────>│
     │              │              │              │              │
     │              │              │              │              │
     │<─────────────┴──────────────┴──────────────┴──────────────┤
     │                    Video Call Connected                    │
     │                                                             │
```

### 4. Prescription Creation Flow

```
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌──────────┐    ┌─────────┐
│ Doctor  │    │ Server  │    │Socket.io│    │Pharmacist│    │ Patient │
└────┬────┘    └────┬────┘    └────┬────┘    └────┬─────┘    └────┬────┘
     │              │              │              │              │
     │ POST /prescriptions         │              │              │
     │ {diagnosis, medicines}      │              │              │
     ├─────────────>│              │              │              │
     │              │              │              │              │
     │              │ Save to DB   │              │              │
     │              │              │              │              │
     │              │ emit('new-prescription')    │              │
     │              ├─────────────>│              │              │
     │              │              │              │              │
     │              │              │ To pharmacist│              │
     │              │              ├─────────────>│              │
     │              │              │              │              │
     │              │              │              │ Notification │
     │              │              │              │ appears      │
     │              │              │              │              │
     │              │ emit('prescription-received')              │
     │              ├─────────────>│              │              │
     │              │              │              │              │
     │              │              │ To patient   │              │
     │              │              ├──────────────┼─────────────>│
     │              │              │              │              │
     │<─────────────┤              │              │              │
     │ {prescription}              │              │              │
     │              │              │              │              │
```

---

## 🗄️ Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  aadhaar: String (12 digits, unique, indexed),
  name: String,
  role: String (enum: patient, doctor, pharmacist),
  phone: String,
  specialization: String (doctors only),
  availability: Array (doctors only),
  createdAt: Date,
  updatedAt: Date
}
```

### Medicines Collection
```javascript
{
  _id: ObjectId,
  name: String (indexed),
  quantity: Number,
  price: Number,
  expiryDate: Date,
  status: String (enum: In Stock, Low Stock, Out of Stock),
  createdAt: Date,
  updatedAt: Date
}
```

### Appointments Collection
```javascript
{
  _id: ObjectId,
  patientId: ObjectId (ref: User, indexed),
  doctorId: ObjectId (ref: User, indexed),
  date: Date (indexed),
  timeSlot: String,
  status: String (enum: scheduled, in-progress, completed, cancelled),
  videoRoomId: String,
  symptoms: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Prescriptions Collection
```javascript
{
  _id: ObjectId,
  appointmentId: ObjectId (ref: Appointment),
  patientId: ObjectId (ref: User, indexed),
  doctorId: ObjectId (ref: User),
  medicines: [{
    medicineId: ObjectId (ref: Medicine),
    name: String,
    dosage: String,
    duration: String
  }],
  diagnosis: String,
  notes: String,
  createdAt: Date (indexed),
  updatedAt: Date
}
```

---

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/login          - Mock Aadhaar login
POST   /api/auth/verify-otp     - Verify OTP
GET    /api/auth/doctors        - Get all doctors
```

### Medicines
```
GET    /api/medicines           - Get all medicines
POST   /api/medicines           - Create medicine (Pharmacist)
PUT    /api/medicines/:id       - Update medicine (Pharmacist)
DELETE /api/medicines/:id       - Delete medicine (Pharmacist)
```

### Appointments
```
GET    /api/appointments/user/:userId?role=patient|doctor
POST   /api/appointments        - Create appointment (Patient)
POST   /api/appointments/:id/start-call - Start video call (Doctor)
PUT    /api/appointments/:id/status - Update status
```

### Prescriptions
```
GET    /api/prescriptions/patient/:patientId - Get patient Rx
GET    /api/prescriptions       - Get all Rx (Pharmacist)
POST   /api/prescriptions       - Create Rx (Doctor)
```

---

## 📡 Socket.io Events

### Client → Server
```javascript
'register' - { userId, role }
  // Register user connection with socket ID
```

### Server → Client
```javascript
'medicine-updated' - { medicine }
  // Broadcast when inventory changes

'medicine-deleted' - { medicineId }
  // Broadcast when medicine removed

'new-appointment' - { appointment }
  // Notify doctor of new booking

'incoming-call' - { appointmentId, doctorName, videoRoomId }
  // Notify patient of incoming call

'new-prescription' - { prescription }
  // Notify pharmacist of new Rx

'prescription-received' - { prescription }
  // Notify patient of new Rx
```

---

## 🔐 Security Architecture

### Current (Development)
```
┌─────────────────────────────────────┐
│ Mock Authentication                  │
│ - 12-digit Aadhaar validation       │
│ - Fixed OTP (123456)                │
│ - localStorage session               │
│ - No encryption                      │
└─────────────────────────────────────┘
```

### Production Recommendations
```
┌─────────────────────────────────────┐
│ Real Authentication                  │
│ - Aadhaar API integration           │
│ - SMS OTP service                    │
│ - JWT tokens                         │
│ - HTTPS only                         │
│ - Rate limiting                      │
│ - CORS whitelist                     │
│ - Input sanitization                 │
│ - SQL injection prevention           │
│ - XSS protection                     │
└─────────────────────────────────────┘
```

---

## 🚀 Deployment Architecture

### Development
```
┌──────────────┐
│  localhost   │
│              │
│  Frontend    │ :5173
│  Backend     │ :5000
│  MongoDB     │ :27017
└──────────────┘
```

### Production (Recommended)
```
┌─────────────────────────────────────────┐
│            Load Balancer                 │
│              (HTTPS)                     │
└────────────┬────────────────────────────┘
             │
    ┌────────┴────────┐
    │                 │
┌───▼────┐      ┌────▼────┐
│ Server │      │ Server  │
│   1    │      │    2    │
└───┬────┘      └────┬────┘
    │                │
    └────────┬───────┘
             │
    ┌────────▼────────┐
    │  MongoDB Atlas  │
    │   (Replica Set) │
    └─────────────────┘
```

---

## 📊 Performance Optimization

### Frontend
- Vite for fast builds
- Code splitting by route
- Lazy loading components
- Memoization (React.memo)
- Debounced search inputs
- Optimized re-renders

### Backend
- MongoDB indexing
- Connection pooling
- Caching (Redis in production)
- Compression middleware
- Rate limiting
- Query optimization

### Network
- Socket.io for efficient real-time
- Jitsi adaptive bitrate
- Minimal API calls
- Batch updates
- CDN for static assets (production)

---

## 🔄 Scalability Considerations

### Horizontal Scaling
```
Multiple server instances behind load balancer
Socket.io with Redis adapter for multi-server
MongoDB replica set for high availability
```

### Vertical Scaling
```
Increase server resources
Optimize database queries
Add caching layer
CDN for static content
```

### Future Enhancements
```
Microservices architecture
Message queue (RabbitMQ/Kafka)
Separate video service
Analytics service
Notification service
```

---

This architecture supports the 8-hour build sprint while being production-ready with minimal changes! 🚀
