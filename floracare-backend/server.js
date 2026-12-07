import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { uploadDirectory } from './config/uploads.js';
import plantRoutes from './routes/plantRoutes.js'; // <-- Import the routes

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadDirectory));

app.use('/api/plants', plantRoutes); // <-- Connect the routes to the /api/plants endpoint

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});