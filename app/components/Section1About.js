"use client";
import { useState, useEffect, useRef } from "react";

export default function Section1About() {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          
          // Animate counter from 0 to 12
          let currentCount = 0;
          const targetCount = 12;
          const duration = 2000; // 2 seconds
          const increment = targetCount / (duration / 50); // Update every 50ms

          const timer = setInterval(() => {
            currentCount += increment;
            if (currentCount >= targetCount) {
              setCount(targetCount);
              clearInterval(timer);
            } else {
              setCount(Math.floor(currentCount));
            }
          }, 50);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="bg-white py-16 md:py-24 relative overflow-hidden">
      <div className="px-4 md:px-[120px] max-w-7xl mx-auto">
        
        {/* Background Architectural Graphic */}
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10">
          <div className="w-full h-full bg-gradient-to-l from-gray-200 to-transparent"></div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
          
          {/* Left Section - Text Content */}
          <div className="space-y-6 lg:space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-sm md:text-base font-medium text-[#6F6F6F] mb-4">
                <span className="text-[#E1961C]">+</span> About us
              </h1>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h2 className="text-[24px] md:text-[36px] lg:text-[48px] font-[600px] text-[#031429] leading-tight">
                We Are More Than{" "}
                <span className="text-[#E1961C]">{count}</span>{" "}
                <span className="text-[#E1961C]">Years</span> On The Market
              </h2>
              
              {/* Subtitle */}
              <h3 className="text-[18px] md:text-[20px] lg:text-[24px] font-[600px] text-[#031429] leading-tight">
                Proud of Our Reliability and Outstanding Reputation
              </h3>
            </div>

            {/* Body Text */}
            <div className="space-y-6">
              <p className="text-[14px] md:text-[16px] lg:text-[18px] text-[#5E5E5E] leading-relaxed">
                We are a leading marine and concrete construction company with 12+ years of expertise, 
                delivering high-quality projects from ports and harbors to coastal protection and 
                specialized concrete structures, all to the highest international standards.
              </p>
              
              <p className="text-[14px] md:text-[16px] lg:text-[18px] text-[#5E5E5E] leading-relaxed">
                Our trustworthy practices, streamlined processes, and substantial performance capacity 
                ensure Basalt always delivers on every promise with precision and efficiency.
              </p>
            </div>
          </div>

          {/* Right Section - Background Graphic Placeholder */}
          <div className="hidden lg:block">
            {/* This space is reserved for the background architectural graphic */}
          </div>
        </div>
      </div>
    </section>
  );
}
