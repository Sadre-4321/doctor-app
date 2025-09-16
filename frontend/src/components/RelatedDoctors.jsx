import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const RelatedDoctors = ({speciality,docId}) => {

    const { doctors } = useContext(AppContext); 
    const [relatedDoctors, setRelatedDoctors] = useState([]);
    const navigate = useNavigate();

    // here we  use the useeffect 
    useEffect(()=>{
        if(doctors.length > 0 && speciality){
            const doctorsData = doctors.filter((doc)=>doc.speciality === speciality && doc._id !== docId);
            setRelatedDoctors(doctorsData);
        }

    },[docId, speciality, doctors]);



  return (
    <div className='flex flex-col items-center gap-2 my-16 text-gray-900 md:mx-10'>
        <h1 className=' text-2xl font-medium'>Top specialist Doctors to Book</h1>
        <p className='sm:w-1/2 text-center text-sm'>Simply browse through our extensive list of trusted doctors,</p>
        <div className='w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0 sm:w-50% '>
          {relatedDoctors.slice(0, 5).map((doctor, index) => (
            <div onClick={() => {navigate(`/Appointment/${doctor._id}`);scrollTo(0,0)}} className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500 ' key={index} >
              <img className='bg-blue-50' src={doctor.image} alt="" />
              <div className='p-4'>
                <div className='flex items-center gap-2 text-sm text-center text-green-500'>
                  <p className='w-1 h-1 rounded-full bg-green-500'></p> <p>Available</p>
                </div>
                <p className='text-gray-900 text-[14px] font-medium text-align'>{doctor.name}</p>
                <p className='text-gray-500 text-[10px]'>{doctor.speciality}</p>
              </div>

            </div>
          ))}
            
        </div>
        <button onClick={() => {navigate('/doctor'); scrollTo(0, 0)}} className='bg-blue-100 text-gray-600 px-8 py-2 rounded-full mt-10 hover:bg-blue-400'>more</button>

    </div>
  )
}

export default RelatedDoctors
