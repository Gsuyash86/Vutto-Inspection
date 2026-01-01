import mongoose from 'mongoose';

const bikeSchema = new mongoose.Schema({
  make: {
    type: String,
    required: true,
    trim: true
  },
  model: {
    type: String,
    required: true,
    trim: true
  },
  year: {
    type: Number,
    required: true,
    min: 1900,
    max: new Date().getFullYear() + 1
  },
  purchasePrice: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['pending', 'inspected', 'purchased', 'rejected'],
    default: 'pending'
  }
}, {
  timestamps: true
});

const Bike = mongoose.model('Bike', bikeSchema);

export default Bike;
