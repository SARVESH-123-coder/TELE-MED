# NABHA TELE - Master Product Requirements Document (V3)

## 1. Product Vision & Aesthetic

**Goal**: A high-performance, low-bandwidth telemedicine platform connecting rural Punjab to healthcare.

**Aesthetic (Minimalist Ice)**: 
- Glassmorphism (backdrop-filter: blur(12px))
- 1px semi-translucent borders
- Floating cards

**Dual Mode**:
- **Light (Ice)**: Frosted white, navy text
- **Dark (Deep Sea)**: Navy-black, neon teal accents

## 2. Role-Based Dashboards & Interactions

### A. Patient Dashboard
**Auth**: Mock Aadhaar (12-digit) → OTP 123456

**Interactions**:
- **Schedule**: Book time slots with available doctors
- **Consult**: Join video calls via Jitsi
- **Pharmacy**: View real-time medicine availability (Read-only)
- **Vault**: Access AI-analyzed symptoms and digital prescriptions

### B. Doctor Dashboard
**Schedule**: View upcoming appointments and manage availability

**Interactions**:
- **Consult**: Launch video calls; signaling sends an "Incoming Call" alert to the patient
- **Prescribe**: Write digital Rx that syncs to both Patient and Pharmacist
- **Inventory View**: Check if a medicine is "In Stock" before writing a prescription

### C. Pharmacist Dashboard
**Inventory Control**: Full CRUD to change stock quantities, prices, and update expiry dates

**Real-time Alerts**: Receive a Socket.io notification the moment a doctor writes a prescription for a patient

**Status Management**: Items auto-flag as "Low Stock" if quantity drops below 20

## 3. Technical Infrastructure

- **Video Engine**: Jitsi Meet API (No-latency rural optimization)
- **Real-Time Engine**: Socket.io for appointment alerts and stock update broadcasts
- **Stack**: React, Node.js, Express, MongoDB

## 4. Technical Guide (Devices & Video)

### Video Connection
- **Signaling**: Node.js server acts as the "operator." When Doctor clicks "Call," server sends message via Socket.io to Patient's specific ID
- **Room**: Generate unique URL (e.g., meet.jit.si/Nabha_123_456). Both devices open URL inside an iframe

### Running on Two Devices
1. Find IP Address on MacBook (Settings > Network, e.g., 192.168.1.5)
2. Start Server on MacBook
3. Access on Phone: http://192.168.1.5:5173
4. Test: Log in as Doctor on MacBook and Patient on phone

### 8-Hour Breakdown
- **Hr 1-2**: Design & Auth
- **Hr 3-5**: Dashboards & Medicine Sync
- **Hr 6-7**: Scheduling & Video Integration
- **Hr 8**: Final testing and bug fixes

## 5. Authentication Flow
- Mock Aadhaar Login (12 digits)
- Redirects to /patient, /doctor, or /pharmacist based on user role
- OTP: 123456 (mock)

## 6. Medicine Sync Engine
- MongoDB Medicine schema
- Pharmacist dashboard: table to edit quantities
- Real-time updates via Socket.io when Pharmacist updates stock
- Doctor and Patient views update instantly without page refresh

## 7. Scheduling & Video System
- Patient books a slot
- Doctor sees list with 'Start Video Call' button
- When Doctor clicks 'Start', Patient gets real-time 'Incoming Call' modal with 'Join' button
- Video via Jitsi Meet API

## 8. Navigation
- Unified sidebar for each role
- 'Minimalist Ice' aesthetic throughout
