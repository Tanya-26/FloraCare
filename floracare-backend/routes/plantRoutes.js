import express from 'express';
import Plant from '../models/Plant.js';
import multer from 'multer';
import path from 'path';
import { uploadDirectory } from '../config/uploads.js';
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDirectory);
  },
  filename: (req, file, cb) => {
    // Give the image a unique name using the current timestamp
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });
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
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const plantData = {
      name: req.body.name,
      status: req.body.status,
      waterFrequencyDays: req.body.waterFrequencyDays
    };

    // If an image was uploaded, construct its URL
    if (req.file) {
      plantData.imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    }
    const newPlant = new Plant(plantData);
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