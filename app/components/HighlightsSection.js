"use client";
import { useState, useEffect, useRef } from "react";

export default function HighlightsSection() {
  const [counts, setCounts] = useState({
    years: 0,
    marine: 0,
    engineering: 0,
    manpower: 0,
    building1: 0,
    building2: 0
  });
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    { key: 'years', target: 15, label: 'Years Of Continuous Operations' },
    { key: 'marine', target: 6, label: 'Marine Operations Delivered' },
    { key: 'engineering', target: 50, label: 'Engineering Design Delivered' },
    { key: 'manpower', target: 60, label: 'Human Resource Arthe Manpower Of Us' },
    { key: 'building1', target: 12, label: 'Building Operations Delivered' },
    { key: 'building2', target: 12, label: 'Building Operations Delivered' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          
          // Animate all counters
          stats.forEach(stat => {
            let currentCount = 0;
            const targetCount = stat.target;
            const duration = 2000; // 2 seconds
            const increment = targetCount / (duration / 50); // Update every 50ms

            const timer = setInterval(() => {
              currentCount += increment;
              if (currentCount >= targetCount) {
                setCounts(prev => ({ ...prev, [stat.key]: targetCount }));
                clearInterval(timer);
              } else {
                setCounts(prev => ({ ...prev, [stat.key]: Math.floor(currentCount) }));
              }
            }, 50);
          });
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
      <div className="px-4 md:px-[120px]">
        
        {/* Background Architectural Drawing */}
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10">
          <div className="w-full h-full bg-gradient-to-l from-gray-200 to-transparent"></div>
        </div>

        <div className="mb-12 md:mb-16">
          <h1 className="text-sm md:text-base font-medium text-[#6F6F6F] mb-4">
            <span className="text-[#E1961C]">+</span> Our Highlights
          </h1>
          <h2 className="text-[20px] md:text-[36px] lg:text-[40px] font-[600px] text-[#031429] leading-tight">
            Kayak Is Now In{" "}
            <span className="text-[#E1961C]">Saudi Arabia</span>
          </h2>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 relative z-10">
          {stats.map((stat, index) => (
            <div 
              key={stat.key}
              className="bg-white rounded-lg shadow-lg md:px-[25px] px-4 md:p-6 md:py-[90px] py-6 border border-gray-100 hover:shadow-xl hover:border-b-[#E1961C] hover:border-b-2 transition-all duration-300"
            >
              <div className="text-center">
                <div className="text-[24px] md:text-[28px] lg:text-[32px] font-bold text-[#031429] mb-2">
                  {counts[stat.key]}+
                </div>
                <div className="text-[12px] md:text-[14px] text-[#5E5E5E] leading-relaxed">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
