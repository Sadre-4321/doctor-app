import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Homes from './pages/Homes'
import Navbar from './components/Navbar'
import Appointment from './pages/Appointment'
import Footer from './components/Footer'
import Doctor from './pages/Doctor'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Profile from './pages/Profile'
import MyAppointment from './pages/MyAppointment'

const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path='/' element={<Homes />} />
        <Route path='/Appointment/:DoctorId' element={<Appointment />} />
        <Route path='/doctor' element={<Doctor />} />
        <Route path='/doctor/:speciality' element={<Doctor />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />
        <Route path='/myprofile' element={<Profile />} />
        <Route path='/myappointments' element={<MyAppointment />} />
      </Routes>
      <Footer />
      
    </div>
  )
}

export default App
