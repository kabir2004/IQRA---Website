"use client"

import React, { useState } from "react"
import {
  BookOpen,
  Activity,
  BarChart3,
  Eye,
  Brain,
  Smartphone,
  Shield,
  Target
} from "lucide-react"
import SpotlightCard from "@/components/spotlight-card"
import StarBorder from "@/components/star-border"
import SignUpModal from "../../components/signup-modal"
import FooterSection from "../../components/footer-section"
import SplashCursor from "@/components/SplashCursor"

// Badge Component - matches main page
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

// Feature Card Component - matches main page design system
function FeatureCard({
  number,
  icon,
  title,
  description,
  benefits,
  iconColor
}: {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  benefits: string[];
  iconColor: string;
}) {
  return (
    <SpotlightCard
      className="group relative p-6 sm:p-8 transition-all duration-500 border-b border-[rgba(55,50,47,0.06)] last:border-b-0 md:border-b md:last:border-b-0"
      spotlightColor="rgba(55,50,47,0.12)"
    >
      {/* Feature number */}
      <div className="text-xs font-medium text-[rgba(55,50,47,0.40)] mb-4 tracking-wide relative z-10 transition-all duration-500 group-hover:text-[rgba(55,50,47,0.60)]">
        {number}
      </div>

      {/* Icon with StarBorder animation on hover */}
      <div className="mb-5 inline-block relative z-10">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <StarBorder
            color={iconColor}
            speed="3s"
            thickness={2}
            className="rounded-lg"
          >
            <div className="w-10 h-10 rounded-lg bg-[rgba(55,50,47,0.04)] transition-all duration-500 flex items-center justify-center group-hover:bg-[rgba(55,50,47,0.08)] group-hover:scale-110 group-hover:shadow-[0_4px_12px_rgba(55,50,47,0.08)]">
              <div className="text-[#37322F] transition-all duration-500">
                {icon}
              </div>
            </div>
          </StarBorder>
        </div>
        <div className="opacity-100 group-hover:opacity-0 transition-opacity duration-500 absolute inset-0 top-0 left-0">
          <div className="w-10 h-10 rounded-lg bg-[rgba(55,50,47,0.04)] transition-all duration-500 flex items-center justify-center">
            <div className="text-[#37322F]">
              {icon}
            </div>
          </div>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-lg sm:text-xl font-semibold font-serif text-[#37322F] mb-3 transition-all duration-500 relative z-10 group-hover:translate-x-1">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm sm:text-base text-[rgba(55,50,47,0.70)] mb-5 leading-relaxed transition-all duration-500 relative z-10 group-hover:text-[rgba(55,50,47,0.80)]">
        {description}
      </p>

      {/* Benefits */}
      <div className="space-y-2 relative z-10">
        {benefits.map((benefit, benefitIndex) => (
          <div
            key={benefitIndex}
            className="flex items-start text-sm text-[rgba(55,50,47,0.60)] transition-all duration-500 group-hover:text-[rgba(55,50,47,0.70)] group-hover:translate-x-0.5"
            style={{ transitionDelay: `${benefitIndex * 50}ms` }}
          >
            <div className="w-4 h-4 mt-0.5 mr-3 flex-shrink-0 flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-500 group-hover:scale-110">
                <path
                  d="M10 3L4.5 8.5L2 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-colors duration-500"
                />
              </svg>
            </div>
            {benefit}
          </div>
        ))}
      </div>
    </SpotlightCard>
  )
}

export default function FeaturesPage() {
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false)
  
  const features = [
    {
      number: "01",
      icon: <BookOpen className="w-6 h-6" />,
      iconColor: "rgba(59, 130, 246, 0.4)", // Blue
      title: "Guided Learning Experience",
      description: "IQRA provides a structured path that adapts to each learner's pace. Whether you're a beginner or advanced, every lesson is designed to build steadily on the previous one—no more guessing what to learn next.",
      benefits: [
        "Smart lesson sequencing",
        "Clear objectives for every step",
        "Instant feedback to keep you progressing"
      ]
    },
    {
      number: "02",
      icon: <Activity className="w-6 h-6" />,
      iconColor: "rgba(168, 85, 247, 0.4)", // Purple
      title: "Interactive Practice Tools",
      description: "Learning is most effective when it's active. IQRA includes built-in interactive tools that make practice engaging and meaningful.",
      benefits: [
        "Voice and text interaction",
        "Tracing, matching, and comprehension activities",
        "Real-time progress tracking with instant corrections"
      ]
    },
    {
      number: "03",
      icon: <BarChart3 className="w-6 h-6" />,
      iconColor: "rgba(34, 197, 94, 0.4)", // Green
      title: "Progress Dashboard",
      description: "Stay motivated with a visual dashboard that tracks learning milestones, streaks, and skill mastery over time.",
      benefits: [
        "Personal learning timeline",
        "Streak counter and activity log",
        "Skill-by-skill performance insights"
      ]
    },
    {
      number: "04",
      icon: <Eye className="w-6 h-6" />,
      iconColor: "rgba(251, 146, 60, 0.4)", // Orange
      title: "Smart Monitoring for Parents & Educators",
      description: "IQRA isn't just for learners. Parents and teachers get a dedicated view to monitor progress, engagement, and mastery in real time.",
      benefits: [
        "Transparent progress reports",
        "Alerts for missed sessions or milestones",
        "Multi-student management from one dashboard"
      ]
    },
    {
      number: "05",
      icon: <Brain className="w-6 h-6" />,
      iconColor: "rgba(236, 72, 153, 0.4)", // Pink
      title: "Adaptive Feedback Engine",
      description: "IQRA uses intelligent feedback to personalize each session. Instead of generic corrections, learners receive clear, meaningful guidance tailored to their performance.",
      benefits: [
        "Personalized prompts and hints",
        "Error detection and adaptive repetition",
        "Encouraging, human-like feedback tone"
      ]
    },
    {
      number: "06",
      icon: <Smartphone className="w-6 h-6" />,
      iconColor: "rgba(14, 165, 233, 0.4)", // Sky blue
      title: "Anytime, Anywhere Access",
      description: "IQRA works seamlessly across devices—phone, tablet, or desktop—so learning can happen wherever it fits best.",
      benefits: [
        "Clean, minimalist interface",
        "Works offline for uninterrupted learning",
        "Accessible from any modern browser or app"
      ]
    },
    {
      number: "07",
      icon: <Shield className="w-6 h-6" />,
      iconColor: "rgba(220, 38, 38, 0.4)", // Red
      title: "Safe & Secure Learning Environment",
      description: "Privacy and safety are built into the core of IQRA. All sessions are secure, and progress data stays private.",
      benefits: [
        "Encrypted user data",
        "Verified educator access only",
        "No ads, no distractions"
      ]
    },
    {
      number: "08",
      icon: <Target className="w-6 h-6" />,
      iconColor: "rgba(99, 102, 241, 0.4)", // Indigo
      title: "Built for Depth, Not Distraction",
      description: "IQRA focuses on deep, meaningful learning—not superficial engagement. Every feature is designed to keep attention on progress and mastery.",
      benefits: [
        "Minimalist, distraction-free design",
        "High-quality lesson content",
        "Thoughtful pacing and flow"
      ]
    }
  ]

  return (
    <div className="w-full min-h-screen relative overflow-x-hidden flex flex-col justify-start items-center bg-white">
      <div className="relative flex flex-col justify-start items-center w-full">
        {/* Main container with proper margins - matches main page */}
        <div className="w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] lg:w-[1060px] relative flex flex-col justify-start items-start min-h-screen">

          <div className="self-stretch pt-[9px] overflow-hidden flex flex-col justify-center items-center gap-4 sm:gap-6 md:gap-8 lg:gap-[66px] relative z-10">
            {/* Navigation - matches main page exactly */}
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
                    <div className="flex flex-col justify-center text-xs md:text-[13px] font-medium leading-[14px] font-sans text-[#37322F]">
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

            {/* Hero Section - matches main page styling */}
            <div className="pt-16 sm:pt-20 md:pt-24 lg:pt-[216px] pb-8 sm:pb-12 md:pb-16 flex flex-col justify-start items-center px-2 sm:px-4 md:px-8 lg:px-0 w-full sm:pl-0 sm:pr-0 pl-0 pr-0">
              <div className="w-full max-w-[937px] lg:w-[937px] flex flex-col justify-center items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                <div className="self-stretch rounded-[3px] flex flex-col justify-center items-center gap-4 sm:gap-5 md:gap-6 lg:gap-8">
                  <div className="w-full max-w-[748.71px] lg:w-[748.71px] text-center flex justify-center flex-col text-[24px] xs:text-[28px] sm:text-[36px] md:text-[52px] lg:text-[80px] font-normal leading-[1.1] sm:leading-[1.15] md:leading-[1.2] lg:leading-24 font-serif px-2 sm:px-4 md:px-0 text-[#37322F]">
                    How IQRA Works
                  </div>
                  <div className="w-full max-w-[506.08px] lg:w-[506.08px] text-center flex justify-center flex-col sm:text-lg md:text-xl leading-[1.4] sm:leading-[1.45] md:leading-[1.5] lg:leading-7 font-sans px-2 sm:px-4 md:px-0 lg:text-lg font-medium text-sm text-[rgba(55,50,47,0.80)]">
                    Discover the intelligent tools that bring structure and insight to sacred learning.
                  </div>
                </div>
              </div>

              <div className="w-full max-w-[497px] lg:w-[497px] flex flex-col justify-center items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12 relative z-10 mt-6 sm:mt-8 md:mt-10 lg:mt-12">
                <div className="backdrop-blur-[8.25px] flex justify-start items-center gap-4">
                  <div className="h-10 sm:h-11 md:h-12 px-6 sm:px-8 md:px-10 lg:px-12 py-2 sm:py-[6px] relative overflow-hidden rounded-full flex justify-center items-center transition-all duration-300 bg-[#37322F] shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.08)_inset] hover:bg-[#2A2520] hover:scale-105">
                    <div className="w-20 sm:w-24 md:w-28 lg:w-44 h-[41px] absolute left-0 top-[-0.5px] mix-blend-multiply transition-all duration-300 bg-gradient-to-b from-[rgba(255,255,255,0)] to-[rgba(0,0,0,0.10)]"></div>
                    <div className="flex flex-col justify-center text-sm sm:text-base md:text-[15px] font-medium leading-5 font-sans transition-colors duration-300 text-white">
                      Start for free
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Features Section */}
            <div className="w-full  flex flex-col justify-center items-center">
              {/* Header Section */}
              <div className="self-stretch px-4 sm:px-6 md:px-24 py-12 sm:py-16  flex justify-center items-center gap-6">
                <div className="w-full max-w-[586px] px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
                  <div className="w-full max-w-[472.55px] text-center flex justify-center flex-col text-xl sm:text-2xl md:text-3xl lg:text-5xl font-normal leading-tight md:leading-[60px] font-serif tracking-tight text-[#49423D]">
                    The New Standard for Sacred Education
                  </div>
                  <div className="self-stretch text-center text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans text-[#605A57]">
                    Intelligent, structured, and built for lasting impact.
                  </div>
                </div>
              </div>

              {/* Features Grid */}
              <div className="self-stretch  flex justify-center items-start border-t">
                <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                  {/* Left decorative pattern */}
                  <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                    {Array.from({ length: 300 }).map((_, i) => (
                      <div
                        key={i}
                        className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                      />
                    ))}
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-0 border-l border-r ">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className={`
                        ${index % 2 === 0 ? "md:border-r md:border-r-[0.5px]" : "md:border-l md:border-l-[0.5px]"}
                        ${index < features.length - 2 ? "border-b border-b-[0.5px]" : ""}
                        border-[#E3E2E1]
                      `}
                    >
                      <FeatureCard
                        number={feature.number}
                        icon={feature.icon}
                        iconColor={feature.iconColor}
                        title={feature.title}
                        description={feature.description}
                        benefits={feature.benefits}
                      />
                    </div>
                  ))}
                </div>

                <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                  {/* Right decorative pattern */}
                  <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                    {Array.from({ length: 300 }).map((_, i) => (
                      <div
                        key={i}
                        className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="w-full  flex flex-col justify-center items-center">
              <div className="self-stretch px-4 sm:px-6 md:px-24 py-12 sm:py-16 flex justify-center items-center gap-6">
                <div className="w-full max-w-[586px] px-4 sm:px-6 py-4 sm:py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4 shadow-none">
                  <div className="w-full max-w-[472.55px] text-center flex justify-center flex-col text-xl sm:text-2xl md:text-3xl lg:text-5xl font-normal leading-tight md:leading-[60px] font-serif tracking-tight text-[#49423D]">
                    Ready to experience IQRA?
                  </div>
                  <div className="self-stretch text-center text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans text-[#605A57]">
                    Join families who are transforming their sacred learning journey
                    <br className="hidden sm:block" />
                    with intelligent, structured, and engaging education.
                  </div>
                  <div className="w-full flex flex-col justify-center items-center gap-4 relative z-10 mt-4 sm:mt-6">
                    <div className="backdrop-blur-[8.25px] flex justify-start items-center gap-3 sm:gap-4">
                      <div className="h-10 sm:h-11 md:h-12 px-6 sm:px-8 md:px-10 lg:px-12 py-2 sm:py-[6px] relative overflow-hidden rounded-full flex justify-center items-center transition-all duration-300 bg-[#37322F] shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.08)_inset] hover:bg-[#2A2520] cursor-pointer">
                        <div className="w-20 sm:w-24 md:w-28 lg:w-44 h-[41px] absolute left-0 top-[-0.5px] mix-blend-multiply transition-all duration-300 bg-gradient-to-b from-[rgba(255,255,255,0)] to-[rgba(0,0,0,0.10)]"></div>
                        <div className="flex flex-col justify-center text-sm sm:text-base md:text-[15px] font-medium leading-5 font-sans transition-colors duration-300 text-white">
                          Start for free
                        </div>
                      </div>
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
        isDarkMode={false}
      />
    </div>
  )
}