import React, { use, useState } from 'react'
import { assets } from '../assets/assets'

const Profile = () => {

  const [userData,setUserData]=useState({
    name: "Akib Khan",
    Image:assets.profile_pic,
    email: "akibk3833@gmail.com",
    phone: "+91-7366056048",
    address:{
      Line1: "bettia west champaran",
      Line2: "Bus stand road near noori masjid",
      city: "Bettiah",
      state: "Bihar",
      zip: "845438"
    },
    gender:'Male',
    dob: "2003-07-07",
    age: 22,
    bloodGroup: "B+",
    medicalHistory: "No significant medical history",
    allergies: "None",
  })

  // state variable wit the name edit where user can edit thier personal informaiton
  const [edit, setEdit] = useState(true);
  return (
    <div className='max-w-lg flex flex-col gap-2 text-sm px-20'>

      <img className='w-36 rounded' src={userData.Image} alt="" />

      {
        edit
        ? <input className='bg-gray-50 text-3xl font-medium max-w-60 mt-4' type="text" value={userData.name} onChange={e=> setUserData(prev=>({...prev,name:e.target.value}))} />
        : <p className='text-3xl font-medium' text-neutral-800 mt-4>{userData.name}</p>
      }

      <hr className='bg-zinc-400 h-[1px border-none]' />
      <div>
        <p className='text-neutral-500 underline mt-3'>Contact Information</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 text-neutral-700'>
          <p className='font-medium'>Email id:</p>
          <p className='text-blue-500'>{userData.email}</p>
          <p className='font-medium'>Phone:</p>
          {
        edit
        ? <input className='bg-gray-100 max-w-52' type="text" value={userData.phone} onChange={e=> setUserData(prev=>({...prev,phone:e.target.value}))} />
        : <p className='text-blue-500'>{userData.phone}</p>
      }

          <p className='font-medium'>Address:</p>
          {
            edit
            ? <p>
              <input className='bg-gray-50' onChange={e=> setUserData(prev=>({...prev,address:{...prev.address,Line1:e.target.value}}))} value={userData.address.Line1} type="text" />
              <br />
              <input className='bg-gray-50' onChange={e=> setUserData(prev=>({...prev,address:{...prev.address,Line2:e.target.value}}))} value={userData.address.Line2} type="text" />
            </p>
            : <p className='text-gray-500'>
              {userData.address.Line1}
              <br />
              {userData.address.Line2}  
            </p>
          }
        </div>
      </div>
      <div>
        <p className='text-neutral-500 underline mt-3'>Basic Information</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 text-neutral-700'>
          <p className='font-medium '>Gender:</p>
          {
        edit
        ? <select className='max-w-20 bg-gray-100' onChange={(e)=> setUserData(prev=>({...prev,gender:e.target.value}))} value={userData.gender}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        : <p className='bg-gray-400'>{userData.gender}</p>
      }

      <p className='font-medium'>Birthday:</p>
      {
        edit
        ? <input className='max-w-28 bg-gray-100' type="date" value={userData.dob} onChange={(e)=> setUserData(prev=>({...prev,dob:e.target.value}))} />
        : <p className='bg-gray-100'>{userData.dob}</p>
      }

        </div>
      </div>

      <div className='mt-10'>
        {
        edit
        ? <button className='border border-primary px-8 py-2 rounded-full hover:bg-primary transition-all' onClick={()=> setEdit(false)}>Save Information</button>
        : <button className='border border-primary px-8 py-2 rounded-full hover:bg-primary transition-all' onClick={()=> setEdit(true)}>Edit</button>

        }
      </div>
      
    </div>
  )
}

export default Profile
