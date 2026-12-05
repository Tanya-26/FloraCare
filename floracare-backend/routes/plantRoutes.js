import express from 'express';
import Plant from '../models/Plant.js';

const router = express.Router();

// GET: Fetch all plants
router.get('/', async (req, res) => {
  try {
    const plants = await Plant.find({});
    res.json(plants);
  } catch (error) {
    res.status(500).json({ message: 'Server Error: Unable to fetch plants' });
  }
});

// POST: Add a new plant
router.post('/', async (req, res) => {
  try {
    const newPlant = new Plant(req.body);
    const savedPlant = await newPlant.save();
    res.status(201).json(savedPlant);
  } catch (error) {
    res.status(400).json({ message: 'Bad Request: Invalid plant data' });
  }
});

// DELETE: Remove a plant by ID
router.delete('/:id', async (req, res) => {
  try {
    await Plant.findByIdAndDelete(req.params.id);
    res.json({ message: 'Plant successfully removed from inventory' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error: Unable to delete plant' });
  }
});

export default router;