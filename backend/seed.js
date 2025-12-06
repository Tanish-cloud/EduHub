const mongoose = require('mongoose');
require('dotenv').config();
const Course = require('./models/Course');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/eduhub';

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
  },
  {
    title: 'Machine Learning Fundamentals',
    description: 'Introduction to machine learning algorithms, neural networks, and deep learning. Hands-on projects with TensorFlow and PyTorch.',
    instructor: 'Prof. James Wilson',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop',
    category: 'Artificial Intelligence',
    duration: '55 hours',
    rating: 4.8,
    students: 1890
  },
  {
    title: 'Classical Physics: Mechanics and Thermodynamics',
    description: 'Comprehensive study of classical mechanics, energy, motion, forces, and thermodynamics. Perfect for engineering and physics students.',
    instructor: 'Dr. Robert Chang',
    price: 84.99,
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=600&fit=crop',
    category: 'Physics',
    duration: '65 hours',
    rating: 4.6,
    students: 980
  },
  {
    title: 'General Science Essentials',
    description: 'Explore biology, chemistry, earth science, and astronomy. Understand the fundamentals of natural sciences with engaging experiments and real-world applications.',
    instructor: 'Dr. Jennifer Lee',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=600&fit=crop',
    category: 'Science',
    duration: '45 hours',
    rating: 4.5,
    students: 1120
  },
  {
    title: 'Python for Data Science',
    description: 'Learn Python programming, data analysis, visualization, and machine learning. Perfect for beginners and aspiring data scientists.',
    instructor: 'Dr. Michael Chen',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=600&fit=crop',
    category: 'Data Science',
    duration: '45 hours',
    rating: 4.7,
    students: 1980
  },
  {
    title: 'Full Stack Web Development',
    description: 'Build complete web applications from frontend to backend. Learn React, Node.js, Express, databases, authentication, and deployment.',
    instructor: 'Mark Anderson',
    price: 109.99,
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
    category: 'Web Development',
    duration: '80 hours',
    rating: 4.8,
    students: 1560
  },
  {
    title: 'UI/UX Design Masterclass',
    description: 'Design beautiful and intuitive user interfaces. Learn design principles, Figma, prototyping, and user research methods.',
    instructor: 'Emily Rodriguez',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
    category: 'Design',
    duration: '35 hours',
    rating: 4.9,
    students: 1750
  },
  {
    title: 'Mobile App Development with React Native',
    description: 'Build cross-platform mobile apps for iOS and Android using React Native. Create professional apps from scratch.',
    instructor: 'David Kim',
    price: 94.99,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
    category: 'Mobile Development',
    duration: '50 hours',
    rating: 4.6,
    students: 1640
  },
  {
    title: 'Digital Marketing Essentials',
    description: 'Master SEO, social media marketing, content creation, and analytics. Grow your business with proven marketing strategies.',
    instructor: 'Lisa Anderson',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    category: 'Marketing',
    duration: '30 hours',
    rating: 4.5,
    students: 2120
  },
  {
    title: 'Advanced JavaScript and ES6+',
    description: 'Deep dive into modern JavaScript features, async programming, closures, promises, async/await, and advanced patterns.',
    instructor: 'Chris Martinez',
    price: 74.99,
    image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&h=600&fit=crop',
    category: 'Programming',
    duration: '40 hours',
    rating: 4.7,
    students: 1430
  },
  {
    title: 'Database Design and SQL',
    description: 'Learn to design efficient databases, write complex SQL queries, and manage data with MySQL, PostgreSQL, and MongoDB.',
    instructor: 'Dr. Patricia Brown',
    price: 64.99,
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=600&fit=crop',
    category: 'Database',
    duration: '35 hours',
    rating: 4.6,
    students: 1290
  },
  {
    title: 'Quantum Physics and Modern Physics',
    description: 'Explore quantum mechanics, relativity, particle physics, and the fascinating world of modern physics theories and applications.',
    instructor: 'Prof. Richard Davis',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&h=600&fit=crop',
    category: 'Physics',
    duration: '60 hours',
    rating: 4.8,
    students: 760
  },
  {
    title: 'Organic Chemistry Fundamentals',
    description: 'Master the structure, properties, and reactions of organic compounds. Learn about functional groups, mechanisms, and synthesis.',
    instructor: 'Dr. Susan Taylor',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=800&h=600&fit=crop',
    category: 'Chemistry',
    duration: '55 hours',
    rating: 4.7,
    students: 890
  },
  {
    title: 'Human Biology and Anatomy',
    description: 'Comprehensive study of human body systems, anatomy, physiology, and medical terminology. Essential for healthcare professionals.',
    instructor: 'Dr. Amanda White',
    price: 84.99,
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop',
    category: 'Biology',
    duration: '65 hours',
    rating: 4.9,
    students: 1320
  },
  {
    title: 'Cloud Computing with AWS',
    description: 'Learn Amazon Web Services (AWS), cloud architecture, EC2, S3, Lambda, and DevOps. Get AWS certified!',
    instructor: 'John Smith',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop',
    category: 'Cloud Computing',
    duration: '70 hours',
    rating: 4.8,
    students: 1680
  },
  {
    title: 'Cybersecurity Fundamentals',
    description: 'Learn to protect systems and networks from cyber threats. Study encryption, network security, ethical hacking, and risk management.',
    instructor: 'Mike Johnson',
    price: 94.99,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
    category: 'Security',
    duration: '50 hours',
    rating: 4.7,
    students: 1540
  },
  {
    title: 'Game Development with Unity',
    description: 'Create 2D and 3D games using Unity game engine. Learn C# scripting, physics, animation, and game design principles.',
    instructor: 'Emma Wilson',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop',
    category: 'Game Development',
    duration: '60 hours',
    rating: 4.6,
    students: 1090
  },
  {
    title: 'Linear Algebra for Engineers',
    description: 'Master vectors, matrices, eigenvalues, linear transformations, and their applications in engineering and computer science.',
    instructor: 'Dr. Thomas Miller',
    price: 74.99,
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&h=600&fit=crop',
    category: 'Mathematics',
    duration: '45 hours',
    rating: 4.8,
    students: 920
  },
  {
    title: 'Blockchain and Cryptocurrency',
    description: 'Understand blockchain technology, smart contracts, cryptocurrency, DeFi, and build decentralized applications (DApps).',
    instructor: 'Kevin Lee',
    price: 109.99,
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop',
    category: 'Blockchain',
    duration: '55 hours',
    rating: 4.9,
    students: 1870
  },
  {
    title: 'DevOps and CI/CD Pipeline',
    description: 'Learn Docker, Kubernetes, Jenkins, Git, CI/CD pipelines, and infrastructure as code. Master modern DevOps practices.',
    instructor: 'Sarah Chen',
    price: 94.99,
    image: 'https://images.unsplash.com/photo-1618401479427-c8ef9465fbe1?w=800&h=600&fit=crop',
    category: 'DevOps',
    duration: '50 hours',
    rating: 4.7,
    students: 1410
  }
];

