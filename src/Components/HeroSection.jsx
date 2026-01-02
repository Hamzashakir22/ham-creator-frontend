import React from 'react';
import mainPic from "../assets/Winter-Collection.jpg";

const HeroSection = () => {
  return (
    <div className='flex flex-col sm:flex-row border border-gray-400'>
      
      {/* Hero Left Side: Text Content */}
      <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0'>
        <div className='text-[#414141]'>
          
          {/* Top Decorative Line & Label */}
          <div className='flex items-center gap-2'>
            <p className='w-8 md:w-11 h-0.5 bg-[#414141]'></p>
            <p className='font-medium text-sm md:text-base tracking-widest'>OUR BESTSELLERS</p>
          </div>

          <h1 className='prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed ' id='prata-regular'>
            Latest Arrivals
          </h1>

          {/* Bottom Action Label & Line */}
          <div className='flex items-center gap-2'>
            <p className='font-semibold text-sm md:text-base cursor-pointer hover:underline underline-offset-4'>
              SHOP NOW
            </p>
            <p className='w-8 md:w-11 h-0.5 bg-[#414141]'></p>
          </div>
          
        </div>
      </div>

      {/* Hero Right Side: Image */}
      <div className='w-full sm:w-1/2'>
        <img 
          src={mainPic} 
          className='w-full h-auto object-cover' 
          alt="Elegant woman in winter coat" 
        />
      </div>

    </div>
  );
};

export default HeroSection;