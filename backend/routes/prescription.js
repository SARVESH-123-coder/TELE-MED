import express from 'express';
import Prescription from '../models/Prescription.js';

const router = express.Router();

// Get prescriptions by patient
router.get('/patient/:patientId', async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patientId: req.params.patientId })
      .populate('doctorId', 'name specialization')
      .populate('appointmentId')
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create prescription
router.post('/', async (req, res) => {
  try {
    const prescription = new Prescription(req.body);
    await prescription.save();
    
    const populated = await prescription.populate(['patientId', 'doctorId']);
    
    const io = req.app.get('io');
    const connectedUsers = req.app.get('connectedUsers');
    
    // Notify pharmacist
    for (const [userId, data] of connectedUsers.entries()) {
      if (data.role === 'pharmacist') {
        io.to(data.socketId).emit('new-prescription', populated);
      }
    }
    
    // Notify patient
    const patientConnection = connectedUsers.get(req.body.patientId);
    if (patientConnection) {
      io.to(patientConnection.socketId).emit('prescription-received', populated);
    }
    
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all prescriptions (for pharmacist)
router.get('/', async (req, res) => {
  try {
    const prescriptions = await Prescription.find()
      .populate('patientId', 'name phone')
      .populate('doctorId', 'name')
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
