const express = require('express');
const router = express.Router();
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

// Create enrollment (purchase)
router.post('/', async (req, res) => {
  try {
    const { courseId, userId } = req.body;

    // Get course details
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // Generate receipt ID
    const receiptId = `REC-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create enrollment
    const enrollment = new Enrollment({
      userId: userId || 'user-1',
      courseId: course._id,
      receiptId,
      totalPrice: course.price,
      purchaseDate: new Date()
    });

    await enrollment.save();

    // Increment course students count
    course.students += 1;
    await course.save();

    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all enrollments for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const userId = req.params.userId || 'user-1';
    const enrollments = await Enrollment.find({ userId })
      .populate('courseId')
      .sort({ purchaseDate: -1 });
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single enrollment by receipt ID
router.get('/receipt/:receiptId', async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({ receiptId: req.params.receiptId })
      .populate('courseId');
    
    if (!enrollment) {
      return res.status(404).json({ error: 'Receipt not found' });
    }
    
    res.json(enrollment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update progress
router.patch('/:enrollmentId/progress', async (req, res) => {
  try {
    const { progress } = req.body;
    
    if (progress < 0 || progress > 100) {
      return res.status(400).json({ error: 'Progress must be between 0 and 100' });
    }

    const enrollment = await Enrollment.findByIdAndUpdate(
      req.params.enrollmentId,
      { progress },
      { new: true }
    ).populate('courseId');

    if (!enrollment) {
      return res.status(404).json({ error: 'Enrollment not found' });
    }

    res.json(enrollment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

