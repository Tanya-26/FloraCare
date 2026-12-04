import mongoose from 'mongoose';

const plantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a plant name'],
    trim: true,
  },
  status: {
    type: String,
    required: true,
    enum: ['Healthy', 'Needs Water', 'Needs Attention', 'Sick'],
    default: 'Healthy'
  },
  imageUrl: {
    type: String,
    default: 'default-plant.jpg'
  },
  waterFrequencyDays: {
    type: Number,
    required: true,
    default: 7
  },
  lastWatered: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true // Automatically creates createdAt and updatedAt fields
});

const Plant = mongoose.model('Plant', plantSchema);
export default Plant;