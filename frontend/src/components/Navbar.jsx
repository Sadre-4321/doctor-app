import React from 'react';
import { assets } from '../assets/assets';
import { useState } from 'react';
import { NavLink ,useNavigate } from 'react-router-dom';
const Navbar = () => {
    // here we use the navigate for the navigation purpose when the user 
    // click on the button we will navigate to the login page
    const navigate = useNavigate();

    const [showMenu ,setShowMenu] = useState(false);
    const [token, setToken] = useState(true);
  return (
      <div className='flex items-center justify-between text-xs py-4 px-[100px] border-b border-bg-gray-400 mb-5  bg-white shadow-md '>
        <img onClick={() => navigate('/')} className='w-28 cursor-pointer hover:scale-105 transition-transform duration-200 color-inherit' src={assets.logo} alt="" />
        <ul className='hidden md:flex items-start justify-between gap-5 font-md text-gray-800 font-semibold'>
            <NavLink to='/'>
                <li className='py-1'>Home</li>
                <hr className='border-none outline-none h-[1px] bg-primary w-5/6 hidden ' />
            </NavLink>
            <NavLink to='/contact'>
                <li className='py-1'>Contact</li>
                <hr className='border-none outline-none h-[1px] bg-primary w-5/6 hidden' />
            </NavLink>
            <NavLink to='/Doctor'>
                <li className='py-1'>Doctors</li>
                <hr className='border-none outline-none h-[1px] bg-primary w-5/6 hidden' />
            </NavLink>
            <NavLink to='/about'>
                <li className='py-1'>About</li>
                <hr className='border-none outline-none h-[1px] bg-primary w-5/6 hidden' />
            </NavLink>
           
           
         </ ul>
         <div className='flex items-center justify-between gap-3'>
            {
                token 
                ? <div className='flex items-center justify-between gap-2 cursor-pointer group relative'>
                    <img className='w-8  rounded-full' src={assets.profile_pic} alt="" />
                    <img className='w-2.5' src={assets.dropdown_icon} alt="" />

                    <div className='absolute top-0 right-0 pt-14 text-sm font-normal text-gray-800 z-20 hidden group-hover:block whitespace-nowrap'>
                      <div className='min-w-30 bg-gray-100 flex flex-col  space-y-1'>
                       <p onClick={() => navigate('/Myprofile')} className='hover:bg-gray-200 px-4 py-1 cursor-pointer '>My Profile</p>
                       <p onClick={() => navigate('/myappointments')} className='hover:bg-gray-200 px-4 py-1 cursor-pointer'>My Appointments</p>
                       <p onClick={() => setToken(false)} className='hover:bg-gray-200 px-4 py-1 cursor-pointer'>Logout</p>
                     </div>
                    </div>
                </div>
                
                
                
                :<button onClick={() => navigate('/login')} className='bg-primary rounded-full py-2 px-3 text-white font-light'>Create Account</button>

            }
            <img onClick={() => setShowMenu(true) } className='w-6 md:hidden ' src={assets.menu_icon} alt="" />

            {/* here we apply the functionalty  for the mobile application how it looks and perform  */}

            <div className={` ${showMenu ? 'fixed w-full' : 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
                <div className='flex items-center justify-between px-5 py-6 border-b border-gray-200'>
                    <img className='w-32' src={assets.logo} alt="" />
                    <img className='w-4' onClick={()=>setShowMenu(false)} src={assets.cross_icon} alt="" />
                </div>
                <ul className='flex flex-col items-start justify-start gap-5 px-5 pt-6 font-md text-gray-800 font-semibold'>
                    <NavLink  onClick={() => setShowMenu(false)} to={'/'}><p className='px-4 py-2 rounded inline-block '>Home</p> </NavLink>
                    <NavLink  onClick={() => setShowMenu(false)} to={'/contact'}><p className='px-4 py-2 rounded inline-block '>Contact</p></NavLink>
                    <NavLink  onClick={() => setShowMenu(false)} to={'/Doctor'}><p className='px-4 py-2 rounded inline-block'>Doctors</p></NavLink>
                    <NavLink  onClick={() => setShowMenu(false)} to={'/About'}><p className='px-4 py-2 rounded inline-block'>About</p></NavLink>

                </ul>
            </div>
         </div>
      </div>
    
  );
}

export default Navbar;