async function seed() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    console.log('📍 MongoDB URI:', MONGODB_URI.replace(/\/\/.*@/, '//***:***@')); // Hide credentials
    
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('✅ Connected to MongoDB successfully!');

    // Clear existing courses
    const deletedCount = await Course.deleteMany({});
    console.log(`🗑️  Cleared ${deletedCount.deletedCount} existing courses`);

    // Insert sample courses
    console.log(`📚 Inserting ${sampleCourses.length} courses...`);
    const result = await Course.insertMany(sampleCourses);
    console.log(`✅ Successfully inserted ${result.length} courses!`);
    
    // Show sample of inserted courses
    console.log('\n📖 Sample courses added:');
    result.slice(0, 5).forEach((course, index) => {
      console.log(`   ${index + 1}. ${course.title} - $${course.price}`);
    });
    if (result.length > 5) {
      console.log(`   ... and ${result.length - 5} more courses`);
    }

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error seeding database:');
    if (error.name === 'MongoServerSelectionError') {
      console.error('   ⚠️  MongoDB connection failed!');
      console.error('   💡 Make sure MongoDB is running on your system.');
      console.error('   💡 For local MongoDB, run: mongod');
      console.error('   💡 Or update MONGODB_URI in backend/.env for MongoDB Atlas');
    } else {
      console.error('   Error details:', error.message);
    }
    process.exit(1);
  }
}

seed();

