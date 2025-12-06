'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { FiClock, FiStar, FiUsers, FiCheck, FiArrowLeft } from 'react-icons/fi'
import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

export default function CourseDetails() {
  const params = useParams()
  const router = useRouter()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.id) {
      fetchCourse()
    }
  }, [params.id])

  const fetchCourse = async () => {
    try {
      const response = await axios.get(`${API_URL}/courses/${params.id}`)
      setCourse(response.data)
    } catch (error) {
      console.error('Error fetching course:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading course...</p>
        </div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-gray-600 text-lg">Course not found.</p>
        <button
          onClick={() => router.push('/')}
          className="mt-4 btn-primary"
        >
          Go Back
        </button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => router.back()}
        className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-8 transition-colors"
      >
        <FiArrowLeft />
        <span>Back to Courses</span>
      </motion.button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-8"
          >
            <div className="relative h-96 mb-6 rounded-lg overflow-hidden">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover"
              />
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              {course.title}
            </h1>
            
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-6 leading-relaxed">
              {course.description}
            </p>

            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
                <FiStar className="text-yellow-400 fill-current" />
                <span className="font-semibold">{course.rating}</span>
                <span className="text-gray-600 dark:text-gray-400">({course.students} students)</span>
              </div>
              <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
                <FiClock />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg">
                <span className="font-semibold text-gray-700">{course.category}</span>
              </div>
            </div>

            <div className="border-t pt-6">
              <h2 className="text-2xl font-bold mb-4">What You'll Learn</h2>
              <ul className="space-y-3">
                {[
                  'Master fundamental concepts',
                  'Build real-world projects',
                  'Get lifetime access to course materials',
                  'Learn from industry experts',
                  'Get certificate upon completion'
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <FiCheck className="text-primary-600 text-xl mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Sidebar - Purchase Card */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card p-6 sticky top-24"
          >
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-primary-600 mb-2">
                ${course.price}
              </div>
              <p className="text-gray-600 dark:text-gray-400">One-time payment</p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push(`/checkout/${course._id}`)}
              className="w-full btn-primary mb-4"
            >
              Buy Now
            </motion.button>

            <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <FiCheck className="text-green-500" />
                <span>Lifetime access</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiCheck className="text-green-500" />
                <span>Certificate of completion</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiCheck className="text-green-500" />
                <span>30-day money-back guarantee</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <FiUsers className="text-primary-600 text-xl" />
                </div>
                <div>
                  <p className="font-semibold">{course.instructor}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Instructor</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

