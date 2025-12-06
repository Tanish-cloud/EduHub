# 🌱 How to Seed the Database with Courses

If you're seeing "No courses available", you need to seed the database first.

## Quick Steps

### 1. Make sure MongoDB is running

**Option A: Local MongoDB**
```bash
# Check if MongoDB is running
# Windows: Check Services or run:
mongod

# Or start MongoDB service
net start MongoDB
```

**Option B: MongoDB Atlas (Cloud)**
- Make sure you have your connection string in `backend/.env`

### 2. Seed the Database

**Method 1: Using the batch script (Windows)**
```bash
seed-database.bat
```

**Method 2: Manual seeding**
```bash
cd backend
node seed.js
```

You should see output like:
```
✅ Connected to MongoDB successfully!
🗑️  Cleared X existing courses
📚 Inserting 22 courses...
✅ Successfully inserted 22 courses!
```

### 3. Verify Courses Were Added

**Check via API (if backend is running):**
```
http://localhost:5000/api/courses
```

**Or check in browser:**
```
http://localhost:3000
```

## Troubleshooting

### MongoDB Connection Error

**Error: "MongoServerSelectionError"**

This means MongoDB is not running or not accessible.

**Solutions:**

1. **Start MongoDB locally:**
   ```bash
   # Windows
   net start MongoDB
   
   # Or run mongod directly
   mongod
   ```

2. **Use MongoDB Atlas (Cloud):**
   - Create account at https://www.mongodb.com/cloud/atlas
   - Create a free cluster
   - Get connection string
   - Update `backend/.env`:
     ```
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/eduhub
     ```

### No Output from Seed Script

If the seed script runs but shows no output:
1. Check if MongoDB is running
2. Check `backend/.env` file exists
3. Try running with explicit error output:
   ```bash
   cd backend
   node seed.js 2>&1
   ```

### Courses Still Not Showing

1. **Check backend server is running:**
   ```bash
   curl http://localhost:5000/api/courses
   ```

2. **Check frontend can reach backend:**
   - Verify `frontend/.env.local` has:
     ```
     NEXT_PUBLIC_API_URL=http://localhost:5000/api
     ```

3. **Restart both servers:**
   ```bash
   npm run dev
   ```

## After Seeding

Once seeded successfully, you should see 22 courses including:
- Data Structures and Algorithms (DSA)
- Discrete Mathematics
- Machine Learning
- Physics courses
- Science courses
- Web Development courses
- And many more!

Visit http://localhost:3000 to see all courses! 🎉

