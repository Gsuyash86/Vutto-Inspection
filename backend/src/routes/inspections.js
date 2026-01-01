import express from 'express';
import {
  createInspection,
  getInspectionById,
  addInspectionPoint,
  updateInspectionPoint,
  submitInspection
} from '../controllers/inspectionController.js';
import {
  addDefect,
  addMedia
} from '../controllers/inspectionPointController.js';

const router = express.Router();

/**
 * @swagger
 * /inspections:
 *   post:
 *     summary: Create a new inspection
 *     tags: [Inspections]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - bikeId
 *             properties:
 *               bikeId:
 *                 type: string
 *                 example: 507f1f77bcf86cd799439011
 *     responses:
 *       201:
 *         description: Inspection created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Inspection'
 *       400:
 *         description: Missing required field or invalid bikeId
 *       404:
 *         description: Bike not found
 */
router.post('/', createInspection);

/**
 * @swagger
 * /inspections/{id}:
 *   get:
 *     summary: Get an inspection by ID with full details
 *     tags: [Inspections]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Inspection ID
 *     responses:
 *       200:
 *         description: Inspection details with points, defects, and media
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Inspection'
 *                 - type: object
 *                   properties:
 *                     points:
 *                       type: array
 *                       items:
 *                         allOf:
 *                           - $ref: '#/components/schemas/InspectionPoint'
 *                           - type: object
 *                             properties:
 *                               defects:
 *                                 type: array
 *                                 items:
 *                                   $ref: '#/components/schemas/Defect'
 *                               media:
 *                                 type: array
 *                                 items:
 *                                   $ref: '#/components/schemas/Media'
 *       404:
 *         description: Inspection not found
 */
router.get('/:id', getInspectionById);

/**
 * @swagger
 * /inspections/points/{pointId}/defects:
 *   post:
 *     summary: Add a defect to an inspection point
 *     tags: [Inspection Points]
 *     parameters:
 *       - in: path
 *         name: pointId
 *         required: true
 *         schema:
 *           type: string
 *         description: Inspection Point ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - type
 *               - severity
 *               - description
 *               - refurbCost
 *             properties:
 *               type:
 *                 type: string
 *                 example: Rust
 *               severity:
 *                 type: string
 *                 enum: [minor, major, critical]
 *                 example: critical
 *               description:
 *                 type: string
 *                 example: Chain has significant rust
 *               refurbCost:
 *                 type: number
 *                 example: 30.0
 *     responses:
 *       201:
 *         description: Defect added successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Defect'
 *       400:
 *         description: Missing required fields or inspection is submitted
 *       404:
 *         description: Inspection point not found
 */
router.post('/points/:pointId/defects', addDefect);

/**
 * @swagger
 * /inspections/points/{pointId}/media:
 *   post:
 *     summary: Add media to an inspection point
 *     tags: [Inspection Points]
 *     parameters:
 *       - in: path
 *         name: pointId
 *         required: true
 *         schema:
 *           type: string
 *         description: Inspection Point ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - type
 *               - url
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [image, video]
 *                 example: image
 *               url:
 *                 type: string
 *                 example: https://mock-storage.example.com/image.jpg
 *     responses:
 *       201:
 *         description: Media added successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Media'
 *       400:
 *         description: Missing required fields or invalid media type
 *       404:
 *         description: Inspection point not found
 */
router.post('/points/:pointId/media', addMedia);

/**
 * @swagger
 * /inspections/{id}/points:
 *   post:
 *     summary: Add an inspection point to an inspection
 *     tags: [Inspections]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Inspection ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - category
 *               - name
 *             properties:
 *               category:
 *                 type: string
 *                 example: Frame
 *               name:
 *                 type: string
 *                 example: Frame Structure
 *               status:
 *                 type: string
 *                 enum: [pass, fail]
 *                 default: pass
 *               notes:
 *                 type: string
 *                 example: Frame is in good condition
 *               order:
 *                 type: number
 *                 default: 0
 *                 example: 1
 *     responses:
 *       201:
 *         description: Inspection point added successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/InspectionPoint'
 *       400:
 *         description: Missing required fields or inspection is submitted
 *       404:
 *         description: Inspection not found
 */
router.post('/:id/points', addInspectionPoint);

/**
 * @swagger
 * /inspections/{id}/points/{pointId}:
 *   put:
 *     summary: Update an inspection point
 *     tags: [Inspections]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Inspection ID
 *       - in: path
 *         name: pointId
 *         required: true
 *         schema:
 *           type: string
 *         description: Inspection Point ID
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               category:
 *                 type: string
 *               name:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [pass, fail]
 *               notes:
 *                 type: string
 *               order:
 *                 type: number
 *     responses:
 *       200:
 *         description: Inspection point updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/InspectionPoint'
 *       400:
 *         description: Invalid ID format or inspection is submitted
 *       404:
 *         description: Inspection or inspection point not found
 */
router.put('/:id/points/:pointId', updateInspectionPoint);

/**
 * @swagger
 * /inspections/{id}/submit:
 *   post:
 *     summary: Submit an inspection (calculate cost, generate summary, make decision)
 *     tags: [Inspections]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Inspection ID
 *     responses:
 *       200:
 *         description: Inspection submitted successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Inspection'
 *                 - type: object
 *                   properties:
 *                     decisionReasoning:
 *                       type: string
 *                       description: Explanation for the decision
 *                       example: Rejected due to presence of critical defects
 *       400:
 *         description: Invalid inspection ID format
 *       404:
 *         description: Inspection not found
 *       500:
 *         description: Server error
 */
router.post('/:id/submit', submitInspection);

export default router;
