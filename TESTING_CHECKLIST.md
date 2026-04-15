# NABHA TELE - Testing Checklist

## ✅ Pre-Testing Setup

- [ ] MongoDB is running
- [ ] Backend server is running (port 5000)
- [ ] Frontend server is running (port 5173)
- [ ] Database is seeded with sample medicines
- [ ] Browser DevTools open (F12) for debugging

---

## 🔐 Authentication Tests

### Patient Login
- [ ] Enter Aadhaar: 111111111111
- [ ] Click Continue
- [ ] Enter OTP: 123456
- [ ] Click Verify & Login
- [ ] Redirects to /patient
- [ ] User name displays in sidebar
- [ ] Role shows as "patient"

### Doctor Login
- [ ] Enter Aadhaar: 222222222222
- [ ] OTP: 123456
- [ ] Redirects to /doctor
- [ ] Correct name and role display

### Pharmacist Login
- [ ] Enter Aadhaar: 333333333333
- [ ] OTP: 123456
- [ ] Redirects to /pharmacist
- [ ] Correct name and role display

### Invalid Login
- [ ] Try wrong Aadhaar → Shows error
- [ ] Try wrong OTP → Shows error
- [ ] Try < 12 digits → Shows error

### Session Persistence
- [ ] Login as patient
- [ ] Refresh page
- [ ] Still logged in
- [ ] Logout
- [ ] Redirects to login page

---

## 👤 Patient Dashboard Tests

### Schedule Tab
- [ ] Tab is accessible
- [ ] Doctors list loads
- [ ] Doctor names display
- [ ] Specializations show
- [ ] "Book Appointment" button works
- [ ] Success message appears
- [ ] Appointment created in database

### Consult Tab
- [ ] Appointments list loads
- [ ] Shows doctor name
- [ ] Shows date and time
- [ ] Shows status badge
- [ ] Status colors correct:
  - [ ] Yellow for scheduled
  - [ ] Blue for in-progress
  - [ ] Green for completed

### Pharmacy Tab
- [ ] Medicine table loads
- [ ] All columns display:
  - [ ] Medicine name
  - [ ] Price
  - [ ] Status
- [ ] Status badges colored correctly:
  - [ ] Green for In Stock
  - [ ] Yellow for Low Stock
  - [ ] Red for Out of Stock
- [ ] Real-time updates work (test with pharmacist)

### Vault Tab
- [ ] Prescriptions list loads
- [ ] Shows doctor name
- [ ] Shows date
- [ ] Shows diagnosis
- [ ] Shows medicines list
- [ ] Dosage and duration display

### Incoming Call
- [ ] Modal appears when doctor calls
- [ ] Shows doctor name
- [ ] "Accept" button works
- [ ] "Decline" button works
- [ ] Video opens on accept

---

## 👨‍⚕️ Doctor Dashboard Tests

### Appointments Tab
- [ ] Appointments list loads
- [ ] Shows patient names
- [ ] Shows date/time
- [ ] Shows status
- [ ] "Start Call" button visible for scheduled
- [ ] Button disabled for completed
- [ ] Click "Start Call" works

### Consult Tab
- [ ] Appointment dropdown loads
- [ ] Can select appointment
- [ ] Diagnosis field works
- [ ] Can add multiple medicines
- [ ] Medicine name field works
- [ ] Dosage field works
- [ ] Duration field works
- [ ] "+ Add Medicine" button works
- [ ] Notes field works
- [ ] "Submit Prescription" works
- [ ] Success message appears
- [ ] Prescription saved to database

### Inventory Tab
- [ ] Medicine table loads
- [ ] Shows all columns:
  - [ ] Name
  - [ ] Quantity
  - [ ] Status
- [ ] Real-time updates work
- [ ] Can see stock levels before prescribing

### Video Call
- [ ] Jitsi iframe loads
- [ ] Video controls visible
- [ ] Camera works
- [ ] Microphone works
- [ ] Close button works
- [ ] Returns to dashboard on close

---

## 💊 Pharmacist Dashboard Tests

### Inventory Tab - View
- [ ] Medicine table loads
- [ ] All columns display:
  - [ ] Medicine name
  - [ ] Quantity
  - [ ] Price
  - [ ] Expiry date
  - [ ] Status
  - [ ] Actions
- [ ] Status auto-calculated correctly
- [ ] Edit and delete icons visible

### Inventory Tab - Add
- [ ] "Add Medicine" button works
- [ ] Form appears
- [ ] All fields present:
  - [ ] Name
  - [ ] Quantity
  - [ ] Price
  - [ ] Expiry date
