"use client"

import { useState, useEffect } from "react"
import type React from "react"

// Badge component for consistency
function Badge({ icon, text, isDarkMode = false }: { icon: React.ReactNode; text: string; isDarkMode?: boolean }) {
  return (
    <div className={`px-[14px] py-[6px] overflow-hidden rounded-[90px] flex justify-start items-center gap-[8px] border shadow-xs transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gray-800 shadow-[0px_0px_0px_4px_rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.08)]' 
        : 'bg-white shadow-[0px_0px_0px_4px_rgba(55,50,47,0.05)] border-[rgba(2,6,23,0.08)]'
    }`}>
      <div className="w-[14px] h-[14px] relative overflow-hidden flex items-center justify-center">{icon}</div>
      <div className={`text-center flex justify-center flex-col text-xs font-medium leading-3 font-sans transition-colors duration-300 ${
        isDarkMode ? 'text-white' : 'text-[#37322F]'
      }`}>
        {text}
      </div>
    </div>
  )
}

export default function TestimonialsSection({ isDarkMode = false }: { isDarkMode?: boolean }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const testimonials = [
    {
      quote:
        "Before IQRA, managing lessons was fragmented and hard to track. With IQRA, everything is structured, clear, and easy to follow. Our child's progress has never been more visible.",
      name: "Aisha Khan",
      company: "Parent, Early Access Program",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Sep%2011%2C%202025%2C%2010_54_18%20AM-nbiecp92QNdTudmCrHr97uekrIPzCP.png",
    },
    {
      quote:
        "IQRA has transformed how our mosque manages Islamic education. The structured learning paths and progress tracking have made teaching more effective and parents more engaged.",
      name: "Imam Hassan Al-Rashid",
      company: "Community Center Director",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Sep%2011%2C%202025%2C%2011_35_19%20AM-z4zSRLsbOQDp7MJS1t8EXmGNB6Al9Z.png",
    },
    {
      quote:
        "The collaboration features in IQRA are incredible. Parents, students, and teachers are all connected and informed about progress in real-time. It's exactly what modern Islamic education needed.",
      name: "Fatima Ahmed",
      company: "Islamic School Principal",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Sep%2011%2C%202025%2C%2011_01_05%20AM-TBOe92trRxKn4G5So1m9D2h7LRH4PG.png",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
        setTimeout(() => {
          setIsTransitioning(false)
        }, 100)
      }, 300)
    }, 12000) // increased from 6000ms to 12000ms for longer testimonial display

    return () => clearInterval(interval)
  }, [testimonials.length])

  const handleNavigationClick = (index: number) => {
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveTestimonial(index)
      setTimeout(() => {
        setIsTransitioning(false)
      }, 100)
    }, 300)
  }

  return (
    <div className={`w-full border-b transition-colors duration-300 ${
      isDarkMode ? 'border-transparent' : 'border-[rgba(55,50,47,0.12)]'
    } flex flex-col justify-center items-center`}>
      {/* Header Section */}

      {/* Testimonial Content */}
      <div className={`self-stretch px-2 overflow-hidden flex justify-start items-center border border-b border-l-0 border-r-0 border-t-0 transition-colors duration-300 ${
        isDarkMode ? 'bg-transparent border-transparent' : 'bg-background border-transparent'
      }`}>
        <div className="flex-1 py-16 md:py-17 flex flex-col md:flex-row justify-center items-end gap-6">
          <div className="self-stretch px-3 md:px-12 justify-center items-start gap-4 flex flex-col md:flex-row">
            <img
              className="w-48 h-50 md:w-48 md:h-50 rounded-lg object-cover transition-all duration-700 ease-in-out"
              style={{
                opacity: isTransitioning ? 0.6 : 1,
                transform: isTransitioning ? "scale(0.95)" : "scale(1)",
                transition: "opacity 0.7s ease-in-out, transform 0.7s ease-in-out",
              }}
              src={testimonials[activeTestimonial].image || "/placeholder.svg"}
              alt={testimonials[activeTestimonial].name}
            />
            <div className="flex-1 px-6 py-6 overflow-hidden flex flex-col justify-start items-start gap-6 pb-0 pt-0">
              <div
                className={`self-stretch justify-start flex flex-col text-2xl md:text-[32px] font-medium leading-10 md:leading-[42px] font-sans h-[200px] md:h-[210px] overflow-hidden line-clamp-5 transition-all duration-700 ease-in-out tracking-tight ${
                  isDarkMode ? 'text-white' : 'text-[#49423D]'
                }`}
                style={{
                  filter: isTransitioning ? "blur(4px)" : "blur(0px)",
                  transition: "filter 0.7s ease-in-out",
                }}
              >
                "{testimonials[activeTestimonial].quote}"
              </div>
              <div
                className="self-stretch flex flex-col justify-start items-start gap-1 transition-all duration-700 ease-in-out"
                style={{
                  filter: isTransitioning ? "blur(4px)" : "blur(0px)",
                  transition: "filter 0.7s ease-in-out",
                }}
              >
                <div className={`self-stretch justify-center flex flex-col text-lg font-medium leading-[26px] font-sans transition-colors duration-300 ${
                  isDarkMode ? 'text-white' : 'text-[rgba(73,66,61,0.90)]'
                }`}>
                  {testimonials[activeTestimonial].name}
                </div>
                <div className={`self-stretch justify-center flex flex-col text-lg font-medium leading-[26px] font-sans transition-colors duration-300 ${
                  isDarkMode ? 'text-gray-300' : 'text-[rgba(73,66,61,0.70)]'
                }`}>
                  {testimonials[activeTestimonial].company}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="pr-6 justify-start items-start gap-[14px] flex">
            <button
              onClick={() => handleNavigationClick((activeTestimonial - 1 + testimonials.length) % testimonials.length)}
              className={`w-9 h-9 shadow-[0px_1px_2px_rgba(0,0,0,0.08)] overflow-hidden rounded-full border justify-center items-center gap-2 flex transition-colors duration-300 ${
                isDarkMode
                  ? 'border-white/20 bg-gray-800/50 hover:bg-gray-700/50'
                  : 'border-[rgba(0,0,0,0.15)] bg-white hover:bg-gray-50'
              }`}
            >
              <div className="w-6 h-6 relative overflow-hidden">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M15 18L9 12L15 6"
                    stroke={isDarkMode ? "#ffffff" : "#46413E"}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>
            <button
              onClick={() => handleNavigationClick((activeTestimonial + 1) % testimonials.length)}
              className={`w-9 h-9 shadow-[0px_1px_2px_rgba(0,0,0,0.08)] overflow-hidden rounded-full border justify-center items-center gap-2 flex transition-colors duration-300 ${
                isDarkMode
                  ? 'border-white/20 bg-gray-800/50 hover:bg-gray-700/50'
                  : 'border-[rgba(0,0,0,0.15)] bg-white hover:bg-gray-50'
              }`}
            >
              <div className="w-6 h-6 relative overflow-hidden">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M9 18L15 12L9 6"
                    stroke={isDarkMode ? "#ffffff" : "#46413E"}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
