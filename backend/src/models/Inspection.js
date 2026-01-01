import mongoose from 'mongoose';

const inspectionSchema = new mongoose.Schema({
  bikeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bike',
    required: true
  },
  status: {
    type: String,
    enum: ['draft', 'submitted'],
    default: 'draft'
  },
  totalRefurbCost: {
    type: Number,
    default: 0,
    min: 0
  },
  decision: {
    type: String,
    enum: ['BUY', 'REJECT'],
    default: null
  },
  summary: {
    type: String,
    default: ''
  },
  submittedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

const Inspection = mongoose.model('Inspection', inspectionSchema);

export default Inspection;
