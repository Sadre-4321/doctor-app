import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='w-full bg-white  px-4 md:px-10 lg:px-20'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-6 text-sm'> 
        {/* Left section */}
        <div className=''>
          <img className='mb-5 w-28' src={assets.logo} alt="doctor logo" />
          <p className='w-full md:w-1/2 text-gray-500 text-[0.65rem] leading-[1.3] tracking-wide mt-3'>
            Our platform connects you with 100+ verified, experienced medical professionals. All doctors are licensed practitioners with minimum 5 years of clinical experience, rigorously vetted for qualifications and expertise. We maintain strict patient confidentiality as per HIPAA guidelines. Your health is in trusted hands.
          </p>
        </div>

        {/* Center section */}
        <div>
          <p className='text-1xl font-medium mb-3'>COMPANY</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Right section */}
        <div>
          <p className='text-1xl font-medium mb-3'>Get in Touch</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <a href=""><li>+91 7366056048</li></a>
            <li>akibk3833@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr className="border-gray-300  my-4 " />
      <div className='text-center text-xs text-gray-500'>
        here you connect with top doctor@2023. All rights reserved.
      </div>
    </div>
  )
}

export default Footer