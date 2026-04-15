import express from 'express';
import Document from '../models/Document.js';
import Appointment from '../models/Appointment.js';
import User from '../models/User.js';

const router = express.Router();

// Upload document
router.post('/upload', async (req, res) => {
  try {
    const { patientId, appointmentId, fileName, fileType, fileData, category, description } = req.body;

    // Get patient's Aadhaar
    const patient = await User.findById(patientId);
    if (!patient || !patient.aadhaar) {
      return res.status(400).json({ error: 'Patient Aadhaar not found' });
    }

    const document = new Document({
      patientId,
      patientAadhaar: patient.aadhaar,
      appointmentId,
      fileName,
      fileType,
      fileData,
      fileSize: fileData ? fileData.length : 0,
      category,
      description
    });

    await document.save();

    // If linked to appointment, update appointment documents
    if (appointmentId) {
      await Appointment.findByIdAndUpdate(appointmentId, {
        $push: {
          patientDocuments: {
            fileName,
            fileUrl: document._id,
            fileType,
            uploadedAt: new Date()
          }
        }
      });
    }

    const io = req.app.get('io');
    const connectedUsers = req.app.get('connectedUsers');

    // Notify doctor if appointment exists
    if (appointmentId) {
      const appointment = await Appointment.findById(appointmentId);
      const doctorConnection = connectedUsers.get(appointment.doctorId.toString());
      if (doctorConnection) {
        io.to(doctorConnection.socketId).emit('document-uploaded', {
          appointmentId,
          document
        });
      }
    }

    res.status(201).json(document);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get patient documents by Aadhaar (for doctors)
router.get('/patient/aadhaar/:aadhaar', async (req, res) => {
  try {
    const documents = await Document.find({ patientAadhaar: req.params.aadhaar })
      .populate('patientId', 'name age gender bloodGroup')
      .sort({ uploadedAt: -1 });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get patient documents by ID
router.get('/patient/:patientId', async (req, res) => {
  try {
    const documents = await Document.find({ patientId: req.params.patientId })
      .sort({ uploadedAt: -1 });
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get appointment documents (for doctors during consultation)
router.get('/appointment/:appointmentId', async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.appointmentId)
      .populate('patientId');
    
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    // Get all documents for this patient
    const documents = await Document.find({ 
      patientId: appointment.patientId._id 
    }).sort({ uploadedAt: -1 });
    
    res.json({
      patient: appointment.patientId,
      documents
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mark document as viewed by doctor
router.post('/:id/view', async (req, res) => {
  try {
    const { doctorId } = req.body;
    
    await Document.findByIdAndUpdate(req.params.id, {
      $push: {
        viewedBy: {
          doctorId,
          viewedAt: new Date()
        }
      }
    });
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single document
router.get('/:id', async (req, res) => {
  try {
    const document = await Document.findById(req.params.id)
      .populate('patientId', 'name aadhaar age gender bloodGroup');
    res.json(document);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete document
router.delete('/:id', async (req, res) => {
  try {
    await Document.findByIdAndDelete(req.params.id);
    res.json({ message: 'Document deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
