const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  instructor: {
    type: String,
    required: true,
    default: 'Expert Instructor'
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500'
  },
  category: {
    type: String,
    default: 'General'
  },
  published: {
    type: Boolean,
    default: true
  },
  duration: {
    type: String,
    default: '10 hours'
  },
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5
  },
  students: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Course', courseSchema);

