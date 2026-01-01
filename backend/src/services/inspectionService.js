import Inspection from '../models/Inspection.js';
import InspectionPoint from '../models/InspectionPoint.js';
import Defect from '../models/Defect.js';

export const calculateTotalRefurbCost = async (inspectionId) => {
  // Get all inspection points for this inspection
  const inspectionPoints = await InspectionPoint.find({ inspectionId });
  const pointIds = inspectionPoints.map(point => point._id);
  
  // Get all defects for these points
  const defects = await Defect.find({ inspectionPointId: { $in: pointIds } });
  
  // Sum all refurb costs
  const totalCost = defects.reduce((sum, defect) => sum + defect.refurbCost, 0);
  
  return totalCost;
};

export const generateSummary = async (inspectionId) => {
  const inspection = await Inspection.findById(inspectionId).populate('bikeId');
  const inspectionPoints = await InspectionPoint.find({ inspectionId }).sort({ order: 1 });
  const pointIds = inspectionPoints.map(point => point._id);
  const defects = await Defect.find({ inspectionPointId: { $in: pointIds } });
  
  const totalPoints = inspectionPoints.length;
  const passedPoints = inspectionPoints.filter(p => p.status === 'pass').length;
  const failedPoints = totalPoints - passedPoints;
  const totalDefects = defects.length;
  const criticalDefects = defects.filter(d => d.severity === 'critical').length;
  const majorDefects = defects.filter(d => d.severity === 'major').length;
  const minorDefects = defects.filter(d => d.severity === 'minor').length;
  
  const summary = `Inspection completed for ${inspection.bikeId.make} ${inspection.bikeId.model} (${inspection.bikeId.year}). ` +
    `Total inspection points: ${totalPoints} (${passedPoints} passed, ${failedPoints} failed). ` +
    `Found ${totalDefects} defects: ${criticalDefects} critical, ${majorDefects} major, ${minorDefects} minor. ` +
    `Total refurb cost: $${inspection.totalRefurbCost.toFixed(2)}.`;
  
  return summary;
};

export const submitInspection = async (inspectionId) => {
  const inspection = await Inspection.findById(inspectionId);
  
  if (!inspection) {
    throw new Error('Inspection not found');
  }
  
  if (inspection.status === 'submitted') {
    throw new Error('Inspection already submitted');
  }
  
  // Calculate total refurb cost
  const totalCost = await calculateTotalRefurbCost(inspectionId);
  
  // Generate summary
  const summary = await generateSummary(inspectionId);
  
  // Update inspection
  inspection.totalRefurbCost = totalCost;
  inspection.summary = summary;
  inspection.status = 'submitted';
  inspection.submittedAt = new Date();
  
  await inspection.save();
  
  return inspection;
};
