import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  aadhaar: {
    type: String,
    unique: true,
    sparse: true, // Only patients need Aadhaar
    length: 12,
    index: true // Index for faster lookups
  },
  email: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  password: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['patient', 'doctor', 'pharmacist'],
    required: true,
    index: true
  },
  phone: String,
  age: Number,
  gender: String,
  address: String,
  bloodGroup: String,
  profileImage: String,
  // Doctor specific
  specialization: String,
  qualification: String,
  experience: Number,
  consultationFee: Number,
  rating: { type: Number, default: 0 },
  totalConsultations: { type: Number, default: 0 },
  availability: [{
    day: String,
    slots: [{
      time: String,
      isBooked: { type: Boolean, default: false }
    }]
  }],
  // Patient specific
  medicalHistory: [{
    condition: String,
    diagnosedDate: Date,
    notes: String,
    diagnosedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  }],
  allergies: [String],
  currentMedications: [String],
  emergencyContact: {
    name: String,
    phone: String,
    relation: String
  }
}, { timestamps: true });

// Create compound index for patient lookups
userSchema.index({ aadhaar: 1, role: 1 });

export default mongoose.model('User', userSchema);
