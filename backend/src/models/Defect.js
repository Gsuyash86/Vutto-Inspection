import mongoose from 'mongoose';

const defectSchema = new mongoose.Schema({
  inspectionPointId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'InspectionPoint',
    required: true
  },
  type: {
    type: String,
    required: true,
    trim: true
  },
  severity: {
    type: String,
    enum: ['minor', 'major', 'critical'],
    required: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  refurbCost: {
    type: Number,
    required: true,
    min: 0
  }
}, {
  timestamps: true
});

const Defect = mongoose.model('Defect', defectSchema);

export default Defect;
