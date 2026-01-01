import mongoose from 'mongoose';

const mediaSchema = new mongoose.Schema({
  inspectionPointId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'InspectionPoint',
    required: true
  },
  type: {
    type: String,
    enum: ['image', 'video'],
    required: true
  },
  url: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

const Media = mongoose.model('Media', mediaSchema);

export default Media;
