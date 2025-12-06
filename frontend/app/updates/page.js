'use client'

import { motion } from 'framer-motion'
import { FiBell, FiBook, FiAward, FiTrendingUp } from 'react-icons/fi'
import ProtectedRoute from '@/components/ProtectedRoute'

export default function Updates() {
  const updates = [
    {
      id: 1,
      type: 'course',
      icon: FiBook,
      title: 'New Content Added',
      message: 'New lessons added to "Data Structures and Algorithms (DSA)" course',
      time: '2 hours ago',
      unread: true
    },
    {
      id: 2,
      type: 'achievement',
      icon: FiAward,
      title: 'Achievement Unlocked',
      message: 'Congratulations! You completed 5 courses',
      time: '1 day ago',
      unread: true
    },
    {
      id: 3,
      type: 'progress',
      icon: FiTrendingUp,
      title: 'Great Progress!',
      message: 'You\'re 75% through "Machine Learning Fundamentals"',
      time: '2 days ago',
      unread: false
    },
    {
      id: 4,
      type: 'course',
      icon: FiBook,
      title: 'Course Recommendation',
      message: 'Based on your interests, check out "Discrete Mathematics"',
      time: '3 days ago',
      unread: false
    },
    {
      id: 5,
      type: 'achievement',
      icon: FiAward,
      title: 'Streak Milestone',
      message: 'You\'ve been learning for 10 days in a row! Keep it up!',
      time: '5 days ago',
      unread: false
    }
  ]

  const markAsRead = (updateId) => {
    // In a real app, this would update the database
    console.log('Marked as read:', updateId)
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">Updates</h1>
            <p className="text-gray-600 dark:text-gray-400">Stay informed about your learning progress and new content</p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <FiBell className="text-xl" />
            <span>{updates.filter(u => u.unread).length} new</span>
          </div>
        </div>
      </motion.div>

      <div className="space-y-4">
        {updates.map((update, index) => {
          const Icon = update.icon
          return (
            <motion.div
              key={update.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`card p-6 ${update.unread ? 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-700' : ''}`}
            >
              <div className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                  update.unread ? 'bg-primary-100' : 'bg-gray-100'
                }`}>
                  <Icon className={`text-xl ${update.unread ? 'text-primary-600' : 'text-gray-600'}`} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-gray-900 dark:text-gray-100">{update.title}</h3>
                    {update.unread && (
                      <span className="px-2 py-1 bg-primary-600 text-white text-xs rounded-full">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">{update.message}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500 dark:text-gray-400">{update.time}</p>
                    {update.unread && (
                      <button
                        onClick={() => markAsRead(update.id)}
                        className="text-xs text-primary-600 hover:text-primary-700 font-semibold"
                      >
                        Mark as read
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {updates.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card p-12 text-center"
        >
          <FiBell className="text-6xl text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            No updates yet
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Your updates and notifications will appear here
          </p>
        </motion.div>
      )}
      </div>
      </div>
    </ProtectedRoute>
  )
}

