import InspectionPoint from '../models/InspectionPoint.js';
import Defect from '../models/Defect.js';
import Media from '../models/Media.js';
import Inspection from '../models/Inspection.js';
import mongoose from 'mongoose';
import { calculateTotalRefurbCost } from '../services/inspectionService.js';

export const addDefect = async (req, res) => {
  try {
    const { pointId } = req.params;
    const { type, severity, description, refurbCost } = req.body;
    
    if (!type || !severity || !description || refurbCost === undefined) {
      return res.status(400).json({ error: 'Missing required fields: type, severity, description, refurbCost' });
    }
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(pointId)) {
      return res.status(400).json({ error: 'Invalid point ID format' });
    }
    
    const inspectionPoint = await InspectionPoint.findById(pointId);
    if (!inspectionPoint) {
      return res.status(404).json({ error: 'Inspection point not found' });
    }
    
    // Check if inspection is submitted
    const inspection = await Inspection.findById(inspectionPoint.inspectionId);
    if (!inspection) {
      return res.status(404).json({ error: 'Inspection not found' });
    }
    if (inspection.status === 'submitted') {
      return res.status(400).json({ error: 'Cannot add defects to submitted inspection' });
    }
    
    const defect = new Defect({
      inspectionPointId: pointId,
      type,
      severity,
      description,
      refurbCost
    });
    
    await defect.save();
    
    // Update inspection point status to fail if defect is added
    if (inspectionPoint.status === 'pass') {
      inspectionPoint.status = 'fail';
      await inspectionPoint.save();
    }
    
    // Recalculate total refurb cost for the inspection
    const totalCost = await calculateTotalRefurbCost(inspectionPoint.inspectionId);
    inspection.totalRefurbCost = totalCost;
    await inspection.save();
    
    res.status(201).json(defect);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const addMedia = async (req, res) => {
  try {
    const { pointId } = req.params;
    const { type, url } = req.body;
    
    if (!type || !url) {
      return res.status(400).json({ error: 'Missing required fields: type, url' });
    }
    
    if (!['image', 'video'].includes(type)) {
      return res.status(400).json({ error: 'Invalid media type. Must be "image" or "video"' });
    }
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(pointId)) {
      return res.status(400).json({ error: 'Invalid point ID format' });
    }
    
    const inspectionPoint = await InspectionPoint.findById(pointId);
    if (!inspectionPoint) {
      return res.status(404).json({ error: 'Inspection point not found' });
    }
    
    // Check if inspection is submitted
    const inspection = await Inspection.findById(inspectionPoint.inspectionId);
    if (!inspection) {
      return res.status(404).json({ error: 'Inspection not found' });
    }
    if (inspection.status === 'submitted') {
      return res.status(400).json({ error: 'Cannot add media to submitted inspection' });
    }
    
    const media = new Media({
      inspectionPointId: pointId,
      type,
      url
    });
    
    await media.save();
    
    res.status(201).json(media);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
