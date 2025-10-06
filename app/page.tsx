"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import SmartSimpleBrilliant from "../components/smart-simple-brilliant"
import YourWorkInSync from "../components/your-work-in-sync"
import EffortlessIntegration from "../components/effortless-integration-updated"
import NumbersThatSpeak from "../components/numbers-that-speak"
import DocumentationSection from "../components/documentation-section"
import TestimonialsSection from "../components/testimonials-section"
import FAQSection from "../components/faq-section"
import PricingSection from "../components/pricing-section"
import CTASection from "../components/cta-section"
import FooterSection from "../components/footer-section"
import SplashCursor from "../components/SplashCursor"
import SignUpModal from "../components/signup-modal"

// Reusable Badge Component
function Badge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="px-[14px] py-[6px] overflow-hidden rounded-[90px] flex justify-start items-center gap-[8px] border shadow-xs bg-white shadow-[0px_0px_0px_4px_rgba(55,50,47,0.05)] border-[rgba(2,6,23,0.08)]">
      <div className="w-[14px] h-[14px] relative overflow-hidden flex items-center justify-center">{icon}</div>
      <div className="text-center flex justify-center flex-col text-xs font-medium leading-3 font-sans text-[#37322F]">
        {text}
      </div>
    </div>
  )
}

export default function LandingPage() {
  const [activeCard, setActiveCard] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false)
  const [modalContent, setModalContent] = useState<{
    title: string
    description: string
    details: string
    features: string[]
    image: string
  } | null>(null)
  const mountedRef = useRef(true)

  useEffect(() => {
    const progressInterval = setInterval(() => {
      if (!mountedRef.current) return

      setProgress((prev) => {
        if (prev >= 100) {
          if (mountedRef.current) {
            setActiveCard((current) => (current + 1) % 3)
          }
          return 0
        }
        return prev + 2 // 2% every 100ms = 5 seconds total
      })
    }, 100)

    return () => {
      clearInterval(progressInterval)
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    return () => {
      mountedRef.current = false
    }
  }, [])

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isModalOpen) {
        setIsModalOpen(false)
      }
    }

    if (isModalOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isModalOpen])

  const modalData = [
    {
      title: "Plan your learning",
      description: "Create structured, personalized learning schedules that adapt to each student's pace and goals.",
      details: "Design comprehensive learning pathways that automatically adjust to individual progress, ensuring every student reaches their full potential with personalized pacing and milestone tracking.",
      features: [
        "Personalized learning paths",
        "Adaptive scheduling algorithms", 
        "Progress-based adjustments",
        "Goal setting and tracking",
        "Multi-subject coordination"
      ],
      image: "/modern-dashboard-interface-with-data-visualization.jpg"
    },
    {
      title: "Progress & insights",
      description: "Turn each lesson into measurable growth with real-time analytics and clear milestones.",
      details: "Transform learning data into actionable insights with comprehensive analytics, detailed progress reports, and predictive modeling to optimize educational outcomes.",
      features: [
        "Real-time progress tracking",
        "Detailed analytics dashboard",
        "Performance predictions",
        "Milestone celebrations",
        "Learning pattern analysis"
      ],
      image: "/analytics-dashboard-with-charts-graphs-and-data-vi.jpg"
    },
    {
      title: "Collaborate seamlessly",
      description: "Connect parents, learners, and institutions through shared dashboards and transparent progress reporting.",
      details: "Foster meaningful collaboration between all stakeholders with transparent communication, shared insights, and coordinated efforts to support student success.",
      features: [
        "Parent-teacher communication",
        "Shared progress dashboards",
        "Real-time notifications",
        "Collaborative goal setting",
        "Institution-wide insights"
      ],
      image: "/team-collaboration-interface-with-shared-workspace.jpg"
    }
  ]

  const handleCardClick = (index: number) => {
    if (!mountedRef.current) return
    setActiveCard(index)
    setProgress(0)
    setModalContent(modalData[index])
    setIsModalOpen(true)
  }

  const toggleDarkMode = () => {
    // Dark mode functionality removed
  }

  const getDashboardContent = () => {
    switch (activeCard) {
      case 0:
        return <div className="text-[#828387] text-sm">Learning Path Management and Schedule Planning</div>
      case 1:
        return <div className="text-[#828387] text-sm">Progress Analytics Dashboard - Real-time Learning Insights</div>
      case 2:
        return <div className="text-[#828387] text-sm">Collaboration Tools - Parent, Student, and Educator Dashboards</div>
      default:
        return <div className="text-[#828387] text-sm">Learning Path Management and Schedule Planning</div>
    }
  }

  return (
    <div className="w-full min-h-screen relative overflow-x-hidden flex flex-col justify-start items-center bg-white">
      <div className="relative flex flex-col justify-start items-center w-full">
        {/* Main container with proper margins */}
        <div className="w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] lg:w-[1060px] relative flex flex-col justify-start items-start min-h-screen">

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

            {/* Hero Section */}
            <div className="pt-16 sm:pt-20 md:pt-24 lg:pt-[216px] pb-8 sm:pb-12 md:pb-16 flex flex-col justify-start items-center px-2 sm:px-4 md:px-8 lg:px-0 w-full sm:pl-0 sm:pr-0 pl-0 pr-0">
              <div className="w-full max-w-[937px] lg:w-[937px] flex flex-col justify-center items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                <div className="self-stretch rounded-[3px] flex flex-col justify-center items-center gap-4 sm:gap-5 md:gap-6 lg:gap-8">
                  <div className="w-full max-w-[748.71px] lg:w-[748.71px] text-center flex justify-center flex-col text-[24px] xs:text-[28px] sm:text-[36px] md:text-[52px] lg:text-[80px] font-normal leading-[1.1] sm:leading-[1.15] md:leading-[1.2] lg:leading-24 font-serif px-2 sm:px-4 md:px-0 text-[#37322F]">
                    Intelligent Sacred Learning,
                    <br />
                    Designed for the Modern World
                  </div>
                  <div className="w-full max-w-[506.08px] lg:w-[506.08px] text-center flex justify-center flex-col sm:text-lg md:text-xl leading-[1.4] sm:leading-[1.45] md:leading-[1.5] lg:leading-7 font-sans px-2 sm:px-4 md:px-0 lg:text-lg font-medium text-sm text-[rgba(55,50,47,0.80)]">
                    IQRA transforms how families and institutions access sacred education. Structured lessons, intelligent progress tracking, and modern tools—all built to make meaningful learning accessible anywhere.
                  </div>
                </div>
              </div>

              <div className="w-full max-w-[497px] lg:w-[497px] flex flex-col justify-center items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12 relative z-10 mt-6 sm:mt-8 md:mt-10 lg:mt-12">
                <div className="backdrop-blur-[8.25px] flex justify-start items-center gap-4">
                  <div className="h-10 sm:h-11 md:h-12 px-6 sm:px-8 md:px-10 lg:px-12 py-2 sm:py-[6px] relative overflow-hidden rounded-full flex justify-center items-center transition-all duration-300 bg-[#37322F] shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.08)_inset]">
                    <div className="w-20 sm:w-24 md:w-28 lg:w-44 h-[41px] absolute left-0 top-[-0.5px] mix-blend-multiply transition-all duration-300 bg-gradient-to-b from-[rgba(255,255,255,0)] to-[rgba(0,0,0,0.10)]"></div>
                    <div className="flex flex-col justify-center text-sm sm:text-base md:text-[15px] font-medium leading-5 font-sans transition-colors duration-300 text-white">
                      Start for free
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute top-[232px] sm:top-[248px] md:top-[264px] lg:top-[320px] left-1/2 transform -translate-x-1/2 z-0 pointer-events-none">
                <img
                  src="/mask-group-pattern.svg"
                  alt=""
                  className="w-[936px] sm:w-[1404px] md:w-[2106px] lg:w-[2808px] h-auto opacity-30 sm:opacity-40 md:opacity-50 mix-blend-multiply"
                  style={{
                    filter: "hue-rotate(15deg) saturate(0.7) brightness(1.2)",
                  }}
                />
              </div>

              <div className="w-full max-w-[960px] lg:w-[960px] pt-2 sm:pt-4 pb-6 sm:pb-8 md:pb-10 px-2 sm:px-4 md:px-6 lg:px-11 flex flex-col justify-center items-center gap-2 relative z-5 my-8 sm:my-12 md:my-16 lg:my-16 mb-0 lg:pb-0">
                <div className="w-full max-w-[960px] lg:w-[960px] h-[200px] sm:h-[280px] md:h-[450px] lg:h-[695.55px] bg-white shadow-[0px_0px_0px_0.9056603908538818px_rgba(0,0,0,0.08)] overflow-hidden rounded-[6px] sm:rounded-[8px] lg:rounded-[9.06px] flex flex-col justify-start items-start">
                  {/* Dashboard Content */}
                  <div className="self-stretch flex-1 flex justify-start items-start">
                    {/* Main Content */}
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="relative w-full h-full overflow-hidden">
                        {/* Product Image 1 - Plan your schedules */}
                        <div
                          className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                            activeCard === 0 ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-95 blur-sm"
                          }`}
                        >
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dsadsadsa.jpg-xTHS4hGwCWp2H5bTj8np6DXZUyrxX7.jpeg"
                            alt="Learning Management Dashboard - Personalized Learning Paths"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Image 2 - Data to insights */}
                        <div
                          className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                            activeCard === 1 ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-95 blur-sm"
                          }`}
                        >
                          <img
                            src="/analytics-dashboard-with-charts-graphs-and-data-vi.jpg"
                            alt="Learning Progress Analytics Dashboard"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Image 3 - Data visualization */}
                        <div
                          className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                            activeCard === 2 ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-95 blur-sm"
                          }`}
                        >
                          <img
                            src="/data-visualization-dashboard-with-interactive-char.jpg"
                            alt="Learning Collaboration Dashboard - Parent and Educator Tools"
                            className="w-full h-full object-contain" // Changed from object-cover to object-contain to preserve landscape aspect ratio
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="self-stretch transition-colors duration-300 flex justify-center items-start">
                <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                  {/* Left decorative pattern */}
                  <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                    {Array.from({ length: 50 }).map((_, i) => (
                      <div
                        key={i}
                        className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                      ></div>
                    ))}
                  </div>
                </div>

                <div className="flex-1 px-0 sm:px-2 md:px-0 flex flex-col md:flex-row justify-center items-stretch gap-0">
                  {/* Feature Cards */}
                  <FeatureCard
                    title="Plan your learning"
                    description="Create structured, personalized learning schedules that adapt to each student's pace and goals."
                    isActive={activeCard === 0}
                    progress={activeCard === 0 ? progress : 0}
                    onClick={() => handleCardClick(0)}
                  />
                  <FeatureCard
                    title="Progress & insights"
                    description="Turn each lesson into measurable growth with real-time analytics and clear milestones."
                    isActive={activeCard === 1}
                    progress={activeCard === 1 ? progress : 0}
                    onClick={() => handleCardClick(1)}
                  />
                  <FeatureCard
                    title="Collaborate seamlessly"
                    description="Connect parents, learners, and institutions through shared dashboards and transparent progress reporting."
                    isActive={activeCard === 2}
                    progress={activeCard === 2 ? progress : 0}
                    onClick={() => handleCardClick(2)}
                  />
                </div>

                <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                  {/* Right decorative pattern */}
                  <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                    {Array.from({ length: 50 }).map((_, i) => (
                      <div
                        key={i}
                        className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                      ></div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Social Proof Section */}
              <div className={`w-full border-b transition-colors duration-300 ${
                'border-[rgba(55,50,47,0.12)]'
              } flex flex-col justify-center items-center`}>
                <div className={`self-stretch px-4 sm:px-6 md:px-24 py-8 sm:py-12 md:py-16 border-b transition-colors duration-300 ${
                'border-[rgba(55,50,47,0.12)]'
              } flex justify-center items-center gap-6`}>
                  <div className="w-full max-w-[586px] px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
                    <div className={`w-full max-w-[472.55px] text-center flex justify-center flex-col text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-sans tracking-tight transition-colors duration-300 ${
                      'text-[#49423D]'
                    }`}>
                      Confidence backed by results
                    </div>
                    <div className={`self-stretch text-center text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans transition-colors duration-300 ${
                      'text-[#605A57]'
                    }`}>
                      Families and institutions achieve more with IQRA
                      <br className="hidden sm:block" />
                      because the platform is precise, powerful, and designed for clarity.
                    </div>
                  </div>
                </div>

                {/* Logo Grid */}
                <div className="self-stretch flex justify-center items-start">
                  <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                    {/* Left decorative pattern */}
                    <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                      {Array.from({ length: 50 }).map((_, i) => (
                        <div
                          key={i}
                          className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                        />
                      ))}
                    </div>
                  </div>

                  <div className={`flex-1 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 gap-0 border-l border-r transition-colors duration-300 ${
                'border-[rgba(55,50,47,0.12)]'
              }`}>
                    {/* Logo Grid - Responsive grid */}
                    {Array.from({ length: 8 }).map((_, index) => {
                      const isMobileFirstColumn = index % 2 === 0
                      const isMobileLastColumn = index % 2 === 1
                      const isDesktopFirstColumn = index % 4 === 0
                      const isDesktopLastColumn = index % 4 === 3
                      const isMobileBottomRow = index >= 6
                      const isDesktopTopRow = index < 4
                      const isDesktopBottomRow = index >= 4

                      return (
                        <div
                          key={index}
                          className={`
                            h-24 xs:h-28 sm:h-32 md:h-36 lg:h-40 flex justify-center items-center gap-1 xs:gap-2 sm:gap-3
                            border-b border-[rgba(227,226,225,0.5)]
                            ${index < 6 ? "sm:border-b-[0.5px]" : "sm:border-b"}
                            ${index >= 6 ? "border-b" : ""}
                            ${isMobileFirstColumn ? "border-r-[0.5px]" : ""}
                            sm:border-r-[0.5px] sm:border-l-0
                            ${isDesktopFirstColumn ? "md:border-l" : "md:border-l-[0.5px]"}
                            ${isDesktopLastColumn ? "md:border-r" : "md:border-r-[0.5px]"}
                            ${isDesktopTopRow ? "md:border-b-[0.5px]" : ""}
                            ${isDesktopBottomRow ? "md:border-t-[0.5px] md:border-b" : ""}
                            border-[#E3E2E1]
                          `}
                        >
                          <div className="w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 relative shadow-[0px_-4px_8px_rgba(255,255,255,0.64)_inset] overflow-hidden rounded-full">
                            <img src="/horizon-icon.svg" alt="Horizon" className="w-full h-full object-contain" />
                          </div>
                          <div className={`text-center flex justify-center flex-col text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl font-medium leading-tight md:leading-9 font-sans transition-colors duration-300 ${
                            'text-[#37322F]'
                          }`}>
                            Acute
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                    {/* Right decorative pattern */}
                    <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                      {Array.from({ length: 50 }).map((_, i) => (
                        <div
                          key={i}
                          className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bento Grid Section */}
              <div className={`w-full border-b transition-colors duration-300 ${
                'border-[rgba(55,50,47,0.12)]'
              } flex flex-col justify-center items-center`}>
                {/* Header Section */}
                <div className={`self-stretch px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] lg:w-[1060px] py-8 sm:py-12 md:py-16 border-b transition-colors duration-300 ${
                'border-[rgba(55,50,47,0.12)]'
              } flex justify-center items-center gap-6`}>
                  <div className="w-full max-w-[616px] lg:w-[616px] px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
                    <div className={`w-full max-w-[598.06px] lg:w-[598.06px] text-center flex justify-center flex-col text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-sans tracking-tight transition-colors duration-300 ${
                      'text-[#49423D]'
                    }`}>
                      Built for absolute clarity and focused learning
                    </div>
                    <div className={`self-stretch text-center text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans transition-colors duration-300 ${
                      'text-[#605A57]'
                    }`}>
                      Stay engaged with tools that bring structure, insight,
                      <br />
                      and accountability to every stage of the learning journey.
                    </div>
                  </div>
                </div>

                {/* Bento Grid Content */}
                <div className="self-stretch flex justify-center items-start">
                  <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                    {/* Left decorative pattern */}
                    <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                      {Array.from({ length: 200 }).map((_, i) => (
                        <div
                          key={i}
                          className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                        />
                      ))}
                    </div>
                  </div>

                  <div className={`flex-1 grid grid-cols-1 md:grid-cols-2 gap-0 border-l border-r transition-colors duration-300 ${
                'border-[rgba(55,50,47,0.12)]'
              }`}>
                    {/* Top Left - Smart. Simple. Brilliant. */}
                    <div className={`border-b border-r-0 md:border-r transition-colors duration-300 ${
                'border-[rgba(55,50,47,0.12)]'
              } p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-start items-start gap-4 sm:gap-6`}>
                      <div className="flex flex-col gap-2">
                        <h3 className={`text-lg sm:text-xl font-semibold leading-tight font-sans transition-colors duration-300 ${
                          'text-[#37322F]'
                        }`}>
                          Smart. Structured. Insightful.
                        </h3>
                        <p className={`text-sm md:text-base font-normal leading-relaxed font-sans transition-colors duration-300 ${
                          'text-[#605A57]'
                        }`}>
                          Your lessons are organized clearly so you can focus on growth, not logistics.
                        </p>
                      </div>
                      <div className="w-full h-[200px] sm:h-[250px] md:h-[300px] rounded-lg flex items-center justify-center overflow-hidden">
                        <SmartSimpleBrilliant
                          width="100%"
                          height="100%"
                          theme="light"
                          className="scale-50 sm:scale-65 md:scale-75 lg:scale-90"
                        />
                      </div>
                    </div>

                    {/* Top Right - Your work, in sync */}
                    <div className={`border-b transition-colors duration-300 ${
                'border-[rgba(55,50,47,0.12)]'
              } p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-start items-start gap-4 sm:gap-6`}>
                      <div className="flex flex-col gap-2">
                        <h3 className={`font-semibold leading-tight font-sans text-lg sm:text-xl transition-colors duration-300 ${
                          'text-[#37322F]'
                        }`}>
                          Always in sync
                        </h3>
                        <p className={`text-sm md:text-base font-normal leading-relaxed font-sans transition-colors duration-300 ${
                          'text-[#605A57]'
                        }`}>
                          Real-time updates ensure parents, students, and educators are aligned every step of the way.
                        </p>
                      </div>
                      <div className="w-full h-[200px] sm:h-[250px] md:h-[300px] rounded-lg flex overflow-hidden text-right items-center justify-center">
                        <YourWorkInSync
                          width="400"
                          height="250"
                          theme="light"
                          className="scale-60 sm:scale-75 md:scale-90"
                        />
                      </div>
                    </div>

                    {/* Bottom Left - Effortless integration */}
                    <div className={`border-r-0 md:border-r transition-colors duration-300 ${
                'border-[rgba(55,50,47,0.12)]'
              } p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-start items-start gap-4 sm:gap-6 bg-transparent`}>
                      <div className="flex flex-col gap-2">
                        <h3 className={`text-lg sm:text-xl font-semibold leading-tight font-sans transition-colors duration-300 ${
                          'text-[#37322F]'
                        }`}>
                          Seamless integration
                        </h3>
                        <p className={`text-sm md:text-base font-normal leading-relaxed font-sans transition-colors duration-300 ${
                          'text-[#605A57]'
                        }`}>
                          Connect your existing educational workflows and tools into one cohesive system.
                        </p>
                      </div>
                      <div className="w-full h-[200px] sm:h-[250px] md:h-[300px] rounded-lg flex overflow-hidden justify-center items-center relative bg-transparent">
                        <div className="w-full h-full flex items-center justify-center bg-transparent">
                          <EffortlessIntegration width={400} height={250} className="max-w-full max-h-full" />
                        </div>
                        {/* Gradient mask for soft bottom edge */}
                        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#F7F5F3] to-transparent pointer-events-none"></div>
                      </div>
                    </div>

                    {/* Bottom Right - Numbers that speak */}
                    <div className="p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-start items-start gap-4 sm:gap-6">
                      <div className="flex flex-col gap-2">
                        <h3 className={`text-lg sm:text-xl font-semibold leading-tight font-sans transition-colors duration-300 ${
                          'text-[#37322F]'
                        }`}>
                          Data that speaks
                        </h3>
                        <p className={`text-sm md:text-base font-normal leading-relaxed font-sans transition-colors duration-300 ${
                          'text-[#605A57]'
                        }`}>
                          Visualize progress and transform raw learning data into meaningful, actionable insights.
                        </p>
                      </div>
                      <div className="w-full h-[200px] sm:h-[250px] md:h-[300px] rounded-lg flex overflow-hidden items-center justify-center relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <NumbersThatSpeak
                            width="100%"
                            height="100%"
                            theme="light"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        {/* Gradient mask for soft bottom edge */}
                        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#F7F5F3] to-transparent pointer-events-none"></div>
                        {/* Fallback content if component doesn't render */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-20 hidden">
                          <div className="flex flex-col items-center gap-2 p-4">
                            <div className="w-3/4 h-full bg-green-500 rounded-full"></div>
                          </div>
                          <div className="text-sm text-green-600">Growth Rate</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                    {/* Right decorative pattern */}
                    <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                      {Array.from({ length: 200 }).map((_, i) => (
                        <div
                          key={i}
                          className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Documentation Section */}
              <DocumentationSection />

              {/* Testimonials Section */}
              <TestimonialsSection />

              {/* Pricing Section */}
              <PricingSection />

              {/* FAQ Section */}
              <FAQSection />

              {/* CTA Section */}
              <CTASection />

              {/* Footer Section */}
              <FooterSection />
            </div>
          </div>
        </div>
      </div>

      {/* Vercel-like Modal */}
      {isModalOpen && modalContent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setIsModalOpen(false)}
          />
          
          {/* Modal Content */}
          <div className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-3xl shadow-2xl transform transition-all duration-500 ease-out animate-in zoom-in-95 slide-in-from-bottom-4 bg-white">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 bg-white/90 hover:bg-white"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6l12 12" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <div className="flex flex-col lg:flex-row h-full">
              {/* Left Content */}
              <div className="flex-1 p-8 lg:p-16 flex flex-col justify-center">
                <div className="max-w-2xl">

                  {/* Title */}
                  <h2 className={`text-4xl lg:text-5xl font-semibold mb-6 leading-tight tracking-tight font-sans transition-colors duration-300 ${
                    'text-[#37322F]'
                  }`}>
                    {modalContent.title}
                  </h2>

                  {/* Description */}
                  <p className={`text-xl mb-8 leading-relaxed font-medium transition-colors duration-300 ${
                    'text-[#605A57]'
                  }`}>
                    {modalContent.description}
                  </p>

                  {/* Details */}
                  <p className={`text-lg mb-10 leading-relaxed transition-colors duration-300 ${
                    'text-[#605A57]'
                  }`}>
                    {modalContent.details}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                    {modalContent.features.map((feature, index) => (
                      <div key={index} className="flex items-center group">
                        <div className="w-6 h-6 bg-gradient-to-br from-[#37322F] to-[#2A2520] rounded-full flex items-center justify-center mr-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                          <svg width="14" height="14" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        <span className={`font-semibold text-base transition-colors duration-300 ${
                          'text-[#37322F]'
                        }`}>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="px-8 py-4 rounded-2xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 bg-[#37322F] hover:bg-[#2A2520] text-white">
                      Start Learning
                    </button>
                    <button className="px-8 py-4 rounded-2xl font-semibold transition-all duration-200 bg-white border-2 border-[#37322F] hover:bg-[#37322F] text-[#37322F] hover:text-white">
                      View Demo
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Image */}
              <div className="lg:w-1/2 h-80 lg:h-auto bg-gradient-to-br from-[#F7F5F3] to-[#E0DEDB] flex items-center justify-center relative overflow-hidden">
                <img
                  src={modalContent.image}
                  alt={modalContent.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                
                {/* Floating elements for visual interest */}
                <div className="absolute top-8 right-8 w-16 h-16 bg-white/20 rounded-full blur-xl"></div>
                <div className="absolute bottom-8 left-8 w-12 h-12 bg-[#37322F]/20 rounded-full blur-lg"></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sign Up Modal */}
      <SignUpModal 
        isOpen={isSignUpModalOpen} 
        onClose={() => setIsSignUpModalOpen(false)}
        isDarkMode={false}
      />
    </div>
  )
}

// FeatureCard component definition inline to fix import error
function FeatureCard({
  title,
  description,
  isActive,
  progress,
  onClick,
}: {
  title: string
  description: string
  isActive: boolean
  progress: number
  onClick: () => void
}) {
  return (
    <div
      className={`w-full md:flex-1 self-stretch px-6 py-5 overflow-hidden flex flex-col justify-start items-start gap-2 cursor-pointer relative border-b md:border-b-0 last:border-b-0 transition-all duration-300 hover:scale-[1.02] ${
        isActive
          ? "bg-white shadow-[0px_0px_0px_0.75px_#E0DEDB_inset] hover:bg-gray-50"
          : "border-l-0 border-r-0 md:border border-[#E0DEDB]/80 hover:bg-gray-50"
      }`}
      onClick={onClick}
    >
      {isActive && (
        <div className="absolute top-0 left-0 w-full h-0.5 transition-colors duration-300 bg-[rgba(50,45,43,0.08)]">
          <div
            className="h-full transition-all duration-100 ease-linear bg-[#322D2B]"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <div className="self-stretch flex justify-center flex-col text-sm md:text-sm font-semibold leading-6 md:leading-6 font-sans transition-colors duration-300 text-[#49423D]">
        {title}
      </div>
      <div className="self-stretch text-[13px] md:text-[13px] font-normal leading-[22px] md:leading-[22px] font-sans transition-colors duration-300 text-[#605A57]">
        {description}
      </div>
    </div>
  )
}
