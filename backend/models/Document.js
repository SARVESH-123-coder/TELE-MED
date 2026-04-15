import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  patientAadhaar: {
    type: String,
    required: true,
    index: true // Index by Aadhaar for fast lookups
  },
  appointmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment'
  },
  fileName: {
    type: String,
    required: true
  },
  fileType: {
    type: String,
    required: true
  },
  fileSize: Number,
  fileData: String, // Base64 encoded
  category: {
    type: String,
    enum: ['lab-report', 'prescription', 'scan', 'xray', 'medical-history', 'other'],
    default: 'other'
  },
  description: String,
  uploadedAt: {
    type: Date,
    default: Date.now
  },
  viewedBy: [{
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    viewedAt: Date
  }]
}, { timestamps: true });

// Compound index for efficient queries
documentSchema.index({ patientAadhaar: 1, category: 1 });
documentSchema.index({ patientId: 1, uploadedAt: -1 });

export default mongoose.model('Document', documentSchema);