- [ ] Can submit form
- [ ] Medicine appears in table
- [ ] Real-time broadcast works

### Inventory Tab - Edit
- [ ] Click edit icon
- [ ] Fields become editable
- [ ] Can change name
- [ ] Can change quantity
- [ ] Can change price
- [ ] Changes save on blur
- [ ] Real-time broadcast works
- [ ] Status updates automatically

### Inventory Tab - Delete
- [ ] Click delete icon
- [ ] Confirmation dialog appears
- [ ] Can confirm deletion
- [ ] Medicine removed from table
- [ ] Real-time broadcast works

### Prescriptions Tab
- [ ] Prescriptions list loads
- [ ] Shows patient name
- [ ] Shows doctor name
- [ ] Shows date/time
- [ ] Shows diagnosis
- [ ] Shows medicines list
- [ ] Real-time updates work

### Notifications
- [ ] Alert appears when doctor writes Rx
- [ ] Shows doctor and patient names
- [ ] Can dismiss notification
- [ ] Multiple notifications stack

---

## 🔄 Real-Time Features Tests

### Medicine Sync Test
**Setup:**
- [ ] Open two browser windows
- [ ] Window 1: Login as Pharmacist
- [ ] Window 2: Login as Patient

**Test:**
- [ ] Pharmacist: Edit medicine quantity
- [ ] Patient: See update instantly (no refresh)
- [ ] Pharmacist: Add new medicine
- [ ] Patient: See new medicine appear
- [ ] Pharmacist: Delete medicine
- [ ] Patient: See medicine disappear

### Prescription Alert Test
**Setup:**
- [ ] Window 1: Login as Doctor
- [ ] Window 2: Login as Pharmacist

**Test:**
- [ ] Doctor: Write prescription
- [ ] Pharmacist: Notification appears instantly
- [ ] Pharmacist: Go to Prescriptions tab
- [ ] Pharmacist: See new prescription

### Appointment Notification Test
**Setup:**
- [ ] Window 1: Login as Patient
- [ ] Window 2: Login as Doctor

**Test:**
- [ ] Patient: Book appointment
- [ ] Doctor: See appointment appear instantly

---

## 🎥 Video Call Tests

### Single Device Test
- [ ] Login as doctor
- [ ] Start call on appointment
- [ ] Jitsi loads
- [ ] Video controls work
- [ ] Can close call

### Two Device Test (MacBook + Phone)

**Setup:**
- [ ] Get MacBook IP address
- [ ] MacBook: Start app
- [ ] Phone: Connect to same Wi-Fi
- [ ] Phone: Open http://[IP]:5173

**Test:**
- [ ] MacBook: Login as Doctor
- [ ] Phone: Login as Patient
- [ ] Patient: Book appointment
- [ ] Doctor: See appointment
- [ ] Doctor: Click "Start Call"
- [ ] Phone: Incoming call modal appears
- [ ] Phone: Shows correct doctor name
- [ ] Phone: Click "Accept"
- [ ] Both: Join same Jitsi room
- [ ] Both: Can see/hear each other
- [ ] Both: Video controls work
- [ ] Either: Can end call

---

## 🎨 UI/UX Tests

### Light Mode
- [ ] Default theme is light
- [ ] Frosted white background
- [ ] Navy text readable
- [ ] Ice blue accents visible
- [ ] Glassmorphism effects work
- [ ] Borders semi-translucent

### Dark Mode
- [ ] Click moon icon
- [ ] Switches to dark theme
- [ ] Navy-black background
- [ ] Ice white text readable
- [ ] Neon teal accents visible
- [ ] Glassmorphism effects work
- [ ] Click sun icon to return

### Responsive Design
- [ ] Sidebar visible on desktop
- [ ] Cards stack properly
- [ ] Tables scroll horizontally
- [ ] Buttons touch-friendly
- [ ] Text readable on mobile
- [ ] Video player responsive

### Animations
- [ ] Smooth transitions
- [ ] Hover effects work
- [ ] Button clicks feel responsive
- [ ] Modals animate in/out
- [ ] No janky animations

---

## 🔌 Socket.io Tests

### Connection
- [ ] Open browser console
- [ ] See "Socket connected" message
- [ ] Backend shows "User connected"
- [ ] Socket ID logged

### Disconnection
- [ ] Close browser tab
- [ ] Backend shows "User disconnected"
- [ ] Reconnect automatically

### Events
- [ ] All events fire correctly
- [ ] No duplicate events
- [ ] Events reach correct users
- [ ] No cross-user leaks

---

