'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { FiBook, FiUser } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import LogoutModal from './LogoutModal'

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, isAuthenticated, logout } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false)
  const menuRef = useRef(null)

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMenuOpen])

  const handleLogout = () => {
    logout()
  }

  const menuItems = [
    { label: 'Profile', href: '/profile' },
    { label: 'My Purchases', href: '/my-purchases' },
    { label: 'Settings', href: '/settings' },
    { label: 'Updates', href: '/updates' },
    { label: 'Accomplishments', href: '/accomplishments' },
    { label: 'Help Center', href: '/help' },
    { label: 'Log Out', href: '#', isDivider: true, isLogout: true },
  ]

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50 transition-colors duration-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
            <FiBook className="text-primary-600 dark:text-primary-400 text-2xl" />
            <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">EduHub</span>
          </Link>
          
          <div className="flex items-center space-x-6">
            <Link 
              href="/" 
              className={`text-lg font-medium transition-colors ${
                pathname === '/' ? 'text-primary-600 dark:text-primary-400' : 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400'
              }`}
            >
              Courses
            </Link>
            {isAuthenticated && (
              <Link 
                href="/my-courses" 
                className={`text-lg font-medium transition-colors ${
                  pathname === '/my-courses' ? 'text-primary-600 dark:text-primary-400' : 'text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400'
                }`}
              >
                My Courses
              </Link>
            )}
            {isAuthenticated ? (
              <div className="relative" ref={menuRef}>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 hover:bg-primary-100 text-gray-600 hover:text-primary-600 transition-colors"
                  aria-label="User menu"
                >
                  <FiUser className="text-xl" />
                </motion.button>

              <AnimatePresence>
                {isMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50 transition-colors duration-200"
                  >
                    <div className="py-1">
                      {menuItems.map((item, index) => {
                        const isLastWithDivider = item.isDivider
                        
                        return (
                          <div key={index}>
                            {isLastWithDivider && (
                              <div className="border-t border-gray-200 my-1"></div>
                            )}
                            {item.isLogout ? (
                              <button
                                onClick={() => {
                                  setIsMenuOpen(false)
                                  setIsLogoutModalOpen(true)
                                }}
                                    className="block w-full text-left px-6 py-2.5 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer text-sm"
                              >
                                {item.label}
                              </button>
                            ) : (
                              <Link
                                href={item.href}
                                onClick={() => setIsMenuOpen(false)}
                                    className="block px-6 py-2.5 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer text-sm"
                              >
                                {item.label}
                              </Link>
                            )}
                          </div>
                        )
                      })}
                    </div>
                    <div className="border-t border-gray-200"></div>
                  </motion.div>
                )}
              </AnimatePresence>
              </div>
            ) : (
              <Link 
                href="/login"
                className="btn-primary"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Logout Modal */}
      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={() => {
          setIsLogoutModalOpen(false)
          handleLogout()
        }}
      />
    </nav>
  )
}

