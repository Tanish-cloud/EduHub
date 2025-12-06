'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiBell, FiShield, FiGlobe, FiMoon, FiCheck, FiLock } from 'react-icons/fi'
import { useAuth } from '@/context/AuthContext'
import { useTheme } from '@/context/ThemeContext'
import ProtectedRoute from '@/components/ProtectedRoute'

export default function Settings() {
  const { user } = useAuth()
  const { theme, changeTheme } = useTheme()
  const [isSaving, setIsSaving] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    courseUpdates: true,
    marketing: false
  })
  const [privacy, setPrivacy] = useState({
    publicProfile: true
  })
  const [preferences, setPreferences] = useState({
    language: 'English',
    timeZone: 'UTC-5 (Eastern Time)',
    theme: 'Light'
  })

  useEffect(() => {
    // Load settings from localStorage for current user
    if (user) {
      const savedSettings = localStorage.getItem(`userSettings-${user.id}`)
      if (savedSettings) {
        const settings = JSON.parse(savedSettings)
        setNotifications(settings.notifications || notifications)
        setPrivacy(settings.privacy || privacy)
        const savedPrefs = settings.preferences || preferences
        setPreferences(savedPrefs)
        // Apply theme if saved
        if (savedPrefs.theme) {
          const themeMap = { 'Light': 'light', 'Dark': 'dark', 'System Default': 'light' }
          changeTheme(themeMap[savedPrefs.theme] || 'light')
        }
      }
    }
  }, [user])

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    if (user) {
      localStorage.setItem(`userSettings-${user.id}`, JSON.stringify({
        notifications,
        privacy,
        preferences
      }))
      // Also save theme globally
      const themeMap = { 'Light': 'light', 'Dark': 'dark', 'System Default': 'light' }
      const themeValue = themeMap[preferences.theme] || 'light'
      localStorage.setItem('theme', themeValue)
      changeTheme(themeValue)
    }
    
    setIsSaving(false)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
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
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage your account settings and preferences</p>
          </motion.div>

          <div className="space-y-6">
            {/* Notification Settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6"
            >
          <div className="flex items-center mb-6">
            <FiBell className="text-2xl text-primary-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Notifications</h2>
          </div>
          
          <div className="space-y-4">
            {[
              { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
              { key: 'push', label: 'Push Notifications', desc: 'Receive push notifications' },
              { key: 'courseUpdates', label: 'Course Updates', desc: 'Get notified about new course content' },
              { key: 'marketing', label: 'Marketing Emails', desc: 'Receive promotional emails' }
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
                <div>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">{item.label}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications[item.key]}
                    onChange={(e) => setNotifications({ ...notifications, [item.key]: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                </label>
              </div>
            ))}
          </div>
        </motion.div>

          {/* Privacy Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card p-6"
          >
          <div className="flex items-center mb-6">
            <FiShield className="text-2xl text-primary-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Privacy & Security</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-semibold text-gray-900 dark:text-gray-100">Public Profile</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Allow others to view your profile</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={privacy.publicProfile}
                  onChange={(e) => setPrivacy({ ...privacy, publicProfile: e.target.checked })}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>

            <div className="pt-4">
              <button 
                onClick={() => alert('Password change feature coming soon!')}
                className="btn-secondary flex items-center gap-2"
              >
                <FiLock />
                Change Password
              </button>
            </div>
          </div>
          </motion.div>

          {/* Language & Region */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card p-6"
          >
          <div className="flex items-center mb-6">
            <FiGlobe className="text-2xl text-primary-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Language & Region</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Language
              </label>
              <select 
                className="input-field"
                value={preferences.language}
                onChange={(e) => setPreferences({ ...preferences, language: e.target.value })}
              >
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Time Zone
              </label>
              <select 
                className="input-field"
                value={preferences.timeZone}
                onChange={(e) => setPreferences({ ...preferences, timeZone: e.target.value })}
              >
                <option>UTC-5 (Eastern Time)</option>
                <option>UTC-8 (Pacific Time)</option>
                <option>UTC+0 (GMT)</option>
                <option>UTC+5:30 (IST)</option>
              </select>
            </div>
          </div>
          </motion.div>

          {/* Appearance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card p-6"
          >
          <div className="flex items-center mb-6">
            <FiMoon className="text-2xl text-primary-600 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Appearance</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Theme
              </label>
              <select 
                className="input-field"
                value={preferences.theme}
                onChange={(e) => {
                  const newTheme = e.target.value
                  setPreferences({ ...preferences, theme: newTheme })
                  // Apply theme immediately
                  const themeMap = { 'Light': 'light', 'Dark': 'dark', 'System Default': 'light' }
                  changeTheme(themeMap[newTheme] || 'light')
                }}
              >
                <option>Light</option>
                <option>Dark</option>
                <option>System Default</option>
              </select>
            </div>
          </div>
          </motion.div>

          <div className="pt-4 flex items-center gap-3">
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="btn-primary flex items-center gap-2"
          >
            {isSaving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Saving...
              </>
            ) : (
              <>
                <FiCheck />
                Save All Changes
              </>
            )}
          </button>
          {showSuccess && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-green-600 font-semibold flex items-center gap-2"
            >
              <FiCheck className="text-xl" />
              Settings saved!
            </motion.span>
          )}
          </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}

