import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Patient Login with Aadhaar
router.post('/login/patient', async (req, res) => {
  try {
    const { aadhaar } = req.body;

    if (!aadhaar || aadhaar.length !== 12) {
      return res.status(400).json({ error: 'Invalid Aadhaar number' });
    }

    let user = await User.findOne({ aadhaar, role: 'patient' });

    if (!user) {
      return res.status(404).json({ error: 'Patient not found. Please register first.' });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Doctor/Pharmacist Login with Email
router.post('/login/staff', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, role: { $in: ['doctor', 'pharmacist'] } });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Simple password check (in production, use bcrypt)
    if (user.password !== password) {
      return res.status(401).json({ error: 'Invalid password' });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Register Patient
router.post('/register/patient', async (req, res) => {
  try {
    const { aadhaar, name, phone, age, gender, bloodGroup } = req.body;

    const existingUser = await User.findOne({ aadhaar });
    if (existingUser) {
      return res.status(400).json({ error: 'Aadhaar already registered' });
    }

    const user = new User({
      aadhaar,
      email: `patient_${aadhaar}@nabha.health`, // Auto-generate email
      password: '123456', // Default password
      name,
      phone,
      age,
      gender,
      bloodGroup,
      role: 'patient'
    });

    await user.save();
    res.status(201).json({ user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify OTP (Mock)
router.post('/verify-otp', (req, res) => {
  const { otp } = req.body;
  if (otp === '123456') {
    res.json({ success: true });
  } else {
    res.status(400).json({ error: 'Invalid OTP' });
  }
});

// Get all doctors with availability
router.get('/doctors', async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor' }).select('-password');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get doctor availability
router.get('/doctors/:id/availability', async (req, res) => {
  try {
    const doctor = await User.findById(req.params.id).select('availability');
    res.json(doctor.availability);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
