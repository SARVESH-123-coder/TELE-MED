import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Medicine from './models/Medicine.js';
import User from './models/User.js';

dotenv.config({ path: '../.env' });

const medicines = [
  { name: 'Paracetamol 500mg', quantity: 150, price: 5, expiryDate: new Date('2026-12-31') },
  { name: 'Amoxicillin 250mg', quantity: 80, price: 45, expiryDate: new Date('2026-06-30') },
  { name: 'Ibuprofen 400mg', quantity: 120, price: 8, expiryDate: new Date('2026-09-15') },
  { name: 'Cetirizine 10mg', quantity: 200, price: 3, expiryDate: new Date('2027-03-20') },
  { name: 'Azithromycin 500mg', quantity: 15, price: 85, expiryDate: new Date('2026-08-10') },
  { name: 'Metformin 500mg', quantity: 90, price: 12, expiryDate: new Date('2026-11-25') },
  { name: 'Omeprazole 20mg', quantity: 5, price: 18, expiryDate: new Date('2026-07-18') },
  { name: 'Aspirin 75mg', quantity: 180, price: 4, expiryDate: new Date('2027-01-30') },
  { name: 'Cough Syrup', quantity: 45, price: 65, expiryDate: new Date('2026-10-15') },
  { name: 'Vitamin D3', quantity: 100, price: 25, expiryDate: new Date('2027-02-28') },
  { name: 'Insulin Injection', quantity: 12, price: 450, expiryDate: new Date('2026-05-20') },
  { name: 'Blood Pressure Tablets', quantity: 75, price: 35, expiryDate: new Date('2026-12-10') },
];

const doctors = [
  {
    email: 'priya.singh@nabha.health',
    password: 'doctor123',
    name: 'Priya Singh',
    role: 'doctor',
    phone: '9876543211',
    specialization: 'General Medicine',
    qualification: 'MBBS, MD',
    experience: 8,
    consultationFee: 500,
    rating: 4.7,
    totalConsultations: 1250,
    availability: [
      {
        day: 'Monday',
        slots: [
          { time: '09:00 AM', isBooked: false },
          { time: '10:00 AM', isBooked: false },
          { time: '11:00 AM', isBooked: false },
          { time: '02:00 PM', isBooked: false },
          { time: '03:00 PM', isBooked: false },
          { time: '04:00 PM', isBooked: false }
        ]
      },
      {
        day: 'Tuesday',
        slots: [
          { time: '09:00 AM', isBooked: false },
          { time: '10:00 AM', isBooked: false },
          { time: '11:00 AM', isBooked: false },
          { time: '02:00 PM', isBooked: false },
          { time: '03:00 PM', isBooked: false }
        ]
      },
      {
        day: 'Wednesday',
        slots: [
          { time: '09:00 AM', isBooked: false },
          { time: '10:00 AM', isBooked: false },
          { time: '02:00 PM', isBooked: false },
          { time: '03:00 PM', isBooked: false },
          { time: '04:00 PM', isBooked: false }
        ]
      }
    ]
  },
  {
    email: 'rajesh.kumar@nabha.health',
    password: 'doctor123',
    name: 'Rajesh Kumar',
    role: 'doctor',
    phone: '9876543212',
    specialization: 'Pediatrics',
    qualification: 'MBBS, DCH',
    experience: 12,
    consultationFee: 600,
    rating: 4.9,
    totalConsultations: 2100,
    availability: [
      {
        day: 'Monday',
        slots: [
          { time: '10:00 AM', isBooked: false },
          { time: '11:00 AM', isBooked: false },
          { time: '03:00 PM', isBooked: false },
          { time: '04:00 PM', isBooked: false },
          { time: '05:00 PM', isBooked: false }
        ]
      },
      {
        day: 'Thursday',
        slots: [
          { time: '09:00 AM', isBooked: false },
          { time: '10:00 AM', isBooked: false },
          { time: '11:00 AM', isBooked: false },
          { time: '02:00 PM', isBooked: false }
        ]
      },
      {
        day: 'Friday',
        slots: [
          { time: '09:00 AM', isBooked: false },
          { time: '10:00 AM', isBooked: false },
          { time: '11:00 AM', isBooked: false }
        ]
      }
    ]
  },
  {
    email: 'anita.sharma@nabha.health',
    password: 'doctor123',
    name: 'Anita Sharma',
    role: 'doctor',
    phone: '9876543213',
    specialization: 'Cardiology',
    qualification: 'MBBS, MD, DM (Cardiology)',
    experience: 15,
    consultationFee: 800,
    rating: 4.8,
    totalConsultations: 1800,
    availability: [
      {
        day: 'Tuesday',
        slots: [
          { time: '10:00 AM', isBooked: false },
          { time: '11:00 AM', isBooked: false },
          { time: '03:00 PM', isBooked: false },
          { time: '04:00 PM', isBooked: false }
        ]
      },
      {
        day: 'Wednesday',
        slots: [
          { time: '10:00 AM', isBooked: false },
          { time: '11:00 AM', isBooked: false },
          { time: '02:00 PM', isBooked: false }
        ]
      },
      {
        day: 'Saturday',
        slots: [
          { time: '09:00 AM', isBooked: false },
          { time: '10:00 AM', isBooked: false },
          { time: '11:00 AM', isBooked: false }
        ]
      }
    ]
  }
];

