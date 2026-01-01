import Inspection from '../models/Inspection.js';
import InspectionPoint from '../models/InspectionPoint.js';
import Bike from '../models/Bike.js';
import mongoose from 'mongoose';
import { submitInspection as submitInspectionService } from '../services/inspectionService.js';
import { makeDecision } from '../services/decisionService.js';

export const createInspection = async (req, res) => {
  try {
    const { bikeId } = req.body;
    
    if (!bikeId) {
      return res.status(400).json({ error: 'Missing required field: bikeId' });
    }
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(bikeId)) {
      return res.status(400).json({ error: 'Invalid bikeId format' });
    }
    
    // Verify bike exists
    const bike = await Bike.findById(bikeId);
    if (!bike) {
      return res.status(404).json({ error: 'Bike not found' });
    }
    
    const inspection = new Inspection({
      bikeId,
      status: 'draft'
    });
    
    await inspection.save();
    
    // Ensure _id is returned as string
    const inspectionData = inspection.toObject();
    inspectionData._id = inspectionData._id.toString();
    
    res.status(201).json(inspectionData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getInspectionById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Trim whitespace and validate ObjectId format
    const trimmedId = id?.trim();
    if (!trimmedId || !mongoose.Types.ObjectId.isValid(trimmedId)) {
      return res.status(400).json({ 
        error: 'Invalid inspection ID format',
        receivedId: id,
        isValid: mongoose.Types.ObjectId.isValid(trimmedId || '')
      });
    }
    
    const inspection = await Inspection.findById(trimmedId)
      .populate('bikeId');
    
    if (!inspection) {
      return res.status(404).json({ error: 'Inspection not found', id: trimmedId });
    }
    
    // Get all inspection points
    const inspectionPoints = await InspectionPoint.find({ inspectionId: inspection._id })
      .sort({ order: 1, createdAt: 1 });
    
    // Get defects and media for each point
    const Defect = (await import('../models/Defect.js')).default;
    const Media = (await import('../models/Media.js')).default;
    
    const pointsWithDetails = await Promise.all(
      inspectionPoints.map(async (point) => {
        const defects = await Defect.find({ inspectionPointId: point._id });
        const media = await Media.find({ inspectionPointId: point._id });
        
        return {
          ...point.toObject(),
          defects,
          media
        };
      })
    );
    
    const inspectionData = inspection.toObject();
    inspectionData.points = pointsWithDetails;
    
    res.json(inspectionData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const addInspectionPoint = async (req, res) => {
  try {
    const { id } = req.params; // Route parameter is :id, not :inspectionId
    const { category, name, status, notes, order } = req.body;
    
    if (!category || !name) {
      return res.status(400).json({ error: 'Missing required fields: category, name' });
    }
    
    // Trim whitespace and validate ObjectId format
    const trimmedId = id?.trim();
    if (!trimmedId || !mongoose.Types.ObjectId.isValid(trimmedId)) {
      return res.status(400).json({ 
        error: 'Invalid inspection ID format',
        receivedId: id
      });
    }
    
    const inspection = await Inspection.findById(trimmedId);
    if (!inspection) {
      return res.status(404).json({ error: 'Inspection not found', id: trimmedId });
    }
    
    if (inspection.status === 'submitted') {
      return res.status(400).json({ error: 'Cannot add points to submitted inspection' });
    }
    
    const inspectionPoint = new InspectionPoint({
      inspectionId: trimmedId,
      category,
      name,
      status: status || 'pass',
      notes: notes || '',
      order: order || 0
    });
    
    await inspectionPoint.save();
    
    res.status(201).json(inspectionPoint);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateInspectionPoint = async (req, res) => {
  try {
    const { id, pointId } = req.params; // Route parameters are :id and :pointId
    const { category, name, status, notes, order } = req.body;
    
    // Trim whitespace and validate ObjectId formats
    const trimmedInspectionId = id?.trim();
    const trimmedPointId = pointId?.trim();
    
    if (!trimmedInspectionId || !mongoose.Types.ObjectId.isValid(trimmedInspectionId)) {
      return res.status(400).json({ error: 'Invalid inspection ID format', receivedId: id });
    }
    if (!trimmedPointId || !mongoose.Types.ObjectId.isValid(trimmedPointId)) {
      return res.status(400).json({ error: 'Invalid point ID format', receivedId: pointId });
    }
    
    const inspection = await Inspection.findById(trimmedInspectionId);
    if (!inspection) {
      return res.status(404).json({ error: 'Inspection not found', id: trimmedInspectionId });
    }
    
    if (inspection.status === 'submitted') {
      return res.status(400).json({ error: 'Cannot update points in submitted inspection' });
    }
    
    const inspectionPoint = await InspectionPoint.findOne({
      _id: trimmedPointId,
      inspectionId: trimmedInspectionId
    });
    
    if (!inspectionPoint) {
      return res.status(404).json({ error: 'Inspection point not found' });
    }
    
    if (category !== undefined) inspectionPoint.category = category;
    if (name !== undefined) inspectionPoint.name = name;
    if (status !== undefined) inspectionPoint.status = status;
    if (notes !== undefined) inspectionPoint.notes = notes;
    if (order !== undefined) inspectionPoint.order = order;
    
    await inspectionPoint.save();
    
    res.json(inspectionPoint);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const submitInspection = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Trim whitespace and validate ObjectId format
    const trimmedId = id?.trim();
    if (!trimmedId || !mongoose.Types.ObjectId.isValid(trimmedId)) {
      return res.status(400).json({ 
        error: 'Invalid inspection ID format',
        receivedId: id
      });
    }
    
    // Submit inspection (calculate cost, generate summary)
    const inspection = await submitInspectionService(trimmedId);
    
    // Make decision
    const { decision, reasoning } = await makeDecision(inspection);
    
    // Update inspection with decision
    inspection.decision = decision;
    await inspection.save();
    
    // Update bike status based on inspection decision
    const bike = await Bike.findById(inspection.bikeId);
    if (bike) {
      if (decision === 'BUY') {
        bike.status = 'inspected';
      } else if (decision === 'REJECT') {
        bike.status = 'rejected';
      }
      await bike.save();
    }
    
    // Populate bikeId to ensure it's included in response
    await inspection.populate('bikeId');
    
    res.json({
      ...inspection.toObject(),
      decisionReasoning: reasoning
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
