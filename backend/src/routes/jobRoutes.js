import express from 'express';
import Job from '../models/Job.js';

const router = express.Router();

// 1. POST: Create a new job post with all expanded schema fields
router.post('/', async (req, res) => {
  try {
    const { 
      title, 
      url, 
      company, 
      location, 
      description,
      status,
      maxSalary,
      deadline,
      dateApplied,
      excitement 
    } = req.body;

    const newJob = new Job({ 
      title, 
      url, 
      company, 
      location, 
      description,
      status,
      maxSalary,
      deadline,
      dateApplied,
      excitement
    });

    const savedJob = await newJob.save();
    res.status(201).json(savedJob);
  } catch (error) {
    res.status(500).json({ message: 'Error creating job post', error: error.message });
  }
});

// 2. GET: Fetch all jobs from the database sorted by newest first
router.get('/', async (req, res) => {
  try {
    const allJobs = await Job.find({}).sort({ createdAt: -1 });
    res.status(200).json(allJobs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching jobs portfolio', error: error.message });
  }
});

export default router;