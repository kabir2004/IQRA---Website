"use client"

import React, { useState, useEffect } from "react"
import Head from "next/head"
import { CheckCircle, ArrowRight } from "lucide-react"
import PricingSection from "../../components/pricing-section"
import SignUpModal from "../../components/signup-modal"
import FooterSection from "../../components/footer-section"

export default function PricingPage() {
  const [isDarkMode, setIsDarkMode] = useState(false) // Default to light mode to match main page
  const [openIndex, setOpenIndex] = useState<number | null>(null) // For FAQ dropdowns
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false)

  const toggleDarkMode = () => {
    // Dark mode functionality removed
  }

  const faqs = [
    {
      question: "What is IQRA and who is it for?",
      answer: "IQRA is an intelligent sacred learning platform designed for families, tutors, and institutions. It combines AI-powered guidance with traditional Islamic education methods to create personalized learning experiences for students of all ages."
    },
    {
      question: "How does the AI-based learning system work?",
      answer: "Our AI system analyzes each student's progress, learning patterns, and performance to provide personalized recommendations, adaptive difficulty levels, and real-time feedback. It helps optimize the learning journey while maintaining the sacred nature of Islamic education."
    },
    {
      question: "Can I integrate IQRA with existing tutoring or institutional tools?",
      answer: "Yes, IQRA offers comprehensive integration capabilities including SSO authentication, API access, and white-label options. Our Professional and Institutional plans include dedicated support for seamless integration with your existing systems."
    },
    {
      question: "What kind of support do you provide?",
      answer: "We provide tiered support based on your plan. Starter users get community support, Professional users receive priority support, and Institutional customers get dedicated account management with onboarding assistance and custom integration help."
    },
    {
      question: "Is my data secure with IQRA?",
      answer: "Absolutely. We use enterprise-grade security measures including end-to-end encryption, secure data centers, and compliance with international data protection standards. Your students' data and learning progress are protected with the highest security standards."
    }
  ]

  return (
    <>
      <Head>
        <title>Pricing | IQRA - Flexible Plans for Sacred Learning</title>
        <meta name="description" content="Choose the right plan for your learning journey. Flexible options for families, tutors, and institutions. Start free and upgrade as you grow." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-white">
        <div className="w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] lg:w-[1060px] relative flex flex-col justify-start items-start min-h-screen mx-auto">

          <div className="self-stretch pt-[9px] overflow-hidden flex flex-col justify-center items-center gap-4 sm:gap-6 md:gap-8 lg:gap-[66px] relative z-10">
            {/* Navigation */}
            <div className="w-full h-12 sm:h-14 md:h-16 lg:h-[84px] absolute left-0 top-0 flex justify-center items-center z-20 px-6 sm:px-8 md:px-12 lg:px-0">

              <div className="w-full max-w-[calc(100%-32px)] sm:max-w-[calc(100%-48px)] md:max-w-[calc(100%-64px)] lg:max-w-[700px] lg:w-[700px] h-10 sm:h-11 md:h-12 py-1.5 sm:py-2 px-3 sm:px-4 md:px-4 pr-2 sm:pr-3 backdrop-blur-sm overflow-hidden rounded-[50px] flex justify-between items-center relative z-30 bg-[#F7F5F3] shadow-[0px_0px_0px_2px_white]">
                {/* Logo on the left */}
                <div className="flex justify-center items-center">
                  <div className="flex justify-start items-center">
                    {/* IQRA Logo */}
                    <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mr-2 sm:mr-3 flex items-center justify-center">
                      <img 
                        src="/IQRAlogo.png" 
                        alt="IQRA Logo" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <a href="/" className="flex flex-col justify-center text-sm sm:text-base md:text-lg lg:text-xl font-semibold leading-5 font-serif transition-colors duration-300 hover:opacity-80">
                      <div className="text-[#2F3037]">
                        IQRA
                      </div>
                    </a>
                  </div>
                </div>

                {/* Navigation items in the center */}
                <div className="hidden sm:flex justify-center items-center flex-row gap-2 sm:gap-3 md:gap-4 lg:gap-6">
                  <a href="/features" className="flex justify-start items-center hover:underline transition-all duration-300">
                    <div className="flex flex-col justify-center text-xs md:text-[13px] font-medium leading-[14px] font-sans text-[rgba(49,45,43,0.80)] hover:text-[#37322F]">
                      Features
                    </div>
                  </a>
                  <a href="/pricing" className="flex justify-start items-center hover:underline transition-all duration-300">
                    <div className="flex flex-col justify-center text-xs md:text-[13px] font-medium leading-[14px] font-sans text-[#37322F]">
                      Pricing
                    </div>
                  </a>
                  <a href="/about" className="flex justify-start items-center hover:underline transition-all duration-300">
                    <div className="flex flex-col justify-center text-xs md:text-[13px] font-medium leading-[14px] font-sans text-[rgba(49,45,43,0.80)] hover:text-[#37322F]">
                      About
                    </div>
                  </a>
                </div>

                {/* Sign Up button on the right */}
                <div className="h-6 sm:h-7 md:h-8 flex justify-start items-start gap-2 sm:gap-3">
                  <button 
                    onClick={() => setIsSignUpModalOpen(true)}
                    className="px-2 sm:px-3 md:px-[14px] py-1 sm:py-[6px] overflow-hidden rounded-full flex justify-center items-center bg-white shadow-[0px_1px_2px_rgba(55,50,47,0.12)] hover:shadow-[0px_2px_4px_rgba(55,50,47,0.16)] transition-all duration-200 hover:scale-105"
                  >
                    <div className="flex flex-col justify-center text-xs md:text-[13px] font-medium leading-5 font-sans text-[#37322F]">
                      Sign Up
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Pricing Section - Exact same as main page */}
            <div className="pt-2 sm:pt-4 md:pt-6 flex flex-col justify-start items-center w-full">
              <PricingSection isDarkMode={isDarkMode} />
            </div>

            {/* Use Cases Section */}
            <div className="w-full flex flex-col justify-center items-center gap-2">
              <div className={`self-stretch px-6 md:px-24 py-8 md:py-12  flex justify-center items-center gap-6`}>
                <div className="w-full max-w-[586px] px-6 py-5 flex flex-col justify-start items-center gap-4">
                  <div className={`self-stretch text-center flex justify-center flex-col text-3xl md:text-5xl font-normal leading-tight md:leading-[60px] font-serif tracking-tight transition-colors duration-300 ${
                    isDarkMode ? 'text-white' : 'text-[#49423D]'
                  }`}>
                    See IQRA in Action
                  </div>
                  <div className={`self-stretch text-center text-base font-normal leading-7 font-sans transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                  }`}>
                    Real scenarios where families, tutors, and institutions are transforming sacred learning.
                  </div>
                </div>
              </div>

              <div className="self-stretch px-6 md:px-16 py-6 flex justify-center items-center">
                <div className="w-full max-w-[1060px] flex flex-col justify-start items-start gap-8">
                  {/* Starter Use Case */}
                  <div className={`w-full p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-start items-start gap-6 border transition-colors duration-300 ${
                    isDarkMode ? 'border-transparent bg-gray-800/30' : 'border-[#E0DEDB] bg-white'
                  }`}>
                    <div className="flex flex-col gap-3">
                      <div className={`text-lg font-semibold leading-tight font-serif transition-colors duration-300 ${
                        isDarkMode ? 'text-white' : 'text-[#37322F]'
                      }`}>
                        Starter Plan: The Ahmed Family
                      </div>
                      <div className={`text-sm font-normal leading-relaxed font-sans transition-colors duration-300 ${
                        isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                      }`}>
                        "We started with IQRA when our 8-year-old daughter wanted to learn Quran recitation. Within 3 months, she's memorized 5 surahs and her tajweed has improved dramatically. The AI tutor gives her personalized feedback, and we can track her progress daily. It's like having a patient, knowledgeable teacher available 24/7."
                      </div>
                      <div className={`text-xs font-medium font-sans transition-colors duration-300 ${
                        isDarkMode ? 'text-gray-400' : 'text-[#828387]'
                      }`}>
                        — Fatima Ahmed, Mother of 3 children
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["3 learning paths", "Basic analytics", "Progress tracking", "Community support"].map((feature, index) => (
                        <div key={index} className={`px-3 py-1 rounded-full text-xs font-medium font-sans transition-colors duration-300 ${
                          isDarkMode ? 'bg-white/10 text-gray-300' : 'bg-gray-100 text-[#605A57]'
                        }`}>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Professional Use Case */}
                  <div className={`w-full p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-start items-start gap-6 border transition-colors duration-300 ${
                    isDarkMode ? 'bg-gray-700 border-transparent' : 'bg-[#37322F] border-[rgba(55,50,47,0.12)]'
                  }`}>
                    <div className="flex flex-col gap-3">
                      <div className={`text-lg font-semibold leading-tight font-serif transition-colors duration-300 ${
                        isDarkMode ? 'text-white' : 'text-[#FBFAF9]'
                      }`}>
                        Professional Plan: Sheikh Hassan's Online Academy
                      </div>
                      <div className={`text-sm font-normal leading-relaxed font-sans transition-colors duration-300 ${
                        isDarkMode ? 'text-gray-300' : 'text-[#B2AEA9]'
                      }`}>
                        "I teach 50+ students online across different time zones. IQRA's advanced analytics help me identify students who need extra attention, and the real-time collaboration features let me provide instant feedback during live sessions. My students' retention rate increased by 40% since using IQRA. The custom templates save me hours of preparation time."
                      </div>
                      <div className={`text-xs font-medium font-sans transition-colors duration-300 ${
                        isDarkMode ? 'text-gray-400' : 'text-[#D2C6BF]'
                      }`}>
                        — Sheikh Hassan Al-Rashid, Online Quran Academy
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["Unlimited paths", "Advanced analytics", "Real-time collaboration", "Custom templates", "Priority support"].map((feature, index) => (
                        <div key={index} className={`px-3 py-1 rounded-full text-xs font-medium font-sans transition-colors duration-300 ${
                          isDarkMode ? 'bg-white/20 text-gray-200' : 'bg-[#F0EFEE] text-[#37322F]'
                        }`}>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Institutional Use Case */}
                  <div className={`w-full p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-start items-start gap-6 border transition-colors duration-300 ${
                    isDarkMode ? 'border-transparent bg-gray-800/30' : 'border-[#E0DEDB] bg-white'
                  }`}>
                    <div className="flex flex-col gap-3">
                      <div className={`text-lg font-semibold leading-tight font-serif transition-colors duration-300 ${
                        isDarkMode ? 'text-white' : 'text-[#37322F]'
                      }`}>
                        Institutional Plan: Al-Noor Islamic School
                      </div>
                      <div className={`text-sm font-normal leading-relaxed font-sans transition-colors duration-300 ${
                        isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                      }`}>
                        "With 300+ students across 12 grades, IQRA's institutional features are game-changing. The SSO integration means students access everything seamlessly, and our teachers love the administrative dashboards. The white-label options let us maintain our school's branding. Our dedicated account manager helped us customize the platform perfectly for our curriculum. Student engagement is up 60%."
                      </div>
                      <div className={`text-xs font-medium font-sans transition-colors duration-300 ${
                        isDarkMode ? 'text-gray-400' : 'text-[#828387]'
                      }`}>
                        — Dr. Amina Khan, Principal, Al-Noor Islamic School
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["All Professional features", "Dedicated account manager", "SSO integration", "White-label options", "Admin dashboards"].map((feature, index) => (
                        <div key={index} className={`px-3 py-1 rounded-full text-xs font-medium font-sans transition-colors duration-300 ${
                          isDarkMode ? 'bg-white/10 text-gray-300' : 'bg-gray-100 text-[#605A57]'
                        }`}>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="w-full flex flex-col justify-center items-center gap-2">
              <div className={`self-stretch px-6 md:px-24 py-8 md:py-12  flex justify-center items-center gap-6`}>
                <div className="w-full max-w-[586px] px-6 py-5 flex flex-col justify-start items-center gap-4">
                  <div className={`self-stretch text-center flex justify-center flex-col text-3xl md:text-5xl font-normal leading-tight md:leading-[60px] font-serif tracking-tight transition-colors duration-300 ${
                    isDarkMode ? 'text-white' : 'text-[#49423D]'
                  }`}>
                    Frequently Asked Questions
                  </div>
                  <div className={`self-stretch text-center text-base font-normal leading-7 font-sans transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                  }`}>
                    Everything you need to know about IQRA's pricing and features.
                  </div>
                </div>
              </div>

              <div className="self-stretch px-6 md:px-16 py-6 flex justify-center items-center">
                <div className="w-full max-w-[1060px] flex flex-col justify-start items-start">
                  {faqs.map((faq, index) => (
                    <div
                      key={index}
                      className={`w-full border-b transition-colors duration-300 ${
                        isDarkMode ? 'border-transparent' : 'border-[rgba(55,50,47,0.12)]'
                      }`}
                    >
                      <button
                        className={`w-full p-4 sm:p-6 md:p-8 lg:p-10 text-left flex justify-between items-center transition-colors duration-300 ${
                          isDarkMode ? 'hover:bg-white/5' : 'hover:bg-gray-50'
                        }`}
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                      >
                        <h3 className={`text-lg font-semibold leading-tight font-serif transition-colors duration-300 ${
                          isDarkMode ? 'text-white' : 'text-[#37322F]'
                        }`}>
                          {faq.question}
                        </h3>
                        <div className={`ml-4 transition-transform duration-300 ${
                          openIndex === index ? 'rotate-180' : 'rotate-0'
                        }`}>
                          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M5 7.5L10 12.5L15 7.5"
                              stroke={isDarkMode ? "#ffffff" : "#37322F"}
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </button>
                      {openIndex === index && (
                        <div className={`px-4 sm:px-6 md:px-8 lg:px-10 pb-4 sm:pb-6 md:pb-8 lg:pb-10 transition-all duration-300 ${
                          isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                        }`}>
                          <p className="text-sm font-normal leading-relaxed font-sans">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="w-full flex flex-col justify-center items-center gap-2">
              <div className={`self-stretch px-6 md:px-24 py-8 md:py-12  flex justify-center items-center gap-6`}>
                <div className="w-full max-w-[586px] px-6 py-5 flex flex-col justify-start items-center gap-4">
                  <div className={`self-stretch text-center flex justify-center flex-col text-3xl md:text-5xl font-normal leading-tight md:leading-[60px] font-serif tracking-tight transition-colors duration-300 ${
                    isDarkMode ? 'text-white' : 'text-[#49423D]'
                  }`}>
                    Ready to Transform the Way You Learn?
                  </div>
                  <div className={`self-stretch text-center text-base font-normal leading-7 font-sans transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                  }`}>
                    Start your sacred learning journey today. Join thousands of families and institutions already using IQRA.
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 mt-6">
                    <button className={`px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
                      isDarkMode
                        ? 'bg-white text-black hover:bg-gray-200'
                        : 'bg-[#37322F] text-white hover:bg-[#2A2520]'
                    }`}>
                      Start Free
                    </button>
                    <button className={`px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
                      isDarkMode
                        ? 'border border-white text-white hover:bg-white hover:text-black'
                        : 'border border-[#37322F] text-[#37322F] hover:bg-[#37322F] hover:text-white'
                    }`}>
                      Contact Sales
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <FooterSection />
          </div>
        </div>
      </div>

      {/* Sign Up Modal */}
      <SignUpModal 
        isOpen={isSignUpModalOpen} 
        onClose={() => setIsSignUpModalOpen(false)}
        isDarkMode={isDarkMode}
      />
    </>
  )
}