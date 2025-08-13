"use client";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function AboutSection() {
  const [count, setCount] = useState(1);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          
          let currentCount = 1;
          const targetCount = 12;
          const duration = 2000; // 2 seconds
          const increment = (targetCount - currentCount) / (duration / 50); // Update every 50ms

          const timer = setInterval(() => {
            currentCount += increment;
            if (currentCount >= targetCount) {
              setCount(targetCount);
              clearInterval(timer);
            } else {
              setCount(Math.floor(currentCount));
            }
          }, 50);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.3 } // Trigger when 30% of section is visible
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
    <section ref={sectionRef} className="bg-white flex md:pt-[96px] md:pb-[120px] pb-[60px] pt-[48px] ">
      <div className="px-4 md:px-[120px] h-full w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 h-full">
          
          {/* Left Section - Image with Golden Border and Overlay */}
          <div className="relative flex justify-center lg:justify-end h-full">
            <div className="relative w-full lg:h-full">
             
              {/* Golden Border Container with Diagonal Cuts */}
              <div className="relative w-full h-full">
                <Image
                  src="/images/img-2.png"
                  alt="Engineering Team"
                  width={653}
                  height={1000}
                  className="w-full h-full object-cover"
                  priority
                />
                
                {/* Overlay Box */}
                <div className="absolute bottom-[100px] right-[20px] md:bottom-[150px] md:right-[40px] lg:bottom-[185px] lg:right-[65px] bg-white rounded-[12px] md:rounded-[16px] p-3 md:p-4 shadow-lg border-[1.5px] border-[#E1961C]">
                  <div className="text-center px-[30px] py-[12px] md:px-[50px] md:py-[16px] lg:px-[62px] lg:py-[16px]">
                    <div className="text-xl md:text-2xl font-bold text-black">{count}+</div>
                    <div className="text-xs md:text-sm text-gray-600">years of experience</div>
                  </div>
                </div>
              </div>
              
            </div>
          </div>

          {/* Right Section - Content */}
          <div className="flex flex-col justify-center mt-8 lg:mt-0 px-2 lg:px-0">
            
            {/* All titles in one div */}
            <div className="space-y-2 lg:space-y-4 mb-6 lg:mb-8">
              <h1 className="text-sm md:text-base font-medium text-[#6F6F6F]">
                <span className="text-[#E1961C]">+</span> About us
              </h1>
              <p className="text-[20px] sm:text-[24px] md:text-[36px] lg:text-[40px] font-[600px] text-[#031429] leading-tight">
                <span className="text-[#E1961C]">+12 Years</span> Of Excellence In
              </p>
              <h3 className="text-[20px] sm:text-[24px] md:text-[36px] lg:text-[40px] font-[600px] text-[#031429] leading-tight">
                Construction & Marine Engineering
              </h3>
            </div>
      
            <div className="space-y-4 lg:space-y-6 mb-6 lg:mb-8">
              <p className="text-[14px]  lg:text-[20px] font-[300px] text-[#5E5E5E] leading-relaxed">
                Kayak development is one of the leading construction companies in Egypt founded in 2013, providing a wide 
                array of top quality services and solutions in infrastructure, commercial, residential, and landscape projects.
              </p>
              <p className="text-[14px]  lg:text-[20px] font-[300px] text-[#5E5E5E] leading-relaxed">
                Kayak Developments has executed marine projects for government authorities, including the Shore Protection Authority and the Armed Forces Engineering Authority, as well as for private and foreign sectors.
              </p>
            </div>

            
            <div className="flex justify-end">
              <button className="inline-flex items-center cursor-pointer bg-[#042E60] text-white px-6 py-3 lg:px-8 lg:py-4 rounded-[4px] hover:bg-[#E1961C] hover:rounded-tl-[24px] hover:rounded-br-[24px] hover:rounded-tr-none hover:rounded-bl-none transition-all duration-300 w-fit transform hover:scale-105">
                <span className="text-[14px] sm:text-[16px] md:text-[20px] font-medium">More About Us</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
