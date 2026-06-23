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

// 3. PUT: Update an existing job post by ID
router.put('/:id', async (req, res) => {
  try {
    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedJob) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.status(200).json(updatedJob);
  } catch (error) {
    res.status(500).json({ message: 'Error updating job post', error: error.message });
  }
});

// 4. DELETE: Delete a job post by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id);
    if (!deletedJob) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.status(200).json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting job post', error: error.message });
  }
});

// 5. POST: Archive multiple jobs (setting status to 'Archived')
router.post('/batch-archive', async (req, res) => {
  try {
    const { ids } = req.body;
    await Job.updateMany({ _id: { $in: ids } }, { status: 'Archived' });
    res.status(200).json({ message: 'Jobs archived successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error archiving jobs', error: error.message });
  }
});

// 6. POST: Delete multiple jobs
router.post('/batch-delete', async (req, res) => {
  try {
    const { ids } = req.body;
    await Job.deleteMany({ _id: { $in: ids } });
    res.status(200).json({ message: 'Jobs deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting jobs', error: error.message });
  }
});

// 7. POST: Restore multiple archived jobs (setting status to 'Bookmarked')
router.post('/batch-restore', async (req, res) => {
  try {
    const { ids } = req.body;
    await Job.updateMany({ _id: { $in: ids } }, { status: 'Bookmarked' });
    res.status(200).json({ message: 'Jobs restored successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error restoring jobs', error: error.message });
  }
});

export default router;