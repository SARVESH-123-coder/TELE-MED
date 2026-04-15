import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Mock Aadhaar Login
router.post('/login', async (req, res) => {
  try {
    const { aadhaar } = req.body;

    if (!aadhaar || aadhaar.length !== 12) {
      return res.status(400).json({ error: 'Invalid Aadhaar number' });
    }

    let user = await User.findOne({ aadhaar });

    // Create mock users if they don't exist
    if (!user) {
      const mockUsers = {
        '111111111111': { name: 'Rajesh Kumar', role: 'patient', phone: '9876543210' },
        '222222222222': { name: 'Dr. Priya Singh', role: 'doctor', phone: '9876543211', specialization: 'General Medicine' },
        '333333333333': { name: 'Amit Pharmacy', role: 'pharmacist', phone: '9876543212' }
      };

      if (mockUsers[aadhaar]) {
        user = new User({ aadhaar, ...mockUsers[aadhaar] });
        await user.save();
      } else {
        return res.status(404).json({ error: 'User not found' });
      }
    }

    res.json({ user });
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

// Get all doctors
router.get('/doctors', async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor' });
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
