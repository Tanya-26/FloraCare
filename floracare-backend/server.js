import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Initialize environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Custom Middleware
app.use(cors()); // Allows your React app on port 5173 to fetch data
app.use(express.json()); // Parses incoming JSON data
app.use('/uploads', express.static('uploads')); // Serves uploaded plant photos statically

// Basic Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'success', message: 'FloraCare API is running smoothly!' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});