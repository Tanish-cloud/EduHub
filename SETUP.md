# Quick Setup Guide

Follow these steps to get EduHub running on your machine:

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or Atlas account)
- npm or yarn

## Step-by-Step Setup

### 1. Install Dependencies

Run from the root directory:

```bash
npm run install-all
```

This will install:
- Root dependencies (concurrently, nodemon)
- Backend dependencies (Express, Mongoose, etc.)
- Frontend dependencies (Next.js, React, Tailwind, etc.)

### 2. Configure MongoDB

**Option A: Local MongoDB**
- Make sure MongoDB is installed and running
- Default connection: `mongodb://localhost:27017/eduhub`

**Option B: MongoDB Atlas**
- Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Get your connection string
- Update it in `backend/.env`

### 3. Create Environment Files

**Backend** - Create `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/eduhub
```

**Frontend** - Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 4. Seed the Database (Optional)

To populate the database with sample courses:

```bash
cd backend
node seed.js
```

You should see:
```
✅ Connected to MongoDB
🗑️  Cleared existing courses
✅ Inserted 6 courses
```

### 5. Start the Application

From the root directory:

```bash
npm run dev
```

This starts both:
- Backend server on http://localhost:5000
- Frontend app on http://localhost:3000

### 6. Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api/health

## Troubleshooting

### MongoDB Connection Issues

**Error: "MongoDB Connection Error"**
- Make sure MongoDB is running
- Check if the connection string in `.env` is correct
- For Atlas: Ensure your IP is whitelisted and credentials are correct

### Port Already in Use

**Error: "Port 5000/3000 already in use"**
- Change the port in `backend/.env` (for backend)
- Change the port in `frontend/package.json` dev script (for frontend)

### Module Not Found

**Error: "Cannot find module"**
- Make sure you ran `npm run install-all`
- Delete `node_modules` and reinstall if needed

### CORS Errors

- Make sure backend is running on port 5000
- Verify `NEXT_PUBLIC_API_URL` in `frontend/.env.local` is correct

## Development Tips

- Backend hot-reloads automatically with nodemon
- Frontend hot-reloads automatically with Next.js
- Check browser console for frontend errors
- Check terminal for backend errors

## Next Steps

1. Browse courses on the home page
2. View course details
3. Purchase a course (test checkout flow)
4. View your receipt
5. Go to "My Courses" to track progress

Enjoy learning! 🚀

