import Inspection from '../models/Inspection.js';
import InspectionPoint from '../models/InspectionPoint.js';
import Defect from '../models/Defect.js';
import dotenv from 'dotenv';

dotenv.config();

export const makeDecision = async (inspection) => {
  const maxRefurbCostThreshold = parseFloat(process.env.MAX_REFURB_COST_THRESHOLD) || 500;
  
  // Get all inspection points for this inspection
  const inspectionPoints = await InspectionPoint.find({ inspectionId: inspection._id });
  const pointIds = inspectionPoints.map(point => point._id);
  
  // Get all defects
  const defects = await Defect.find({ inspectionPointId: { $in: pointIds } });
  
  // Check for critical defects
  const hasCriticalDefects = defects.some(defect => defect.severity === 'critical');
  
  // Check total refurb cost
  const exceedsCostThreshold = inspection.totalRefurbCost > maxRefurbCostThreshold;
  
  // Decision logic: REJECT if critical defects exist OR cost exceeds threshold
  let decision = 'BUY';
  let reasoning = '';
  
  if (hasCriticalDefects) {
    decision = 'REJECT';
    reasoning = 'Rejected due to presence of critical defects';
  } else if (exceedsCostThreshold) {
    decision = 'REJECT';
    reasoning = `Rejected due to refurb cost ($${inspection.totalRefurbCost.toFixed(2)}) exceeding threshold ($${maxRefurbCostThreshold})`;
  } else {
    decision = 'BUY';
    reasoning = `Approved for purchase. Refurb cost ($${inspection.totalRefurbCost.toFixed(2)}) is within acceptable range and no critical defects found.`;
  }
  
  return {
    decision,
    reasoning
  };
};
