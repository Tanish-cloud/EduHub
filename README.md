# EduHub - Educational Course Platform

A clean, interactive, beginner-friendly educational course website (MVP) built with Next.js, React, Tailwind CSS, Node.js, Express, and MongoDB.

## 🚀 Features

- ✅ **Course Listing**: Browse all published courses with attractive cards
- ✅ **Course Details**: View detailed information about each course
- ✅ **Checkout Flow**: Seamless purchase process with order summary
- ✅ **Receipt Page**: Beautiful receipt display after purchase
- ✅ **My Courses Dashboard**: Track your enrolled courses
- ✅ **Progress Tracking**: Update and track course progress (0-100%)
- ✅ **Responsive Design**: Works on all devices
- ✅ **Smooth Animations**: Framer Motion powered UI animations

## 🛠️ Tech Stack

### Frontend
- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- Framer Motion
- React Icons
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS

### Dev Tools
- Nodemon
- Concurrently
- dotenv

## 📦 Installation

1. **Clone the repository** (or navigate to the project folder)

2. **Install all dependencies**:
   ```bash
   npm run install-all
   ```

   Or install separately:
   ```bash
   # Root dependencies
   npm install

   # Backend dependencies
   cd backend
   npm install

   # Frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Set up environment variables**:

   Create `backend/.env`:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/eduhub
   ```

   Create `frontend/.env.local`:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. **Set up MongoDB**:
   
   - Make sure MongoDB is running on your system
   - Or use MongoDB Atlas and update the `MONGODB_URI` in `backend/.env`

5. **Seed the database** (optional):
   ```bash
   cd backend
   node seed.js
   ```

## 🚀 Running the Application

Run both frontend and backend simultaneously:

```bash
npm run dev
```

Or run separately:

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

## 📱 Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🎯 Usage

1. **Browse Courses**: Visit the home page to see all available courses
2. **View Details**: Click on any course to see detailed information
3. **Purchase**: Click "Buy Now" to proceed to checkout
4. **Checkout**: Review your order and confirm purchase
5. **Receipt**: View your purchase receipt
6. **My Courses**: Go to "My Courses" to see all enrolled courses
7. **Track Progress**: Use the progress slider or +10% button to update your course progress

## 📁 Project Structure

```
eduhub/
├── backend/
│   ├── models/
│   │   ├── Course.js
│   │   └── Enrollment.js
│   ├── routes/
│   │   ├── courses.js
│   │   └── enrollments.js
│   ├── server.js
│   ├── seed.js
│   └── package.json
├── frontend/
│   ├── app/
│   │   ├── courses/
│   │   ├── checkout/
│   │   ├── receipt/
│   │   ├── my-courses/
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── globals.css
│   ├── components/
│   │   └── Navbar.js
│   └── package.json
└── package.json
```

## 🎨 Design Features

- Modern, minimalistic UI
- Smooth hover animations
- Beautiful color scheme with primary blue
- Responsive card layouts
- Interactive progress tracking
- Success animations on purchase
- Clean typography and spacing

## 🔧 API Endpoints

### Courses
- `GET /api/courses` - Get all published courses
- `GET /api/courses/:id` - Get single course by ID

### Enrollments
- `POST /api/enrollments` - Create new enrollment
- `GET /api/enrollments/user/:userId` - Get user's enrollments
- `GET /api/enrollments/receipt/:receiptId` - Get enrollment by receipt ID
- `PATCH /api/enrollments/:enrollmentId/progress` - Update progress

## 📝 Notes

- For MVP, using a default user ID (`user-1`)
- All images are from Unsplash (placeholder URLs)
- Sample course data is seeded via `seed.js`
- No authentication implemented (MVP version)

## 🚧 Future Enhancements

- User authentication and authorization
- Payment integration (Stripe, PayPal)
- Course content (videos, lessons)
- Ratings and reviews
- Search and filtering
- Admin dashboard
- Email notifications

## 📄 License

MIT

---

Built with ❤️ for learning and education

