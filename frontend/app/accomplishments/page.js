'use client'

import { motion } from 'framer-motion'
import { FiAward, FiCheckCircle, FiTrendingUp, FiBook } from 'react-icons/fi'
import ProtectedRoute from '@/components/ProtectedRoute'

export default function Accomplishments() {
  const accomplishments = [
    {
      id: 1,
      type: 'certificate',
      title: 'Web Development Certificate',
      course: 'Complete Web Development Bootcamp',
      date: 'January 15, 2024',
      icon: FiAward,
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      id: 2,
      type: 'milestone',
      title: '5 Courses Completed',
      description: 'You\'ve successfully completed 5 courses!',
      date: 'December 20, 2023',
      icon: FiCheckCircle,
      color: 'bg-green-100 text-green-600'
    },
    {
      id: 3,
      type: 'streak',
      title: '30-Day Learning Streak',
      description: 'You\'ve been learning for 30 days straight!',
      date: 'December 10, 2023',
      icon: FiTrendingUp,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: 4,
      type: 'certificate',
      title: 'Machine Learning Certificate',
      course: 'Machine Learning Fundamentals',
      date: 'November 25, 2023',
      icon: FiAward,
      color: 'bg-purple-100 text-purple-600'
    }
  ]

  const stats = [
    { label: 'Courses Completed', value: '5', icon: FiBook },
    { label: 'Certificates Earned', value: '2', icon: FiAward },
    { label: 'Learning Streak', value: '30 days', icon: FiTrendingUp },
    { label: 'Total Hours', value: '120+', icon: FiCheckCircle }
  ]

  const downloadCertificate = (certificateId) => {
    alert(`Downloading certificate for ${certificateId}`)
    // In a real app, this would download the PDF certificate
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
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">Accomplishments</h1>
        <p className="text-gray-600 dark:text-gray-400">Celebrate your learning journey and achievements</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card p-6 text-center"
            >
              <Icon className="text-3xl text-primary-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
            </motion.div>
          )
        })}
      </div>

      {/* Accomplishments List */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Your Achievements</h2>
        
        {accomplishments.map((accomplishment, index) => {
          const Icon = accomplishment.icon
          return (
            <motion.div
              key={accomplishment.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card p-6"
            >
              <div className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-16 h-16 rounded-full ${accomplishment.color} flex items-center justify-center`}>
                  <Icon className="text-2xl" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
                    {accomplishment.title}
                  </h3>
                  {accomplishment.course && (
                    <p className="text-gray-600 dark:text-gray-400 mb-2">Course: {accomplishment.course}</p>
                  )}
                  {accomplishment.description && (
                    <p className="text-gray-600 dark:text-gray-400 mb-2">{accomplishment.description}</p>
                  )}
                  <p className="text-sm text-gray-500 dark:text-gray-400">Earned on {accomplishment.date}</p>
                </div>

                {accomplishment.type === 'certificate' && (
                  <button 
                    onClick={() => downloadCertificate(accomplishment.id)}
                    className="btn-secondary"
                  >
                    Download Certificate
                  </button>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      {accomplishments.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card p-12 text-center"
        >
          <FiAward className="text-6xl text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            No accomplishments yet
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Complete courses to earn certificates and achievements
          </p>
        </motion.div>
      )}
        </div>
      </div>
    </ProtectedRoute>
  )
}