const patients = [
  {
    aadhaar: '123456789012',
    email: 'patient_123456789012@nabha.health',
    password: '123456',
    name: 'Rajesh Kumar',
    role: 'patient',
    phone: '9876543210',
    age: 45,
    gender: 'Male',
    bloodGroup: 'O+',
    address: 'Village Nabha, Punjab',
    allergies: ['Penicillin'],
    currentMedications: ['Metformin 500mg'],
    medicalHistory: [
      { condition: 'Type 2 Diabetes', diagnosedDate: new Date('2020-03-15'), notes: 'Controlled with medication' }
    ]
  },
  {
    aadhaar: '234567890123',
    email: 'patient_234567890123@nabha.health',
    password: '123456',
    name: 'Sunita Devi',
    role: 'patient',
    phone: '9876543220',
    age: 38,
    gender: 'Female',
    bloodGroup: 'A+',
    address: 'Village Patiala, Punjab',
    allergies: [],
    currentMedications: [],
    medicalHistory: []
  },
  {
    aadhaar: '345678901234',
    email: 'patient_345678901234@nabha.health',
    password: '123456',
    name: 'Harpreet Singh',
    role: 'patient',
    phone: '9876543230',
    age: 52,
    gender: 'Male',
    bloodGroup: 'B+',
    address: 'Village Ludhiana, Punjab',
    allergies: ['Sulfa drugs'],
    currentMedications: ['Blood Pressure Tablets'],
    medicalHistory: [
      { condition: 'Hypertension', diagnosedDate: new Date('2018-06-20'), notes: 'Regular monitoring required' }
    ]
  },
  {
    aadhaar: '456789012345',
    email: 'patient_456789012345@nabha.health',
    password: '123456',
    name: 'Manjeet Kaur',
    role: 'patient',
    phone: '9876543240',
    age: 29,
    gender: 'Female',
    bloodGroup: 'AB+',
    address: 'Village Amritsar, Punjab',
    allergies: [],
    currentMedications: [],
    medicalHistory: []
  },
  {
    aadhaar: '567890123456',
    email: 'patient_567890123456@nabha.health',
    password: '123456',
    name: 'Gurpreet Singh',
    role: 'patient',
    phone: '9876543250',
    age: 65,
    gender: 'Male',
    bloodGroup: 'O-',
    address: 'Village Jalandhar, Punjab',
    allergies: ['Aspirin'],
    currentMedications: ['Insulin Injection', 'Aspirin 75mg'],
    medicalHistory: [
      { condition: 'Type 1 Diabetes', diagnosedDate: new Date('2010-01-10'), notes: 'Insulin dependent' },
      { condition: 'Heart Disease', diagnosedDate: new Date('2019-08-15'), notes: 'Post bypass surgery' }
    ]
  }
];

const pharmacists = [
  {
    email: 'amit.pharmacy@nabha.health',
    password: 'pharma123',
    name: 'Amit Pharmacy',
    role: 'pharmacist',
    phone: '9876543260'
  },
  {
    email: 'neha.pharmacy@nabha.health',
    password: 'pharma123',
    name: 'Neha Medical Store',
    role: 'pharmacist',
    phone: '9876543261'
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/nabha-tele');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Medicine.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert medicines
    await Medicine.insertMany(medicines);
    console.log('✅ Seeded medicines successfully');

    // Insert users
    await User.insertMany([...doctors, ...patients, ...pharmacists]);
    console.log('✅ Seeded users successfully');

    console.log('\n📊 Sample Data Summary:');
    console.log(`   - Medicines: ${medicines.length}`);
    console.log(`   - Doctors: ${doctors.length}`);
    console.log(`   - Patients: ${patients.length}`);
    console.log(`   - Pharmacists: ${pharmacists.length}`);

    console.log('\n👨‍⚕️ Doctor Logins:');
    doctors.forEach(doc => {
      console.log(`   - ${doc.name}: ${doc.email} / ${doc.password}`);
    });

    console.log('\n👤 Patient Aadhaar Numbers:');
    patients.forEach(pat => {
      console.log(`   - ${pat.name}: ${pat.aadhaar}`);
    });

    console.log('\n💊 Pharmacist Logins:');
    pharmacists.forEach(pharm => {
      console.log(`   - ${pharm.name}: ${pharm.email} / ${pharm.password}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedDatabase();
