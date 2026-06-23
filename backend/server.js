import express from 'express';
import dotenv from 'dotenv';
import connectDB from './src/config/db.js';       // Updated path
import jobRoutes from './src/routes/jobRoutes.js'; // Updated path

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// Register Job Routes
app.use('/api/jobs', jobRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));