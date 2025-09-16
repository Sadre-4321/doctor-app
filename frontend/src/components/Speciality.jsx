import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const Speciality = () => {
  return (
    <div className='max-w-4xl mx-auto px-2 py-8 text-gray-700' id='speciality'>
      <div className='text-center mb-2'>
        <h1 className='text-1xl font-medium mb-0.5'>Find by Speciality</h1>
        <p className='text-[10px]'>Simply browse through our extensive list of trusted doctors,<br />schedule your appointment hassle-free.</p>
      </div>
      
      <div className='flex sm:justify-center gap-6 pt-5 pb-2 overflow-scroll'>
        {specialityData.map((item, index) => (
          <Link onClick={() => window.scrollTo(0, 0)}
            to={`/Doctor/${item.speciality}`}
            key={index}
            className='flex flex-col items-center p-0 hover:-translate-y-2 transition-transform duration-300 ease-in-out'
          >
            <img 
              src={item.image} 
              alt={item.speciality} 
              className='w-12 h-15 object-contain mb-0'
            />
            <p className='text-center text-[10px] mt-0'>{item.speciality}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Speciality