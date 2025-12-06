'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { FiCheckCircle, FiDownload, FiHome, FiBook } from 'react-icons/fi'
import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

export default function Receipt() {
  const params = useParams()
  const router = useRouter()
  const [enrollment, setEnrollment] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.receiptId) {
      fetchReceipt()
    }
  }, [params.receiptId])

  const fetchReceipt = async () => {
    try {
      const response = await axios.get(`${API_URL}/enrollments/receipt/${params.receiptId}`)
      setEnrollment(response.data)
    } catch (error) {
      console.error('Error fetching receipt:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading receipt...</p>
        </div>
      </div>
    )
  }

  if (!enrollment || !enrollment.courseId) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-gray-600 text-lg">Receipt not found.</p>
        <button
          onClick={() => router.push('/')}
          className="mt-4 btn-primary"
        >
          Go Home
        </button>
      </div>
    )
  }

  const course = enrollment.courseId

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="card p-8 text-center"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mb-6"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <FiCheckCircle className="text-green-500 text-5xl" />
            </div>
          </motion.div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Purchase Successful!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Thank you for your purchase. Your receipt has been generated.
          </p>

          {/* Receipt Details */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
            <h2 className="text-xl font-bold mb-6 text-center">Receipt</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-start pb-4 border-b">
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-gray-100 mb-1">{course.title}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Receipt ID: {enrollment.receiptId}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary-600">${enrollment.totalPrice}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Purchase Date</p>
                  <p className="font-semibold">{formatDate(enrollment.purchaseDate)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                  <p className="font-semibold text-green-600">Completed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/my-courses')}
              className="btn-primary flex items-center justify-center space-x-2"
            >
              <FiBook />
              <span>Go to My Courses</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/')}
              className="btn-secondary flex items-center justify-center space-x-2"
            >
              <FiHome />
              <span>Back to Home</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

