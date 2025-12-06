#!/bin/bash

echo "========================================"
echo "  EduHub - Starting Application"
echo "========================================"
echo ""

# Check if .env files exist
if [ ! -f "backend/.env" ]; then
    echo "Creating backend/.env file..."
    cat > backend/.env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/eduhub
EOF
fi

if [ ! -f "frontend/.env.local" ]; then
    echo "Creating frontend/.env.local file..."
    echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > frontend/.env.local
fi

echo ""
echo "Checking MongoDB connection..."
echo "(Make sure MongoDB is running!)"
echo ""

echo "Starting backend and frontend servers..."
echo ""
echo "Backend will run on: http://localhost:5000"
echo "Frontend will run on: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

npm run dev

