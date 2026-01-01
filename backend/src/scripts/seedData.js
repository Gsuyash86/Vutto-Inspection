import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Bike from '../models/Bike.js';
import Inspection from '../models/Inspection.js';
import InspectionPoint from '../models/InspectionPoint.js';
import Defect from '../models/Defect.js';
import Media from '../models/Media.js';
import connectDB from '../config/database.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Bike.deleteMany({});
    await Inspection.deleteMany({});
    await InspectionPoint.deleteMany({});
    await Defect.deleteMany({});
    await Media.deleteMany({});

    // Create sample bike
    const bike = new Bike({
      make: 'Trek',
      model: 'Mountain Bike 100',
      year: 2020,
      purchasePrice: 300,
      status: 'inspected'
    });
    await bike.save();

    // Create inspection
    const inspection = new Inspection({
      bikeId: bike._id,
      status: 'submitted',
      submittedAt: new Date()
    });
    await inspection.save();

    // Create inspection points
    const framePoint = new InspectionPoint({
      inspectionId: inspection._id,
      category: 'Frame',
      name: 'Frame Structure',
      status: 'pass',
      notes: 'Frame is in good condition',
      order: 1
    });
    await framePoint.save();

    const wheelsPoint = new InspectionPoint({
      inspectionId: inspection._id,
      category: 'Wheels',
      name: 'Wheel Condition',
      status: 'fail',
      notes: 'Wheels show signs of wear',
      order: 2
    });
    await wheelsPoint.save();

    const brakesPoint = new InspectionPoint({
      inspectionId: inspection._id,
      category: 'Brakes',
      name: 'Brake System',
      status: 'fail',
      notes: 'Brakes need attention',
      order: 3
    });
    await brakesPoint.save();

    const chainPoint = new InspectionPoint({
      inspectionId: inspection._id,
      category: 'Chain',
      name: 'Chain Condition',
      status: 'fail',
      notes: 'Chain has rust',
      order: 4
    });
    await chainPoint.save();

    // Create defects
    const rimDefect = new Defect({
      inspectionPointId: wheelsPoint._id,
      type: 'Rim Damage',
      severity: 'major',
      description: 'Rim has visible damage and needs repair',
      refurbCost: 50
    });
    await rimDefect.save();

    const tireDefect = new Defect({
      inspectionPointId: wheelsPoint._id,
      type: 'Tire Wear',
      severity: 'minor',
      description: 'Tires show moderate wear',
      refurbCost: 25
    });
    await tireDefect.save();

    const brakeDefect = new Defect({
      inspectionPointId: brakesPoint._id,
      type: 'Brake Pad Wear',
      severity: 'major',
      description: 'Brake pads are worn and need replacement',
      refurbCost: 40
    });
    await brakeDefect.save();

    const rustDefect = new Defect({
      inspectionPointId: chainPoint._id,
      type: 'Rust',
      severity: 'critical',
      description: 'Chain has significant rust that affects functionality',
      refurbCost: 30
    });
    await rustDefect.save();

    // Create media
    const chainMedia = new Media({
      inspectionPointId: chainPoint._id,
      type: 'image',
      url: 'https://mock-storage.example.com/chain-rust-image.jpg'
    });
    await chainMedia.save();

    // Calculate total cost and update inspection
    const totalCost = 50 + 25 + 40 + 30; // 145
    inspection.totalRefurbCost = totalCost;
    inspection.decision = 'REJECT'; // Has critical defect
    inspection.summary = `Inspection completed for ${bike.make} ${bike.model} (${bike.year}). ` +
      `Total inspection points: 4 (1 passed, 3 failed). ` +
      `Found 4 defects: 1 critical, 2 major, 1 minor. ` +
      `Total refurb cost: $${totalCost.toFixed(2)}.`;
    await inspection.save();

    console.log('Sample data created successfully!');
    console.log(`Bike ID: ${bike._id}`);
    console.log(`Inspection ID: ${inspection._id}`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