## 🗄️ Database Tests

### Data Persistence
- [ ] Login creates user if not exists
- [ ] Appointments save correctly
- [ ] Medicines save correctly
- [ ] Prescriptions save correctly
- [ ] Data persists after server restart

### Data Relationships
- [ ] Appointments link to users
- [ ] Prescriptions link to appointments
- [ ] Prescriptions link to medicines
- [ ] Populate works correctly

### Data Validation
- [ ] Can't create duplicate Aadhaar
- [ ] Required fields enforced
- [ ] Date formats correct
- [ ] Enum values validated

---

## 🚨 Error Handling Tests

### Network Errors
- [ ] Stop backend
- [ ] Try to login → Shows error
- [ ] Try to book appointment → Shows error
- [ ] Start backend
- [ ] App recovers

### Invalid Data
- [ ] Try empty form submission → Prevented
- [ ] Try invalid date → Handled
- [ ] Try negative quantity → Handled

### Edge Cases
- [ ] No medicines in database → Shows empty state
- [ ] No appointments → Shows empty state
- [ ] No prescriptions → Shows empty state
- [ ] Very long medicine names → Truncated
- [ ] Expired medicines → Flagged

---

## 📱 Mobile Device Tests

### Phone Browser
- [ ] App loads on phone
- [ ] Login works
- [ ] All tabs accessible
- [ ] Tables scroll
- [ ] Buttons clickable
- [ ] Video call works
- [ ] Camera/mic permissions work

### Tablet
- [ ] Layout adapts
- [ ] Sidebar behavior correct
- [ ] Touch interactions smooth

---

## ⚡ Performance Tests

### Load Time
- [ ] Initial page load < 2s
- [ ] Dashboard loads < 1s
- [ ] Medicine list loads < 500ms
- [ ] No unnecessary re-renders

### Real-Time
- [ ] Socket events < 100ms delay
- [ ] UI updates instant
- [ ] No lag on updates

### Video
- [ ] Jitsi loads < 3s
- [ ] Video latency < 200ms
- [ ] Audio sync correct

---

## 🔒 Security Tests

### Authentication
- [ ] Can't access dashboards without login
- [ ] Can't access wrong role dashboard
- [ ] Session expires on logout
- [ ] No sensitive data in localStorage

### Authorization
- [ ] Patient can't edit medicines
- [ ] Doctor can't delete medicines
- [ ] Pharmacist can't write prescriptions

---

## 📊 Complete User Journey Tests

### Patient Journey
1. [ ] Login as patient
2. [ ] View available doctors
3. [ ] Book appointment
4. [ ] Check pharmacy for medicines
5. [ ] Receive incoming call
6. [ ] Join video consultation
7. [ ] Receive prescription
8. [ ] View prescription in vault
9. [ ] Logout

### Doctor Journey
1. [ ] Login as doctor
2. [ ] View appointments
3. [ ] Check medicine inventory
4. [ ] Start video call
5. [ ] Conduct consultation
6. [ ] Write prescription
7. [ ] Submit prescription
8. [ ] Verify patient received it
9. [ ] Logout

### Pharmacist Journey
1. [ ] Login as pharmacist
2. [ ] View inventory
3. [ ] Add new medicine
4. [ ] Edit existing medicine
5. [ ] Receive prescription alert
6. [ ] View prescription details
7. [ ] Verify medicine availability
8. [ ] Delete old medicine
9. [ ] Logout

---

## 🎯 Final Checklist

- [ ] All authentication flows work
- [ ] All dashboards functional
- [ ] Real-time updates working
- [ ] Video calls connect
- [ ] Database operations succeed
- [ ] UI looks good in light/dark mode
- [ ] Mobile responsive
- [ ] No console errors
- [ ] No network errors
- [ ] Performance acceptable
- [ ] Ready for demo! 🚀

---

## 📝 Bug Report Template

If you find issues, document them:

```
**Bug:** [Brief description]
**Steps to Reproduce:**
1. 
2. 
3. 

**Expected:** [What should happen]
**Actual:** [What actually happens]
**Browser:** [Chrome/Safari/etc.]
**Device:** [MacBook/iPhone/etc.]
**Console Errors:** [Any errors from DevTools]
```

---

## ✅ Sign-Off

- [ ] All critical features tested
- [ ] All user roles tested
- [ ] Real-time features verified
- [ ] Video calls working
- [ ] Multi-device tested
- [ ] No blocking bugs
- [ ] Ready for 8-hour sprint completion! 🎉

**Tested by:** _______________
**Date:** _______________
**Time spent:** _______________
