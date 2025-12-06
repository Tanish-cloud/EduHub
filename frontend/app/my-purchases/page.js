'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { FiCalendar, FiDollarSign, FiArrowRight, FiDownload } from 'react-icons/fi'
import axios from 'axios'
import { useAuth } from '@/context/AuthContext'
import ProtectedRoute from '@/components/ProtectedRoute'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

export default function MyPurchases() {
  const router = useRouter()
  const { user } = useAuth()
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchPurchases()
    }
  }, [user])

  const fetchPurchases = async () => {
    if (!user) return
    
    try {
      const response = await axios.get(`${API_URL}/enrollments/user/${user.id}`)
      setEnrollments(response.data)
    } catch (error) {
      console.error('Error fetching purchases:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading purchases...</p>
        </div>
      </div>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 py-12 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">My Purchases</h1>
        <p className="text-gray-600 dark:text-gray-400">View all your course purchases and receipts</p>
      </motion.div>

      {enrollments.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card p-12 text-center"
        >
          <FiDollarSign className="text-6xl text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            No purchases yet
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start learning by purchasing a course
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
        <div className="space-y-4">
          {enrollments.map((enrollment, index) => {
            const course = enrollment.courseId
            if (!course) return null

            return (
              <motion.div
                key={enrollment._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card p-6"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full md:w-48 h-32 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      {course.title}
                    </h3>
                    
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center">
                        <FiCalendar className="mr-2" />
                        Purchased: {formatDate(enrollment.purchaseDate)}
                      </div>
                      <div className="flex items-center">
                        <FiDollarSign className="mr-2" />
                        Price: ${enrollment.totalPrice}
                      </div>
                    </div>

                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                      Receipt ID: {enrollment.receiptId}
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => router.push(`/courses/${course._id}`)}
                        className="btn-primary flex items-center space-x-2"
                      >
                        <span>View Course</span>
                        <FiArrowRight />
                      </button>
                      <button
                        onClick={() => router.push(`/receipt/${enrollment.receiptId}`)}
                        className="btn-secondary flex items-center space-x-2"
                      >
                        <FiDownload />
                        <span>View Receipt</span>
                      </button>
                    </div>
                  </div>
                </div>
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

