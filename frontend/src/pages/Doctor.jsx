import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Doctor = () => {
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilters, setShowFilters] = useState(false); 
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  const applyFilter = () => {
    if(speciality) {
      setFilterDoc(doctors.filter(doc => doc.speciality === speciality));
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality]);

  // Get all unique specialities
  const allSpecialities = [...new Set(doctors.map(doc => doc.speciality))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Mobile Filter Toggle Button */}
      <div className="lg:hidden flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-800">Browse Doctors</h1>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg text-sm font-medium"
        >
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filters Sidebar - Hidden on mobile unless toggled */}
        <div className={`${showFilters ? 'block' : 'hidden'} lg:block lg:w-1/4 bg-white p-4 rounded-lg shadow-sm`}>
          <h2 className="font-semibold text-lg mb-4 text-gray-700 border-b pb-2">Specialities</h2>
          <ul className="space-y-2">
            <li>
              <button className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${showFilters ? 'bg-primary text-white' : ''}`}
                onClick={() => {
                  navigate('/doctor');
                  setShowFilters(false);
                }}
                // className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                //   !speciality ? 'bg-blue-50 text-blue-600 font-medium' : 'hover:bg-gray-50'
                // }`}
              >
                All Specialities
              </button>
            </li>
            {allSpecialities.map((spec, i) => (
              <li key={i}>
                <button
                  onClick={() => {
                    navigate(`/doctor/${spec}`);
                    setShowFilters(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
                    speciality === spec ? 'bg-blue-50 text-blue-600 font-medium' : 'hover:bg-gray-50'
                  }`}
                >
                  {spec}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Main Content Area */}
        <div className="w-full lg:w-3/4">
          {/* Desktop Heading (hidden on mobile) */}
          <h1 className="hidden lg:block text-2xl font-bold text-gray-800 mb-6">Browse through the doctors specialist</h1>
          
          {/* Doctors Grid */}
          {filterDoc.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {filterDoc.map((doctor, index) => (
                <div
                  key={index}
                  onClick={() => navigate(`/Appointment/${doctor._id}`)}
                  className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer bg-white"
                >
                  <img
                    className="w-full h-40 sm:h-48 object-cover bg-gray-100"
                    src={doctor.image}
                    alt={doctor.name}
                  />
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      <span className="text-xs sm:text-sm text-green-600">Available</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-800">{doctor.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">{doctor.speciality}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-gray-500 bg-white rounded-lg shadow-sm">
              No doctors found for this speciality
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctor;