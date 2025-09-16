import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom';

const Banner = () => {
     // here we use the navigation to the appointment page when the user clicks on the create account button
    const navigate = useNavigate()
  return (
   
    <div className='flex bg-primary rounded-lg px-10 py-0 sm:px-10 md:px-14 lg:px-8 my-20 md:mx-10 w-1/1 justify-between '>
        {/* left side  */}
        <div className='flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5 max-w-[500px] '>
            <p className='text-xl font-semibold sm:text-3xl md:text-2xl lg:text-3xl text-white '>Book Appointment</p>
            <p className='text-xl font-semibold sm:text-3xl md:text-2xl lg:text-3xl text-white'>With 100+ Trusted Doctors</p>
            <button onClick={() => {navigate('/login'); scrollTo(0,0)}} className='mt-10 bg-white text-primary font-semibold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transition duration-200 '>Create account</button>
        </div>
        
        {/* right side */}
        <div className='hidden md:block md:w-1/2 lg:w-[370px] relative'>
            <img className='w-full absolute bottom-0 right-0 max-w-md cursor-pointer' src={assets.appointment_img} alt="" />
        </div>
    </div>
  )
}

export default Banner