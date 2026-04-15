import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Medicine from './models/Medicine.js';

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
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/nabha-tele');
    console.log('✅ Connected to MongoDB');

    // Clear existing medicines
    await Medicine.deleteMany({});
    console.log('🗑️  Cleared existing medicines');

    // Insert sample medicines
    await Medicine.insertMany(medicines);
    console.log('✅ Seeded medicines successfully');

    console.log('\n📊 Sample Data:');
    medicines.forEach(med => {
      console.log(`   - ${med.name}: ${med.quantity} units @ ₹${med.price}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedDatabase();
