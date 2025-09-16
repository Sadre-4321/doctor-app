import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div>
      <div className='text-center text-1xl pt-3 text-gray-500'>
        <p>CONTACT <span className='text-gray-700 font-semibold'>Us</span></p>
      </div>

      <div className='my-6 flex flex-col justify-center md:flex-row gap-[2px] mb-28 tex-sm'>
        <img className='px-28 w-full md:max-w-[500px]' src={assets.contact_image} alt="" />
        <div className='flex flex-col justify-center items-start gap-6 text-gray-600 text-[12px]  sm:px-0 text-center '>
          <p className='font-semibold text-lg text-gray-600'>OUR OFFICE</p>
          <p className='text-gray-500'>00000 Willms Station <br /> Suite 000, Washington, USA</p>
          <p className='text-gray-500'>Tel: (000) 000-0000 <br />Email: greatstackdev@gmail.com</p>
          <p className='text-lg font-semibold text-gray-600'>CAREERS AT PRESCRIPTO</p>
          <p className='text-gray-500'>Learn more about our teams and job openings.</p>
          <button className='border border-black px-5 py-2 text-sm hover:bg-black hover:text-white transition-all duration-500 '>Explore Jobs</button>
        </div>
      </div>
      
    </div>
  )
}

export default Contact
