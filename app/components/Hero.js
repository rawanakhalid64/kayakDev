import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-white  flex ">
      <div className=" px-4 md:px-[120px] h-full w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center h-full">
          
         
          <div className="md:space-y-[16px] mt-10">
            
            <div className="space-y-2">
              <h1 className="text-4xl md:text-[64px] font-light text-transparent xl:whitespace-nowrap [text-stroke:1px_#031429] [-webkit-text-stroke:1px_#031429]">
                Where
              </h1>
              <h2 className="text-4xl md:text-[64px] mb-[16px] font-[500px] text-[#031429] ">
                Engineering Meets Excellence
              </h2>
            </div>
      
            <div className="flex items-center md:mb-[72px] mb-[32px]  space-x-[24px]">
              <div className="w-1 h-16 bg-[#FF9900] mt-2"></div>
              <p className="md:text-[24px] text-[16px] text-black leading-relaxed">
                Experts in Marine Structures and Concrete Engineering
              </p>
            </div>
     
            <Link 
              href="#contact" 
              className="inline-flex items-center space-x-3 bg-[#042E60] text-white px-8 py-4 rounded-[4px] hover:bg-[#E1961C] hover:rounded-tl-[24px] hover:rounded-br-[24px] hover:rounded-tr-none hover:rounded-bl-none transition-all duration-300 w-fit transform hover:scale-105"
            >
              <span className="md:text-[24px] text-[16px] font-medium">Contact Us</span>
              <Image
                src="/icons/arrow.svg"
                alt="Arrow"
                width={24}
                height={24}
                className="w-5 h-5 bg-white rounded"
              />
            </Link>
          </div>
          
          {/* Right Section - Image */}
          <div className="relative flex justify-center lg:justify-start h-full">
            <div className="relative w-full  lg:h-full">
             
              <Image
                src="/images/hero-new.png"
                alt="Engineering Excellence"
                width={800}
                height={1000}
                className="w-full h-full object-cover "
                priority
              />
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
