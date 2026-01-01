import mongoose from 'mongoose';

const inspectionPointSchema = new mongoose.Schema({
  inspectionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Inspection',
    required: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['pass', 'fail'],
    default: 'pass'
  },
  notes: {
    type: String,
    default: '',
    trim: true
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

const InspectionPoint = mongoose.model('InspectionPoint', inspectionPointSchema);

export default InspectionPoint;
