const mongoose = require('mongoose');
require('dotenv').config({ path: './backend/.env' });
const Course = require('./backend/models/Course');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/eduhub';

async function checkAndSeed() {
  console.log('🔍 Checking MongoDB connection...\n');
  
  try {
    // Try to connect
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('✅ MongoDB connected successfully!\n');
    
    // Check existing courses
    const existingCount = await Course.countDocuments();
    console.log(`📊 Current courses in database: ${existingCount}\n`);
    
    if (existingCount === 0) {
      console.log('📚 No courses found. Seeding database...\n');
      
      // Load and insert courses
      const fs = require('fs');
      const seedFile = fs.readFileSync('./backend/seed.js', 'utf8');
      
      // Extract sampleCourses array (simple approach)
      const sampleCourses = [
        {
          title: 'Complete Web Development Bootcamp',
          description: 'Master modern web development with HTML, CSS, JavaScript, React, Node.js, and MongoDB. Build real-world projects and land your dream job!',
          instructor: 'Sarah Johnson',
          price: 89.99,
          image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop',
          category: 'Web Development',
          duration: '60 hours',
          rating: 4.8,
          students: 1250
        },
        {
          title: 'Data Structures and Algorithms (DSA)',
          description: 'Master fundamental data structures like arrays, linked lists, stacks, queues, trees, and graphs. Learn essential algorithms and problem-solving techniques for coding interviews.',
          instructor: 'Prof. Alex Thompson',
          price: 94.99,
          image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop',
          category: 'Computer Science',
          duration: '70 hours',
          rating: 4.9,
          students: 2100
        },
        {
          title: 'Discrete Mathematics',
          description: 'Learn the mathematical foundations of computer science. Topics include logic, sets, relations, functions, graph theory, combinatorics, and proof techniques.',
          instructor: 'Dr. Maria Garcia',
          price: 79.99,
          image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=600&fit=crop',
          category: 'Mathematics',
          duration: '50 hours',
          rating: 4.7,
          students: 1450
        }
      ];
      
      // For now, just run the actual seed script
      console.log('💡 Please run: cd backend && node seed.js\n');
      
    } else {
      console.log('✅ Database already has courses!');
      const sample = await Course.find().limit(3);
      console.log('\n📖 Sample courses:');
      sample.forEach(c => console.log(`   - ${c.title}`));
    }
    
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.error('\n💡 Solutions:');
    console.error('   1. Make sure MongoDB is running');
    console.error('   2. Check backend/.env file has correct MONGODB_URI');
    console.error('   3. For local MongoDB, start it with: mongod');
    console.error('   4. Or use MongoDB Atlas cloud service');
    process.exit(1);
  }
}

checkAndSeed();

