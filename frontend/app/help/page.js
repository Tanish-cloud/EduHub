'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiHelpCircle, FiSearch, FiMail, FiMessageCircle, FiChevronDown } from 'react-icons/fi'

export default function HelpCenter() {
  const [openFaq, setOpenFaq] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const faqs = [
    {
      id: 1,
      question: 'How do I enroll in a course?',
      answer: 'To enroll in a course, simply browse our course catalog, click on a course you\'re interested in, and click the "Buy Now" button. Complete the checkout process and you\'ll have immediate access to the course content.'
    },
    {
      id: 2,
      question: 'Can I get a refund?',
      answer: 'Yes! We offer a 30-day money-back guarantee. If you\'re not satisfied with your course purchase, you can request a refund within 30 days of purchase.'
    },
    {
      id: 3,
      question: 'How do I track my progress?',
      answer: 'You can track your progress in the "My Courses" section. Each enrolled course shows your current progress percentage, and you can update it as you complete lessons.'
    },
    {
      id: 4,
      question: 'Are certificates provided?',
      answer: 'Yes! Upon completion of a course, you\'ll receive a certificate of completion that you can download and share on your professional profiles.'
    },
    {
      id: 5,
      question: 'How long do I have access to a course?',
      answer: 'Once you purchase a course, you have lifetime access to all course materials, including any future updates.'
    }
  ]

  const helpCategories = [
    {
      title: 'Getting Started',
      icon: FiHelpCircle,
      topics: ['Account Setup', 'Course Enrollment', 'Navigation Guide']
    },
    {
      title: 'Billing & Payments',
      icon: FiMessageCircle,
      topics: ['Payment Methods', 'Refunds', 'Billing Questions']
    },
    {
      title: 'Technical Support',
      icon: FiSearch,
      topics: ['Video Playback', 'Download Issues', 'Browser Compatibility']
    }
  ]

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleContactSupport = () => {
    alert('Support email: support@eduhub.com\nWe typically respond within 24 hours.')
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <FiHelpCircle className="text-6xl text-primary-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">Help Center</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Find answers to common questions or contact our support team
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-12"
      >
        <div className="relative max-w-2xl mx-auto">
          <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
          <input
            type="text"
            placeholder="Search for help..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-12 pr-4 py-4 text-lg"
          />
        </div>
      </motion.div>

      {/* Help Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {helpCategories.map((category, index) => {
          const Icon = category.icon
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="card p-6"
            >
              <Icon className="text-3xl text-primary-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">{category.title}</h3>
              <ul className="space-y-2">
                {category.topics.map((topic) => (
                  <li key={topic} className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 cursor-pointer">
                    {topic}
                  </li>
                ))}
              </ul>
            </motion.div>
          )
        })}
      </div>

      {/* FAQ Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {filteredFaqs.length === 0 && searchQuery && (
            <div className="card p-8 text-center">
              <p className="text-gray-600 dark:text-gray-400">No results found for "{searchQuery}"</p>
            </div>
          )}
          {filteredFaqs.map((faq) => (
            <motion.div
              key={faq.id}
              className="card p-6"
            >
              <button
                onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between text-left"
              >
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 pr-4">{faq.question}</h3>
                <FiChevronDown
                  className={`text-xl text-gray-600 transform transition-transform ${
                    openFaq === faq.id ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === faq.id && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 text-gray-600 dark:text-gray-400"
                >
                  {faq.answer}
                </motion.p>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Contact Support */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card p-8 text-center bg-primary-50"
      >
        <FiMail className="text-4xl text-primary-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Still Need Help?</h3>
        <p className="text-gray-600 mb-6">
          Can't find what you're looking for? Contact our support team
        </p>
        <button 
          onClick={handleContactSupport}
          className="btn-primary"
        >
          Contact Support
        </button>
      </motion.div>
      </div>
    </div>
  )
}

