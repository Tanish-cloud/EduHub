# 🔧 Fix: "No Courses Available" Issue

If you're seeing "No courses available at the moment", follow these steps:

## Step 1: Check MongoDB is Running

**Windows:**
```bash
# Check if MongoDB service is running
sc query MongoDB

# Or start it:
net start MongoDB
```

**Alternative - Use MongoDB Atlas (Cloud):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a free cluster
4. Get your connection string
5. Update `backend/.env` with your connection string

## Step 2: Seed the Database

Open a **new terminal** and run:

```bash
cd backend
node seed.js
```

**You should see:**
```
✅ Connected to MongoDB successfully!
🗑️  Cleared X existing courses
📚 Inserting 22 courses...
✅ Successfully inserted 22 courses!
```

## Step 3: Verify Courses Were Added

**Option A: Check API directly**
Open in browser: http://localhost:5000/api/courses

**Option B: Check frontend**
Open in browser: http://localhost:3000

## Step 4: Restart Servers (if needed)

If courses still don't show:

```bash
# Stop current servers (Ctrl+C)
# Then restart:
npm run dev
```

## Common Issues

### Issue: "MongoServerSelectionError"
**Solution:** MongoDB is not running. Start MongoDB or use MongoDB Atlas.

### Issue: Seed script runs but no output
**Solution:** Check if MongoDB is actually running:
```bash
mongosh
# Or
mongo
```

### Issue: Backend server not running
**Solution:** Make sure backend is running on port 5000:
```bash
cd backend
npm run dev
```

### Issue: Frontend can't connect to backend
**Solution:** Check `frontend/.env.local` exists with:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Quick Test

Run this to test everything:

```bash
# Terminal 1: Start MongoDB (if local)
mongod

# Terminal 2: Seed database
cd backend
node seed.js

# Terminal 3: Start servers
npm run dev
```

Then visit: http://localhost:3000

---

**Still having issues?** Check `SEED_INSTRUCTIONS.md` for detailed troubleshooting.

