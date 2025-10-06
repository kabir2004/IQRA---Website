"use client"

import React, { useState } from "react"
import Head from "next/head"
import Image from "next/image"
import { Settings, MapPin, Users, Mail } from "lucide-react"
import SignUpModal from "../../components/signup-modal"
import FooterSection from "../../components/footer-section"

export default function AboutPage() {
  const [isDarkMode, setIsDarkMode] = useState(false) // Default to light mode to match main page
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false)

  const toggleDarkMode = () => {
    // Dark mode functionality removed
  }

  const approachHighlights = [
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Modern Tools",
      description: "Adaptive AI creates personalized learning paths, adjusting to each student's pace and style to provide a structured, intelligent Quran learning experience."
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Structure & Accessibility", 
      description: "Our platform tracks progress with precision and delivers structured curricula that work anywhere — bringing sacred learning into every home, without the barriers of time zones or inconsistent sessions."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Focus",
      description: "Built-in collaboration tools connect parents, tutors, and institutions, creating a shared environment where learning is supported, guided, and celebrated together."
    }
  ]

  const teamMembers = [
    {
      name: "Aryan Chandarvarkar",
      role: "Co-Founder",
      bio: "Passionate about leveraging technology to make sacred education accessible and engaging for modern learners.",
      image: "/placeholder-user.jpg"
    },
    {
      name: "Kabir Saamir",
      role: "Co-Founder",
      bio: "Dedicated to building intelligent learning systems that honor traditional wisdom while embracing innovation.",
      image: "/placeholder-user.jpg"
    }
  ]

  return (
    <>
      <Head>
        <title>About IQRA | Mission for Modern Sacred Education</title>
        <meta name="description" content="Learn about IQRA's mission to bridge ancient wisdom with cutting-edge AI, making Quran education accessible and engaging for families and institutions worldwide." />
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
                    <div className="flex flex-col justify-center text-xs md:text-[13px] font-medium leading-[14px] font-sans text-[rgba(49,45,43,0.80)] hover:text-[#37322F]">
                      Pricing
                    </div>
                  </a>
                  <a href="/about" className="flex justify-start items-center hover:underline transition-all duration-300">
                    <div className="flex flex-col justify-center text-xs md:text-[13px] font-medium leading-[14px] font-sans text-[#37322F]">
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

            {/* Hero Section */}
            <div className="w-full flex flex-col justify-center items-center">
              <div className="self-stretch px-6 md:px-24 py-20 sm:py-24 md:py-32 lg:py-40 flex justify-center items-center">
                <div className="w-full max-w-4xl flex flex-col justify-center items-center gap-8 text-center">
                  <div className="flex flex-col gap-4">
                    <div className={`text-4xl md:text-6xl lg:text-7xl font-normal leading-tight font-serif tracking-tight transition-colors duration-300 ${
                      isDarkMode ? 'text-white' : 'text-[#49423D]'
                    }`}>
                      The Future of Sacred Learning
                    </div>
                    <div className={`max-w-3xl mx-auto text-lg md:text-xl font-normal leading-relaxed font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                    }`}>
                      We're reimagining how families, tutors, and institutions approach Quran education. IQRA brings together traditional sacred learning and intelligent AI to create a structured, adaptive experience for every learner — no matter where they are in their journey.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mission Statement */}
            <div className="w-full flex flex-col justify-center items-center">
              <div className="self-stretch px-6 md:px-24 py-16 md:py-20 lg:py-24 flex justify-center items-center">
                <div className="w-full max-w-4xl flex flex-col justify-center items-center gap-12">
                  <div className="flex flex-col gap-6 text-center">
                    <div className={`text-3xl md:text-5xl font-normal leading-tight font-serif tracking-tight transition-colors duration-300 ${
                      isDarkMode ? 'text-white' : 'text-[#49423D]'
                    }`}>
                      Our Mission
                    </div>
                    <div className={`max-w-3xl mx-auto text-lg font-normal leading-relaxed font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                    }`}>
                      We grew up learning through overseas Skype sessions. Staying consistent was difficult. Tracking real progress was nearly impossible. And like so many families, we often wished for something more structured — something that gave us clarity, not just repetition.
                    </div>
                    <div className={`max-w-3xl mx-auto text-lg font-normal leading-relaxed font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                    }`}>
                      IQRA is our answer to that shared experience. Together, we set out to build the platform we always wished we had: one that gives every learner a clear path forward, meaningful structure, and a sense of progress they can see and feel.
                    </div>
                    <div className={`max-w-2xl mx-auto text-xl font-semibold leading-relaxed font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-white' : 'text-[#37322F]'
                    }`}>
                      Our mission is simple: to make sacred learning meaningful, accessible, and built to last.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Story Section */}
            <div className="w-full flex flex-col justify-center items-center">
              <div className="self-stretch px-6 md:px-24 py-16 md:py-20 lg:py-24 flex justify-center items-center">
                <div className="w-full max-w-4xl flex flex-col justify-center items-center gap-12">
                  <div className="flex flex-col gap-6 text-center">
                    <div className={`text-3xl md:text-5xl font-normal leading-tight font-serif tracking-tight transition-colors duration-300 ${
                      isDarkMode ? 'text-white' : 'text-[#49423D]'
                    }`}>
                      Why IQRA Exists
                    </div>
                    <div className={`max-w-3xl mx-auto text-lg font-normal leading-relaxed font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                    }`}>
                      For years, families have turned to overseas Qaris for Quran education, often relying on late-night calls and fragmented sessions. While well-intentioned, this model struggles to provide consistency, visibility, or a modern learning structure. Parents are left wondering how their children are progressing and how to stay engaged in the process.
                    </div>
                    <div className={`max-w-3xl mx-auto text-lg font-normal leading-relaxed font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                    }`}>
                      IQRA exists to change that. We combine the wisdom of traditional Islamic learning with modern technology to create personalized learning journeys that adapt to each student's pace. Our goal is to bring sacred learning into the rhythm of everyday life — structured, engaging, and seamlessly integrated with how families live today.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Innovation Highlights */}
            <div className="w-full flex flex-col justify-center items-center">
              <div className="self-stretch px-6 md:px-24 py-16 md:py-20 lg:py-24 flex justify-center items-center">
                <div className="w-full max-w-6xl flex flex-col justify-center items-center gap-16">
                  <div className="flex flex-col gap-4 text-center">
                    <div className={`text-3xl md:text-5xl font-normal leading-tight font-serif tracking-tight transition-colors duration-300 ${
                      isDarkMode ? 'text-white' : 'text-[#49423D]'
                    }`}>
                      Our Approach
                    </div>
                    <div className={`max-w-2xl mx-auto text-lg font-normal leading-relaxed font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                    }`}>
                      Three pillars that guide everything we build
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
                    {approachHighlights.map((highlight, index) => (
                      <div
                        key={index}
                        className={`p-8 rounded-2xl flex flex-col justify-start items-start gap-6 transition-all duration-300 hover:scale-105 ${
                          isDarkMode
                            ? 'bg-white/5 shadow-[0px_0px_0px_1px_rgba(255,255,255,0.1)_inset] hover:bg-white/10'
                            : 'bg-white shadow-[0px_0px_0px_1px_#E0DEDB_inset] hover:shadow-[0px_8px_32px_rgba(55,50,47,0.08)]'
                        }`}
                      >
                        <div className={`p-4 rounded-xl ${
                          isDarkMode ? 'bg-white/10' : 'bg-[#F7F5F3]'
                        }`}>
                          <div className={`transition-colors duration-300 ${
                            isDarkMode ? 'text-white' : 'text-[#37322F]'
                          }`}>
                            {highlight.icon}
                          </div>
                        </div>
                        <div className="flex flex-col gap-3">
                          <h3 className={`text-xl font-semibold font-serif transition-colors duration-300 ${
                            isDarkMode ? 'text-white' : 'text-[#37322F]'
                          }`}>
                            {highlight.title}
                          </h3>
                          <p className={`text-base font-normal leading-relaxed font-sans transition-colors duration-300 ${
                            isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                          }`}>
                            {highlight.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Team Section */}
            <div className="w-full flex flex-col justify-center items-center">
              <div className="self-stretch px-6 md:px-24 py-16 md:py-20 lg:py-24 flex justify-center items-center">
                <div className="w-full max-w-6xl flex flex-col justify-center items-center gap-16">
                  <div className="flex flex-col gap-6 text-center">
                    <div className={`text-3xl md:text-5xl font-normal leading-tight font-serif tracking-tight transition-colors duration-300 ${
                      isDarkMode ? 'text-white' : 'text-[#49423D]'
                    }`}>
                      Our Team
                    </div>
                    <div className={`max-w-4xl mx-auto text-lg font-normal leading-relaxed font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                    }`}>
                      IQRA was founded by two students who grew up navigating the same overseas Qari system that millions of families rely on today. We understand the late calls, the dropped connections, and the uncertainty around whether real progress is happening.
                    </div>
                    <div className={`max-w-4xl mx-auto text-lg font-normal leading-relaxed font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                    }`}>
                      That shared journey drives everything we build. IQRA is personal to us — it's not just software; it's a modern solution born out of lived experience. Our team is committed to ensuring that families everywhere have access to structured, transparent, and meaningful sacred learning — the kind we wished for when we were growing up.
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-4xl">
                    {teamMembers.map((member, index) => (
                      <div
                        key={index}
                        className={`p-8 rounded-2xl flex flex-col justify-start items-center gap-6 text-center transition-all duration-300 hover:scale-105 ${
                          isDarkMode
                            ? 'bg-white/5 shadow-[0px_0px_0px_1px_rgba(255,255,255,0.1)_inset] hover:bg-white/10'
                            : 'bg-white shadow-[0px_0px_0px_1px_#E0DEDB_inset] hover:shadow-[0px_8px_32px_rgba(55,50,47,0.08)]'
                        }`}
                      >
                        <div className={`w-24 h-24 rounded-full overflow-hidden ${
                          isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
                        }`}>
                          <Image
                            src={member.image}
                            alt={member.name}
                            width={96}
                            height={96}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col gap-3">
                          <h3 className={`text-xl font-semibold font-serif transition-colors duration-300 ${
                            isDarkMode ? 'text-white' : 'text-[#37322F]'
                          }`}>
                            {member.name}
                          </h3>
                          <div className={`text-base font-medium font-sans transition-colors duration-300 ${
                            isDarkMode ? 'text-gray-400' : 'text-[#828387]'
                          }`}>
                            {member.role}
                          </div>
                          <p className={`text-sm font-normal leading-relaxed font-sans transition-colors duration-300 ${
                            isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                          }`}>
                            {member.bio}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="w-full flex flex-col justify-center items-center">
              <div className="self-stretch px-6 md:px-24 py-16 md:py-20 lg:py-24 flex justify-center items-center">
                <div className="w-full max-w-4xl flex flex-col justify-center items-center gap-12 text-center">
                  <div className="flex flex-col gap-6">
                    <div className={`text-3xl md:text-5xl font-normal leading-tight font-serif tracking-tight transition-colors duration-300 ${
                      isDarkMode ? 'text-white' : 'text-[#49423D]'
                    }`}>
                      Ready to Start?
                    </div>
                    <div className={`max-w-2xl mx-auto text-lg font-normal leading-relaxed font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
                    }`}>
                      Join thousands of families transforming their sacred learning journey with IQRA.
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
                    <a href="/pricing" className={`px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-200 hover:scale-105 ${
                      isDarkMode
                        ? 'bg-white text-black hover:bg-gray-200 shadow-[0px_8px_32px_rgba(255,255,255,0.1)]'
                        : 'bg-[#37322F] text-white hover:bg-[#2A2520] shadow-[0px_8px_32px_rgba(55,50,47,0.2)]'
                    }`}>
                      View Pricing
                    </a>
                    <div className="flex gap-3">
                      <input
                        type="email"
                        placeholder="Get updates"
                        className={`px-6 py-4 rounded-xl border text-base transition-colors duration-300 ${
                          isDarkMode
                            ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-white focus:outline-none'
                            : 'bg-white border-gray-300 text-[#37322F] placeholder-gray-500 focus:border-[#37322F] focus:outline-none'
                        }`}
                      />
                      <button className={`px-6 py-4 rounded-xl font-semibold transition-all duration-200 hover:scale-105 ${
                        isDarkMode
                          ? 'border border-white text-white hover:bg-white hover:text-black'
                          : 'border border-[#37322F] text-[#37322F] hover:bg-[#37322F] hover:text-white'
                      }`}>
                        <Mail className="w-5 h-5" />
                      </button>
                    </div>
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
