import express from 'express';
import {
  createBike,
  getBikes,
  getBikeById
} from '../controllers/bikeController.js';

const router = express.Router();

/**
 * @swagger
 * /bikes:
 *   post:
 *     summary: Create a new bike
 *     tags: [Bikes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - make
 *               - model
 *               - year
 *               - purchasePrice
 *             properties:
 *               make:
 *                 type: string
 *                 example: Trek
 *               model:
 *                 type: string
 *                 example: Mountain Bike 100
 *               year:
 *                 type: number
 *                 example: 2020
 *               purchasePrice:
 *                 type: number
 *                 example: 300
 *     responses:
 *       201:
 *         description: Bike created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Bike'
 *       400:
 *         description: Missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/', createBike);

/**
 * @swagger
 * /bikes:
 *   get:
 *     summary: Get all bikes
 *     tags: [Bikes]
 *     responses:
 *       200:
 *         description: List of all bikes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Bike'
 */
router.get('/', getBikes);

/**
 * @swagger
 * /bikes/{id}:
 *   get:
 *     summary: Get a bike by ID
 *     tags: [Bikes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Bike ID
 *     responses:
 *       200:
 *         description: Bike details with inspections
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Bike'
 *                 - type: object
 *                   properties:
 *                     inspections:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Inspection'
 *       404:
 *         description: Bike not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:id', getBikeById);

export default router;
