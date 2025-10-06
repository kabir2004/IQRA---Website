"use client"

import { useState } from "react"

export default function PricingSection({ isDarkMode = false }: { isDarkMode?: boolean }) {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annually">("annually")

  const pricing = {
    starter: {
      monthly: 0,
      annually: 0,
    },
    professional: {
      monthly: 20,
      annually: 16, // 20% discount for annual
    },
    enterprise: {
      monthly: 200,
      annually: 160, // 20% discount for annual
    },
  }

  return (
    <div className="w-full flex flex-col justify-center items-center gap-2">
      {/* Header Section */}
      <div className={`self-stretch px-6 md:px-24 py-12 md:py-16 border-b transition-colors duration-300 ${
        isDarkMode ? 'border-transparent' : 'border-[rgba(55,50,47,0.12)]'
      } flex justify-center items-center gap-6`}>
        <div className="w-full max-w-[586px] px-6 py-5 shadow-[0px_2px_4px_rgba(50,45,43,0.06)] overflow-hidden rounded-lg flex flex-col justify-start items-center gap-4 shadow-none">
          {/* Title */}
          <div className={`self-stretch text-center flex justify-center flex-col text-3xl md:text-5xl font-normal leading-tight md:leading-[60px] font-serif tracking-tight transition-colors duration-300 ${
            isDarkMode ? 'text-white' : 'text-[#49423D]'
          }`}>
            Choose the right plan for your learning journey
          </div>

          {/* Description */}
          <div className={`self-stretch text-center text-base font-normal leading-7 font-sans transition-colors duration-300 ${
            isDarkMode ? 'text-gray-300' : 'text-[#605A57]'
          }`}>
            Flexible options for families, tutors, and institutions. Start free and upgrade as your needs grow.
          </div>
        </div>
      </div>

      {/* Billing Toggle Section */}
      <div className="self-stretch px-6 md:px-16 py-9 relative flex justify-center items-center gap-4">
        {/* Horizontal line */}
        <div className={`w-full max-w-[1060px] h-0 absolute left-1/2 transform -translate-x-1/2 top-[63px] border-t transition-colors duration-300 ${
          isDarkMode ? 'border-transparent' : 'border-[rgba(55,50,47,0.12)]'
        } z-0`}></div>

        {/* Toggle Container */}
        <div className={`p-3 relative border backdrop-blur-[44px] backdrop-saturate-150 backdrop-brightness-110 flex justify-center items-center rounded-lg z-20 before:absolute before:inset-0 before:rounded-lg before:-z-10 transition-colors duration-300 ${
          isDarkMode
            ? 'bg-[rgba(255,255,255,0.05)] border-transparent before:bg-gray-800 before:opacity-60'
            : 'bg-[rgba(55,50,47,0.03)] border-[rgba(55,50,47,0.02)] before:bg-white before:opacity-60'
        }`}>
          <div className={`p-[2px] rounded-[99px] border-[0.5px] flex justify-center items-center gap-[2px] relative transition-colors duration-300 ${
            isDarkMode
              ? 'bg-[rgba(255,255,255,0.10)] shadow-[0px_1px_0px_rgba(255,255,255,0.1)] border-transparent'
              : 'bg-[rgba(55,50,47,0.10)] shadow-[0px_1px_0px_white] border-[rgba(55,50,47,0.08)]'
          }`}>
            <div
              className={`absolute top-[2px] w-[calc(50%-1px)] h-[calc(100%-4px)] shadow-[0px_2px_4px_rgba(0,0,0,0.08)] rounded-[99px] transition-all duration-300 ease-in-out ${
                billingPeriod === "annually" ? "left-[2px]" : "right-[2px]"
              } ${isDarkMode ? 'bg-gray-700' : 'bg-white'}`}
            />

            <button
              onClick={() => setBillingPeriod("annually")}
              className="px-4 py-1 rounded-[99px] flex justify-center items-center gap-2 transition-colors duration-300 relative z-10 flex-1"
            >
              <div
                className={`text-[13px] font-medium leading-5 font-sans transition-colors duration-300 ${
                  billingPeriod === "annually" 
                    ? (isDarkMode ? 'text-black' : 'text-[#37322F]') 
                    : (isDarkMode ? 'text-gray-200' : 'text-[#6B7280]')
                }`}
              >
                Annually
              </div>
            </button>

            <button
              onClick={() => setBillingPeriod("monthly")}
              className="px-4 py-1 rounded-[99px] flex justify-center items-center gap-2 transition-colors duration-300 relative z-10 flex-1"
            >
              <div
                className={`text-[13px] font-medium leading-5 font-sans transition-colors duration-300 ${
                  billingPeriod === "monthly" 
                    ? (isDarkMode ? 'text-black' : 'text-[#37322F]') 
                    : (isDarkMode ? 'text-gray-200' : 'text-[#6B7280]')
                }`}
              >
                Monthly
              </div>
            </button>
          </div>

          {/* Decorative dots */}
          <div className={`w-[3px] h-[3px] absolute left-[5px] top-[5.25px] rounded-[99px] shadow-[0px_0px_0.5px_rgba(0,0,0,0.12)] transition-colors duration-300 ${
            isDarkMode ? 'bg-[rgba(255,255,255,0.15)]' : 'bg-[rgba(55,50,47,0.10)]'
          }`}></div>
          <div className={`w-[3px] h-[3px] absolute right-[5px] top-[5.25px] rounded-[99px] shadow-[0px_0px_0.5px_rgba(0,0,0,0.12)] transition-colors duration-300 ${
            isDarkMode ? 'bg-[rgba(255,255,255,0.15)]' : 'bg-[rgba(55,50,47,0.10)]'
          }`}></div>
          <div className={`w-[3px] h-[3px] absolute left-[5px] bottom-[5.25px] rounded-[99px] shadow-[0px_0px_0.5px_rgba(0,0,0,0.12)] transition-colors duration-300 ${
            isDarkMode ? 'bg-[rgba(255,255,255,0.15)]' : 'bg-[rgba(55,50,47,0.10)]'
          }`}></div>
          <div className={`w-[3px] h-[3px] absolute right-[5px] bottom-[5.25px] rounded-[99px] shadow-[0px_0px_0.5px_rgba(0,0,0,0.12)] transition-colors duration-300 ${
            isDarkMode ? 'bg-[rgba(255,255,255,0.15)]' : 'bg-[rgba(55,50,47,0.10)]'
          }`}></div>
        </div>
      </div>

      {/* Pricing Cards Section */}
      <div className={`self-stretch border-b border-t transition-colors duration-300 ${
        isDarkMode ? 'border-transparent' : 'border-[rgba(55,50,47,0.12)]'
      } flex justify-center items-center`}>
        <div className="flex justify-center items-start w-full">
          {/* Left Decorative Pattern */}
          <div className="w-12 self-stretch relative overflow-hidden hidden md:block">
            <div className="w-[162px] left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
              {Array.from({ length: 200 }).map((_, i) => (
                <div
                  key={i}
                  className="self-stretch h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                ></div>
              ))}
            </div>
          </div>

          {/* Pricing Cards Container */}
          <div className="flex-1 flex flex-col md:flex-row justify-center items-center gap-6 py-12 md:py-0">
            {/* Starter Plan */}
            <div className={`flex-1 max-w-full md:max-w-none self-stretch px-6 py-5 border overflow-hidden flex flex-col justify-start items-start gap-12 transition-colors duration-300 ${
              isDarkMode ? 'border-transparent bg-gray-800/30' : 'border-[#E0DEDB] bg-[rgba(255,255,255,0)]'
            }`}>
              {/* Plan Header */}
              <div className="self-stretch flex flex-col justify-start items-center gap-9">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className={`text-lg font-medium leading-7 font-sans transition-colors duration-300 ${
                    isDarkMode ? 'text-white' : 'text-[rgba(55,50,47,0.90)]'
                  }`}>Starter</div>
                  <div className={`w-full max-w-[242px] text-sm font-normal leading-5 font-sans transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-300' : 'text-[rgba(41,37,35,0.70)]'
                  }`}>
                    Perfect for individual learners and families beginning their journey.
                  </div>
                </div>

                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="flex flex-col justify-start items-start gap-1">
                    <div className={`relative h-[60px] flex items-center text-5xl font-medium leading-[60px] font-serif transition-colors duration-300 ${
                      isDarkMode ? 'text-white' : 'text-[#37322F]'
                    }`}>
                      <span className="invisible">${pricing.starter[billingPeriod]}</span>
                      <span
                        className={`absolute inset-0 flex items-center transition-all duration-500 ${
                          isDarkMode ? 'text-white' : 'text-[#37322F]'
                        }`}
                        style={{
                          opacity: billingPeriod === "annually" ? 1 : 0,
                          transform: `scale(${billingPeriod === "annually" ? 1 : 0.8})`,
                          filter: `blur(${billingPeriod === "annually" ? 0 : 4}px)`,
                        }}
                        aria-hidden={billingPeriod !== "annually"}
                      >
                        ${pricing.starter.annually}
                      </span>
                      <span
                        className={`absolute inset-0 flex items-center transition-all duration-500 ${
                          isDarkMode ? 'text-white' : 'text-[#37322F]'
                        }`}
                        style={{
                          opacity: billingPeriod === "monthly" ? 1 : 0,
                          transform: `scale(${billingPeriod === "monthly" ? 1 : 0.8})`,
                          filter: `blur(${billingPeriod === "monthly" ? 0 : 4}px)`,
                        }}
                        aria-hidden={billingPeriod !== "monthly"}
                      >
                        ${pricing.starter.monthly}
                      </span>
                    </div>
                    <div className={`text-sm font-medium font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#847971]'
                    }`}>
                      per {billingPeriod === "monthly" ? "month" : "year"}, per user.
                    </div>
                  </div>
                </div>

                <div className={`self-stretch px-4 py-[10px] relative shadow-[0px_2px_4px_rgba(55,50,47,0.12)] overflow-hidden rounded-[99px] flex justify-center items-center transition-colors duration-300 ${
                  isDarkMode ? 'bg-white' : 'bg-[#37322F]'
                }`}>
                  <div className="w-full h-[41px] absolute left-0 top-[-0.5px] bg-gradient-to-b from-[rgba(255,255,255,0.20)] to-[rgba(0,0,0,0.10)] mix-blend-multiply"></div>
                  <div className={`max-w-[108px] flex justify-center flex-col text-[13px] font-medium leading-5 font-sans transition-colors duration-300 ${
                    isDarkMode ? 'text-black' : 'text-[#FBFAF9]'
                  }`}>
                    Start for free
                  </div>
                </div>
              </div>

              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                {[
                  "Up to 3 active learning paths",
                  "Basic analytics",
                  "Progress tracking dashboard",
                  "Community support",
                ].map((feature, index) => (
                  <div key={index} className="self-stretch flex justify-start items-center gap-[13px]">
                    <div className="w-4 h-4 relative flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke={isDarkMode ? "#ffffff" : "#9CA3AF"}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className={`flex-1 text-[12.5px] font-normal leading-5 font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-200' : 'text-[rgba(55,50,47,0.80)]'
                    }`}>
                      {feature}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Plan (Featured) */}
            <div className={`flex-1 max-w-full md:max-w-none self-stretch px-6 py-5 border overflow-hidden flex flex-col justify-start items-start gap-12 transition-colors duration-300 ${
              isDarkMode ? 'bg-gray-700 border-transparent' : 'bg-[#37322F] border-[rgba(55,50,47,0.12)]'
            }`}>
              {/* Plan Header */}
              <div className="self-stretch flex flex-col justify-start items-center gap-9">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className={`text-lg font-medium leading-7 font-sans transition-colors duration-300 ${
                    isDarkMode ? 'text-white' : 'text-[#FBFAF9]'
                  }`}>Professional</div>
                  <div className={`w-full max-w-[242px] text-sm font-normal leading-5 font-sans transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-300' : 'text-[#B2AEA9]'
                  }`}>
                    For families and tutors who need advanced tools to manage structured learning.
                  </div>
                </div>

                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="flex flex-col justify-start items-start gap-1">
                    <div className={`relative h-[60px] flex items-center text-5xl font-medium leading-[60px] font-serif transition-colors duration-300 ${
                      isDarkMode ? 'text-white' : 'text-[#F0EFEE]'
                    }`}>
                      <span className="invisible">${pricing.professional[billingPeriod]}</span>
                      <span
                        className={`absolute inset-0 flex items-center transition-all duration-500 ${
                          isDarkMode ? 'text-white' : 'text-[#F0EFEE]'
                        }`}
                        style={{
                          opacity: billingPeriod === "annually" ? 1 : 0,
                          transform: `scale(${billingPeriod === "annually" ? 1 : 0.8})`,
                          filter: `blur(${billingPeriod === "annually" ? 0 : 4}px)`,
                        }}
                        aria-hidden={billingPeriod !== "annually"}
                      >
                        ${pricing.professional.annually}
                      </span>
                      <span
                        className={`absolute inset-0 flex items-center transition-all duration-500 ${
                          isDarkMode ? 'text-white' : 'text-[#F0EFEE]'
                        }`}
                        style={{
                          opacity: billingPeriod === "monthly" ? 1 : 0,
                          transform: `scale(${billingPeriod === "monthly" ? 1 : 0.8})`,
                          filter: `blur(${billingPeriod === "monthly" ? 0 : 4}px)`,
                        }}
                        aria-hidden={billingPeriod !== "monthly"}
                      >
                        ${pricing.professional.monthly}
                      </span>
                    </div>
                    <div className={`text-sm font-medium font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#D2C6BF]'
                    }`}>
                      per {billingPeriod === "monthly" ? "month" : "year"}, per user.
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <div className={`self-stretch px-4 py-[10px] relative shadow-[0px_2px_4px_rgba(55,50,47,0.12)] overflow-hidden rounded-[99px] flex justify-center items-center transition-colors duration-300 ${
                  isDarkMode ? 'bg-white' : 'bg-[#FBFAF9]'
                }`}>
                  <div className="w-full h-[41px] absolute left-0 top-[-0.5px] bg-gradient-to-b from-[rgba(255,255,255,0)] to-[rgba(0,0,0,0.10)] mix-blend-multiply"></div>
                  <div className={`max-w-[108px] flex justify-center flex-col text-[13px] font-medium leading-5 font-sans transition-colors duration-300 ${
                    isDarkMode ? 'text-black' : 'text-[#37322F]'
                  }`}>
                    Get started
                  </div>
                </div>
              </div>

              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                {[
                  "Unlimited learning paths",
                  "Advanced analytics and reports",
                  "Real-time collaboration",
                  "Custom templates",
                  "Priority support",
                ].map((feature, index) => (
                  <div key={index} className="self-stretch flex justify-start items-center gap-[13px]">
                    <div className="w-4 h-4 relative flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke={isDarkMode ? "#ffffff" : "#FF8000"}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className={`flex-1 text-[12.5px] font-normal leading-5 font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-200' : 'text-[#F0EFEE]'
                    }`}>{feature}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enterprise Plan */}
            <div className={`flex-1 max-w-full md:max-w-none self-stretch px-6 py-5 border overflow-hidden flex flex-col justify-start items-start gap-12 transition-colors duration-300 ${
              isDarkMode ? 'bg-gray-800/30 border-transparent' : 'bg-white border-[#E0DEDB]'
            }`}>
              {/* Plan Header */}
              <div className="self-stretch flex flex-col justify-start items-center gap-9">
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className={`text-lg font-medium leading-7 font-sans transition-colors duration-300 ${
                    isDarkMode ? 'text-white' : 'text-[rgba(55,50,47,0.90)]'
                  }`}>Institutional</div>
                  <div className={`w-full max-w-[242px] text-sm font-normal leading-5 font-sans transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-300' : 'text-[rgba(41,37,35,0.70)]'
                  }`}>
                    For schools, mosques, and organizations that want to scale sacred learning.
                  </div>
                </div>

                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="flex flex-col justify-start items-start gap-1">
                    <div className={`relative h-[60px] flex items-center text-5xl font-medium leading-[60px] font-serif transition-colors duration-300 ${
                      isDarkMode ? 'text-white' : 'text-[#37322F]'
                    }`}>
                      <span className="invisible">${pricing.enterprise[billingPeriod]}</span>
                      <span
                        className={`absolute inset-0 flex items-center transition-all duration-500 ${
                          isDarkMode ? 'text-white' : 'text-[#37322F]'
                        }`}
                        style={{
                          opacity: billingPeriod === "annually" ? 1 : 0,
                          transform: `scale(${billingPeriod === "annually" ? 1 : 0.8})`,
                          filter: `blur(${billingPeriod === "annually" ? 0 : 4}px)`,
                        }}
                        aria-hidden={billingPeriod !== "annually"}
                      >
                        ${pricing.enterprise.annually}
                      </span>
                      <span
                        className={`absolute inset-0 flex items-center transition-all duration-500 ${
                          isDarkMode ? 'text-white' : 'text-[#37322F]'
                        }`}
                        style={{
                          opacity: billingPeriod === "monthly" ? 1 : 0,
                          transform: `scale(${billingPeriod === "monthly" ? 1 : 0.8})`,
                          filter: `blur(${billingPeriod === "monthly" ? 0 : 4}px)`,
                        }}
                        aria-hidden={billingPeriod !== "monthly"}
                      >
                        ${pricing.enterprise.monthly}
                      </span>
                    </div>
                    <div className={`text-sm font-medium font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-300' : 'text-[#847971]'
                    }`}>
                      per {billingPeriod === "monthly" ? "month" : "year"}, per user.
                    </div>
                  </div>
                </div>

                <div className={`self-stretch px-4 py-[10px] relative shadow-[0px_2px_4px_rgba(55,50,47,0.12)] overflow-hidden rounded-[99px] flex justify-center items-center transition-colors duration-300 ${
                  isDarkMode ? 'bg-white' : 'bg-[#37322F]'
                }`}>
                  <div className="w-full h-[41px] absolute left-0 top-[-0.5px] bg-gradient-to-b from-[rgba(255,255,255,0.20)] to-[rgba(0,0,0,0.10)] mix-blend-multiply"></div>
                  <div className={`max-w-[108px] flex justify-center flex-col text-[13px] font-medium leading-5 font-sans transition-colors duration-300 ${
                    isDarkMode ? 'text-black' : 'text-[#FBFAF9]'
                  }`}>
                    Contact sales
                  </div>
                </div>
              </div>

              <div className="self-stretch flex flex-col justify-start items-start gap-2">
                {[
                  "All Professional features",
                  "Dedicated account manager",
                  "Onboarding support",
                  "SSO integration",
                  "White-label options",
                  "Administrative dashboards",
                ].map((feature, index) => (
                  <div key={index} className="self-stretch flex justify-start items-center gap-[13px]">
                    <div className="w-4 h-4 relative flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke={isDarkMode ? "#ffffff" : "#9CA3AF"}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className={`flex-1 text-[12.5px] font-normal leading-5 font-sans transition-colors duration-300 ${
                      isDarkMode ? 'text-gray-200' : 'text-[rgba(55,50,47,0.80)]'
                    }`}>
                      {feature}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Decorative Pattern */}
          <div className="w-12 self-stretch relative overflow-hidden hidden md:block">
            <div className="w-[162px] left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
              {Array.from({ length: 200 }).map((_, i) => (
                <div
                  key={i}
                  className="self-stretch h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
