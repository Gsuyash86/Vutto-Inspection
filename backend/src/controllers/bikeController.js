import Bike from '../models/Bike.js';

export const createBike = async (req, res) => {
  try {
    const { make, model, year, purchasePrice } = req.body;
    
    if (!make || !model || !year || purchasePrice === undefined) {
      return res.status(400).json({ error: 'Missing required fields: make, model, year, purchasePrice' });
    }
    
    const bike = new Bike({
      make,
      model,
      year,
      purchasePrice
    });
    
    await bike.save();
    
    res.status(201).json(bike);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getBikes = async (req, res) => {
  try {
    const bikes = await Bike.find().sort({ createdAt: -1 });
    res.json(bikes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getBikeById = async (req, res) => {
  try {
    const bike = await Bike.findById(req.params.id);
    
    if (!bike) {
      return res.status(404).json({ error: 'Bike not found' });
    }
    
    // Get inspections for this bike
    const Inspection = (await import('../models/Inspection.js')).default;
    const inspections = await Inspection.find({ bikeId: bike._id }).sort({ createdAt: -1 });
    
    const bikeData = bike.toObject();
    bikeData.inspections = inspections;
    
    res.json(bikeData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
