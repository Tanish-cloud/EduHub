# 🔐 Authentication System

EduHub now includes a complete authentication system that allows users to login, signup, and access their personal accounts.

## Features

- ✅ **Login Page** - Beautiful login interface with email/password
- ✅ **Signup Page** - User registration with validation
- ✅ **Authentication Context** - Global auth state management
- ✅ **Protected Routes** - Pages that require login
- ✅ **User Session** - Persistent login using localStorage
- ✅ **Logout Functionality** - Secure logout with confirmation modal
- ✅ **Demo Account** - Pre-configured demo user for testing

## Demo Account

For quick testing, a demo account is automatically created:

- **Email**: `demo@eduhub.com`
- **Password**: `demo123`

You can use this account immediately or create your own.

## Authentication Flow

1. **User visits site** → Can browse courses (public)
2. **User clicks "Login"** → Redirected to login page
3. **User logs in** → Redirected to homepage, authenticated
4. **User can now**:
   - Access "My Courses"
   - View Profile, Settings, etc.
   - Purchase courses
   - Track progress

5. **User clicks "Log Out"** → Confirmation modal appears
6. **User confirms** → Logged out, redirected to login

## Protected Pages

These pages require authentication (will redirect to login if not logged in):

- `/profile` - User profile
- `/my-courses` - Enrolled courses
- `/my-purchases` - Purchase history
- `/settings` - Account settings
- `/updates` - User updates
- `/accomplishments` - User achievements
- `/checkout/[id]` - Course checkout

## Public Pages

These pages don't require authentication:

- `/` - Course listing (homepage)
- `/courses/[id]` - Course details
- `/login` - Login page
- `/signup` - Signup page
- `/help` - Help center

## User Data

- User data is stored in localStorage (MVP)
- Each user has their own:
  - Profile settings
  - Course enrollments
  - Purchase history
  - Progress tracking
  - Settings preferences

## How It Works

### Login Process

1. User enters email and password
2. System checks against stored users
3. If valid, creates session token
4. Stores user data in localStorage
5. Redirects to homepage

### Signup Process

1. User fills registration form
2. System validates all fields
3. Checks if email already exists
4. Creates new user account
5. Auto-login after signup
6. Redirects to homepage

### Logout Process

1. User clicks "Log Out" in dropdown
2. Confirmation modal appears
3. User confirms
4. Session cleared from localStorage
5. Redirected to login page

## Testing Authentication

1. **Visit**: http://localhost:3000
2. **Click**: "Login" button (top right)
3. **Use demo account** or create new one
4. **Browse** protected pages
5. **Test logout** from user menu

## Technical Details

- **Auth Context**: `frontend/context/AuthContext.js`
- **Protected Route**: `frontend/components/ProtectedRoute.js`
- **Login Page**: `frontend/app/login/page.js`
- **Signup Page**: `frontend/app/signup/page.js`

## Future Enhancements

- Real JWT tokens
- Password hashing (bcrypt)
- Email verification
- Password reset
- Social login (Google, Facebook)
- Backend authentication API

---

**Note**: For MVP, authentication uses localStorage. In production, implement proper backend authentication with secure tokens.

