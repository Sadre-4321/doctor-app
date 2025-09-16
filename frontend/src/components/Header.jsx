import React from 'react';
import { assets } from '../assets/assets';

const Header = () => {
  return (
    <div className='w-[80%] bg-primary rounded-lg mx-auto mt-1 mb-2 px-6 py-4 max-w-[1400px] h-[340px] flex items-center'>
      <div className='flex flex-col md:flex-row w-full h-full items-center justify-between'>
        {/* Left Side - Text Content */}
        <div className='md:w-1/2 h-full flex flex-col justify-center gap-2'>
          <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight'>
            Book Appointment <br />With Trusted Doctors
          </h1>
          
          <div className='flex items-center gap-2 mt-2 mb-3'>
            <img 
              src={assets.group_profiles} 
              alt="Trusted Doctors" 
              className='w-[70px] h-auto' 
            />
            <p className='text-white text-xs md:text-sm leading-snug'>
              Simply browse through our extensive list of trusted doctors,<br />
              schedule your appointment hassle-free.
            </p>
          </div>
          
          <a 
            href="#speciality" 
            className='flex items-center gap-2 bg-white text-primary px-3 py-1.5 rounded-full hover:bg-blue-400 hover:text-white transition-colors duration-300 text-xs md:text-sm font-medium w-fit'
          >
            Book Appointment 
            <img src={assets.arrow_icon} alt="Arrow" className='w-3 h-3 ' />
          </a>
        </div>

        {/* Right Side - Image */}
        <div className='md:w-1/2 h-full flex items-end justify-center'>
          <img 
            src={assets.header_img} 
            alt="Doctors video" 
            className='h-[90%] w-auto object-contain'
          />
        </div>
      </div>
    </div>
  );
};

export default Header;