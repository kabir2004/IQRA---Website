"use client"

import React, { useState, useEffect } from "react"
import { X, Mail, User, Phone } from "lucide-react"

interface SignUpModalProps {
  isOpen: boolean
  onClose: () => void
  isDarkMode?: boolean
}

export default function SignUpModal({ isOpen, onClose, isDarkMode = false }: SignUpModalProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    role: "",
    interests: [] as string[]
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleInterestChange = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitted(true)
    setIsSubmitting(false)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        role: "",
        interests: []
      })
      onClose()
    }, 3000)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className={`relative w-full max-w-lg mx-4 rounded-3xl shadow-2xl transform transition-all duration-500 ease-out animate-in zoom-in-95 slide-in-from-bottom-4 ${
        isDarkMode 
          ? 'bg-gray-900 border border-gray-700' 
          : 'bg-white border border-gray-200'
      }`}>
        {/* Close button */}
        <button
          onClick={onClose}
          className={`absolute top-6 right-6 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 ${
            isDarkMode 
              ? 'bg-gray-800/90 hover:bg-gray-700 text-gray-300 hover:text-white' 
              : 'bg-white/90 hover:bg-white text-gray-500 hover:text-gray-700'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 lg:p-10">
          {!isSubmitted ? (
            <>
              {/* Header */}
              <div className="text-center mb-10">
                <div className={`text-3xl font-semibold font-serif mb-3 transition-colors duration-300 ${
                  isDarkMode ? 'text-white' : 'text-[#37322F]'
                }`}>
                  Join the Waitlist
                </div>
                <div className={`text-base transition-colors duration-300 ${
                  isDarkMode ? 'text-gray-400' : 'text-[#605A57]'
                }`}>
                  Be the first to know when IQRA launches
                </div>
                <div className="mt-4 w-12 h-1 mx-auto bg-gradient-to-r from-[#37322F] to-[#605A57] rounded-full"></div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-3 transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#37322F]'
                    }`}>
                      First Name
                    </label>
                    <div className="relative">
                      <User className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${
                        isDarkMode ? 'text-gray-500' : 'text-gray-400'
                      }`} />
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className={`w-full pl-11 pr-4 py-4 rounded-xl border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 hover:border-opacity-60 ${
                          isDarkMode
                            ? 'bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:ring-white focus:ring-offset-gray-900 hover:border-gray-600'
                            : 'bg-gray-50 border-gray-200 text-[#37322F] placeholder-gray-500 focus:ring-[#37322F] focus:ring-offset-white hover:border-gray-300'
                        }`}
                        placeholder="John"
                      />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-3 transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#37322F]'
                    }`}>
                      Last Name
                    </label>
                    <div className="relative">
                      <User className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${
                        isDarkMode ? 'text-gray-500' : 'text-gray-400'
                      }`} />
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className={`w-full pl-11 pr-4 py-4 rounded-xl border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 hover:border-opacity-60 ${
                          isDarkMode
                            ? 'bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:ring-white focus:ring-offset-gray-900 hover:border-gray-600'
                            : 'bg-gray-50 border-gray-200 text-[#37322F] placeholder-gray-500 focus:ring-[#37322F] focus:ring-offset-white hover:border-gray-300'
                        }`}
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className={`block text-sm font-medium mb-3 transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-300' : 'text-[#37322F]'
                  }`}>
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-500' : 'text-gray-400'
                    }`} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className={`w-full pl-11 pr-4 py-4 rounded-xl border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 hover:border-opacity-60 ${
                        isDarkMode
                          ? 'bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:ring-white focus:ring-offset-gray-900 hover:border-gray-600'
                          : 'bg-gray-50 border-gray-200 text-[#37322F] placeholder-gray-500 focus:ring-[#37322F] focus:ring-offset-white hover:border-gray-300'
                      }`}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className={`block text-sm font-medium mb-3 transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-300' : 'text-[#37322F]'
                  }`}>
                    Phone Number (Optional)
                  </label>
                  <div className="relative">
                    <Phone className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-500' : 'text-gray-400'
                    }`} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full pl-11 pr-4 py-4 rounded-xl border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 hover:border-opacity-60 ${
                        isDarkMode
                          ? 'bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:ring-white focus:ring-offset-gray-900 hover:border-gray-600'
                          : 'bg-gray-50 border-gray-200 text-[#37322F] placeholder-gray-500 focus:ring-[#37322F] focus:ring-offset-white hover:border-gray-300'
                      }`}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                {/* Role */}
                <div>
                  <label className={`block text-sm font-medium mb-3 transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-300' : 'text-[#37322F]'
                  }`}>
                    I am a...
                  </label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-4 rounded-xl border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 hover:border-opacity-60 ${
                      isDarkMode
                        ? 'bg-gray-800/50 border-gray-700 text-white focus:ring-white focus:ring-offset-gray-900 hover:border-gray-600'
                        : 'bg-gray-50 border-gray-200 text-[#37322F] focus:ring-[#37322F] focus:ring-offset-white hover:border-gray-300'
                    }`}
                  >
                    <option value="">Select your role</option>
                    <option value="parent">Parent</option>
                    <option value="student">Student</option>
                    <option value="teacher">Teacher/Tutor</option>
                    <option value="institution">Institution Admin</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Interests */}
                <div>
                  <label className={`block text-sm font-medium mb-4 transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-300' : 'text-[#37322F]'
                  }`}>
                    What interests you most? (Select all that apply)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      "Quran Memorization",
                      "Tajweed Learning", 
                      "Islamic Studies",
                      "Progress Tracking",
                      "Family Learning",
                      "Teacher Tools"
                    ].map((interest) => (
                      <label key={interest} className={`flex items-center space-x-3 cursor-pointer p-3 rounded-lg transition-all duration-200 hover:scale-[1.02] ${
                        isDarkMode 
                          ? 'hover:bg-gray-800/50' 
                          : 'hover:bg-gray-100'
                      }`}>
                        <input
                          type="checkbox"
                          checked={formData.interests.includes(interest)}
                          onChange={() => handleInterestChange(interest)}
                          className={`w-4 h-4 rounded transition-colors duration-300 ${
                            isDarkMode
                              ? 'text-white bg-gray-800 border-gray-700 focus:ring-white'
                              : 'text-[#37322F] bg-white border-gray-300 focus:ring-[#37322F]'
                          }`}
                        />
                        <span className={`text-sm transition-colors duration-300 ${
                          isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                        }`}>
                          {interest}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 ${
                    isSubmitting
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:scale-105 hover:shadow-lg'
                  } ${
                    isDarkMode
                      ? 'bg-white text-black hover:bg-gray-200 shadow-[0px_8px_32px_rgba(255,255,255,0.1)]'
                      : 'bg-[#37322F] text-white hover:bg-[#2A2520] shadow-[0px_8px_32px_rgba(55,50,47,0.2)]'
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                      <span>Joining...</span>
                    </div>
                  ) : (
                    'Join Waitlist'
                  )}
                </button>
              </form>
            </>
          ) : (
            /* Success State */
            <div className="text-center py-12">
              <div className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center ${
                isDarkMode ? 'bg-green-900/20' : 'bg-green-100'
              } animate-pulse`}>
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className={`text-2xl font-semibold font-serif mb-4 transition-colors duration-300 ${
                isDarkMode ? 'text-white' : 'text-[#37322F]'
              }`}>
                Welcome to the Waitlist!
              </div>
              <div className={`text-base transition-colors duration-300 ${
                isDarkMode ? 'text-gray-400' : 'text-[#605A57]'
              }`}>
                We'll notify you as soon as IQRA is ready. Thank you for your interest!
              </div>
              <div className="mt-6 w-16 h-1 mx-auto bg-gradient-to-r from-green-500 to-green-600 rounded-full animate-pulse"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
