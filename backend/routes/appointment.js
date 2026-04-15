import express from 'express';
import Appointment from '../models/Appointment.js';

const router = express.Router();

// Get appointments by user
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { role } = req.query;
    
    let query = {};
    if (role === 'patient') {
      query.patientId = userId;
    } else if (role === 'doctor') {
      query.doctorId = userId;
    }
    
    const appointments = await Appointment.find(query)
      .populate('patientId', 'name phone')
      .populate('doctorId', 'name specialization')
      .sort({ date: 1 });
    
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create appointment
router.post('/', async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    
    const populated = await appointment.populate(['patientId', 'doctorId']);
    
    const io = req.app.get('io');
    const connectedUsers = req.app.get('connectedUsers');
    
    // Notify doctor
    const doctorConnection = connectedUsers.get(req.body.doctorId);
    if (doctorConnection) {
      io.to(doctorConnection.socketId).emit('new-appointment', populated);
    }
    
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start video call
router.post('/:id/start-call', async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate(['patientId', 'doctorId']);
    
    const videoRoomId = `Nabha_${appointment._id}`;
    appointment.videoRoomId = videoRoomId;
    appointment.status = 'in-progress';
    await appointment.save();
    
    const io = req.app.get('io');
    const connectedUsers = req.app.get('connectedUsers');
    
    // Notify patient
    const patientConnection = connectedUsers.get(appointment.patientId._id.toString());
    if (patientConnection) {
      io.to(patientConnection.socketId).emit('incoming-call', {
        appointmentId: appointment._id,
        doctorName: appointment.doctorId.name,
        videoRoomId
      });
    }
    
    res.json({ videoRoomId, appointment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update appointment status
router.put('/:id/status', async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
