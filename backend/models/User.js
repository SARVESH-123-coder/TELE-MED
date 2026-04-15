import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  aadhaar: {
    type: String,
    required: true,
    unique: true,
    length: 12
  },
  name: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['patient', 'doctor', 'pharmacist'],
    required: true
  },
  phone: String,
  specialization: String, // For doctors
  availability: [{ // For doctors
    day: String,
    slots: [String]
  }]
}, { timestamps: true });

export default mongoose.model('User', userSchema);
