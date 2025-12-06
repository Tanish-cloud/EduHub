# 🚀 Quick Start Guide

Get EduHub running in 5 minutes!

## Prerequisites Check

- ✅ Node.js installed (v18+)
- ✅ MongoDB installed and running (or Atlas account)

## Setup Steps

### 1. Install Everything

```bash
npm run install-all
```

### 2. Create Environment Files

**Create `backend/.env`:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/eduhub
```

**Create `frontend/.env.local`:**
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Seed Database (Get Sample Courses)

```bash
cd backend
node seed.js
cd ..
```

### 4. Start Everything

```bash
npm run dev
```

✅ **Done!** Open http://localhost:3000 in your browser.

## What to Do Next

1. Browse courses on the homepage
2. Click a course to see details
3. Click "Buy Now" to test checkout
4. View your receipt
5. Go to "My Courses" and track progress

## Troubleshooting

**MongoDB not connecting?**
- Make sure MongoDB is running: `mongod` (or check services)
- For Atlas: Update `MONGODB_URI` in `backend/.env`

**Port already in use?**
- Change ports in `.env` files and `package.json`

**Need help?** Check `SETUP.md` for detailed instructions.

---

Happy Learning! 📚✨

