# Environment Variables Setup

Create these two files with the following content:

## Backend Environment File

**File path:** `backend/.env`

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/eduhub
```

**For MongoDB Atlas (Cloud):**
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/eduhub?retryWrites=true&w=majority
```

## Frontend Environment File

**File path:** `frontend/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**If you change the backend port**, update this URL accordingly.

---

## Quick Creation (Windows PowerShell)

Run these commands from the project root:

```powershell
# Backend .env
@"
PORT=5000
MONGODB_URI=mongodb://localhost:27017/eduhub
"@ | Out-File -FilePath backend\.env -Encoding utf8

# Frontend .env.local
@"
NEXT_PUBLIC_API_URL=http://localhost:5000/api
"@ | Out-File -FilePath frontend\.env.local -Encoding utf8
```

## Quick Creation (Linux/Mac)

```bash
# Backend .env
cat > backend/.env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/eduhub
EOF

# Frontend .env.local
cat > frontend/.env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:5000/api
EOF
```

---

**Note:** These files are already in `.gitignore` so they won't be committed to version control.

