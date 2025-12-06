'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { FiBook, FiArrowRight, FiPlus } from 'react-icons/fi'
import axios from 'axios'
import { useAuth } from '@/context/AuthContext'
import ProtectedRoute from '@/components/ProtectedRoute'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

export default function MyCourses() {
  const router = useRouter()
  const { user } = useAuth()
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchEnrollments()
    }
  }, [user])

  const fetchEnrollments = async () => {
    if (!user) return
    
    try {
      const response = await axios.get(`${API_URL}/enrollments/user/${user.id}`)
      setEnrollments(response.data)
    } catch (error) {
      console.error('Error fetching enrollments:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateProgress = async (enrollmentId, newProgress) => {
    try {
      const response = await axios.patch(
        `${API_URL}/enrollments/${enrollmentId}/progress`,
        { progress: newProgress }
      )
      
      // Update local state
      setEnrollments(enrollments.map(enrollment => 
        enrollment._id === enrollmentId 
          ? { ...enrollment, progress: newProgress }
          : enrollment
      ))
    } catch (error) {
      console.error('Error updating progress:', error)
    }
  }

  const incrementProgress = (enrollmentId, currentProgress) => {
    const newProgress = Math.min(100, currentProgress + 10)
    updateProgress(enrollmentId, newProgress)
  }

  const handleSliderChange = (enrollmentId, value) => {
    updateProgress(enrollmentId, parseInt(value))
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your courses...</p>
        </div>
      </div>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          My Courses
        </h1>
        <p className="text-gray-600 text-lg">
          Continue learning and track your progress
        </p>
      </motion.div>

      {enrollments.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card p-12 text-center"
        >
          <FiBook className="text-6xl text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            No courses yet
          </h2>
          <p className="text-gray-600 mb-6">
            Start learning by enrolling in a course
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/')}
            className="btn-primary"
          >
            Browse Courses
          </motion.button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {enrollments.map((enrollment, index) => {
            const course = enrollment.courseId
            if (!course) return null

            return (
              <motion.div
                key={enrollment._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="card p-6"
              >
                <div className="flex space-x-4 mb-4">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-32 h-24 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-gray-900 mb-1 line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Enrolled {new Date(enrollment.purchaseDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Progress Section */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Progress
                    </span>
                    <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
                      {enrollment.progress}%
                    </span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${enrollment.progress}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-primary-500 to-primary-600 dark:from-primary-500 dark:to-primary-600 rounded-full"
                    />
                  </div>

                  {/* Progress Controls */}
                  <div className="flex items-center space-x-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={enrollment.progress}
                      onChange={(e) => handleSliderChange(enrollment._id, e.target.value)}
                      className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary-600 dark:accent-primary-500"
                    />
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => incrementProgress(enrollment._id, enrollment.progress)}
                      disabled={enrollment.progress >= 100}
                      className="flex items-center space-x-1 px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-lg hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <FiPlus />
                      <span className="text-sm font-semibold">+10%</span>
                    </motion.button>
                  </div>
                </div>

                {/* Continue Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => router.push(`/courses/${course._id}`)}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <span>Continue Course</span>
                  <FiArrowRight />
                </motion.button>
              </motion.div>
            )
          })}
        </div>
      )}
        </div>
      </div>
    </ProtectedRoute>
  )
}

