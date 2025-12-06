# 🌐 How to Access the EduHub Website

## Quick Start Guide

### Step 1: Make Sure MongoDB is Running

**Check if MongoDB is running:**
```bash
# Windows - Check service
sc query MongoDB
```

**If not running, start it:**
```bash
# Windows
net start MongoDB
```

**Or use MongoDB Atlas (Cloud):**
- Update `backend/.env` with your Atlas connection string

### Step 2: Seed the Database (First Time Only)

```bash
cd backend
node seed.js
cd ..
```

You should see:
```
✅ Connected to MongoDB successfully!
📚 Inserting 22 courses...
✅ Successfully inserted 22 courses!
```

### Step 3: Start the Servers

**From the project root directory:**

```bash
npm run dev
```

This starts:
- ✅ Backend API on **http://localhost:5000**
- ✅ Frontend app on **http://localhost:3000**

### Step 4: Open in Browser

**Open your web browser and go to:**

```
http://localhost:3000
```

That's it! You should see the EduHub homepage with all courses.

## What You'll See

1. **Homepage** - Browse all 22 courses
2. **Click "Login"** (top right) to sign in
3. **Use demo account:**
   - Email: `demo@eduhub.com`
   - Password: `demo123`
4. **After login**, you can:
   - View your profile
   - See "My Courses"
   - Purchase courses
   - Track progress

## Troubleshooting

### "Cannot GET /" or Page Not Found
- Make sure frontend server is running on port 3000
- Check terminal for errors

### "No courses available"
- Run: `cd backend && node seed.js`
- Make sure MongoDB is running

### Port Already in Use
- Run: `.\fix-port-5000.ps1` (PowerShell)
- Or: `cmd /c fix-port-5000.bat` (CMD)
- Then restart: `npm run dev`

### Backend Not Responding
- Check if backend is running on port 5000
- Visit: http://localhost:5000/api/health
- Should show: `{"status":"OK","message":"EduHub API is running"}`

## Quick Commands Summary

```bash
# Start everything
npm run dev

# Seed database (first time)
cd backend && node seed.js && cd ..

# Fix port issues
.\fix-port-5000.ps1

# Check if servers are running
# Visit: http://localhost:3000 (frontend)
# Visit: http://localhost:5000/api/health (backend)
```

---

**🎉 Once servers are running, just open http://localhost:3000 in your browser!**

