'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiUser, FiMail, FiCalendar, FiMapPin, FiCheck } from 'react-icons/fi'
import { useAuth } from '@/context/AuthContext'
import ProtectedRoute from '@/components/ProtectedRoute'

export default function Profile() {
  const { user: authUser } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [profile, setProfile] = useState({
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    dateOfBirth: '1990-01-01',
    location: 'New York, USA',
    bio: 'I\'m a passionate learner always looking to expand my knowledge and skills.',
    role: 'Student'
  })

  useEffect(() => {
    // Load profile from localStorage for current user
    if (!authUser) return

    const savedProfile = localStorage.getItem(`userProfile-${authUser.id}`)
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile))
    } else {
      // Initialize with auth user data
      setProfile({
        fullName: authUser.fullName || 'John Doe',
        email: authUser.email || 'user@example.com',
        dateOfBirth: '1990-01-01',
        location: 'New York, USA',
        bio: 'I\'m a passionate learner always looking to expand my knowledge and skills.',
        role: authUser.role || 'Student'
      })
    }
  }, [authUser])

  const handleChange = (field, value) => {
    setProfile({ ...profile, [field]: value })
  }

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Save to localStorage for current user
    if (authUser) {
      localStorage.setItem(`userProfile-${authUser.id}`, JSON.stringify(profile))
    }
    
    setIsSaving(false)
    setIsEditing(false)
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Profile</h1>
          <p className="text-gray-600">Manage your profile information and preferences</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card p-6 text-center"
            >
              <div className="w-32 h-32 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUser className="text-6xl text-primary-600" />
              </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-1">{profile.fullName}</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{profile.role}</p>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="btn-secondary w-full"
              >
                {isEditing ? 'Cancel Editing' : 'Edit Profile'}
              </button>
            </motion.div>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-8"
            >
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Personal Information</h2>
              
              <div className="space-y-6">
                <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profile.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    disabled={!isEditing}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                    <FiMail className="mr-2" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    disabled={!isEditing}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                    <FiCalendar className="mr-2" />
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={profile.dateOfBirth}
                    onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                    disabled={!isEditing}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                    <FiMapPin className="mr-2" />
                    Location
                  </label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    disabled={!isEditing}
                    className="input-field"
                  />
                </div>

                <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Bio
                  </label>
                  <textarea
                    rows="4"
                    value={profile.bio}
                    onChange={(e) => handleChange('bio', e.target.value)}
                    disabled={!isEditing}
                    className="input-field"
                  />
                </div>

                {isEditing && (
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
                          Save Changes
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
                        Saved successfully!
                      </motion.span>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      </div>
    </ProtectedRoute>
  )
}
