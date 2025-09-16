import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import RelatedDoctors from "../components/RelatedDoctors";

const Appointment = () => {
  const { DocId } = useParams();
  const { doctors, currencySymbol } = useContext(AppContext);

  const daysOfweek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  const fetchDocInfo = async () => {
    const docInfo = doctors.find((doc) => doctors._id === DocId);
    setDocInfo(docInfo);
  };

  // here we calculate the slotos using arrow function
  const getAvailableSlots = async () => {
    setDocSlots([]); // Reset slots

    let today = new Date();

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date();
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0); // End at 6

      // Set start time (10 AM or current time + buffer)
      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() : 10
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0); // Fixed typo here (currencyDate -> currentDate)
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }
      let timeSlots = [];

      while (currentDate < endTime) {
        let formatedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
        timeSlots.push({
          dateTime: new Date(currentDate), // Also fixed potential typo here (newDate -> new Date)
          time: formatedTime,
        });

        currentDate.setMinutes(currentDate.getMinutes() + 30); // Increment by 30 minutes
      }
      setDocSlots((prev) => [...prev, timeSlots]);
    }
  };

  useEffect(() => {
    fetchDocInfo();
  }, [DocId, doctors]);

  useEffect(() => {
    getAvailableSlots();
  }, [docInfo]);

  useEffect(() => {
    console.log(docSlots);
  }, [docSlots]);

  return (
    docInfo && (
      <div>
        <div className="flex flex-col sm:flex-row gap-4 p-4">
          <div>
            <img
              className="bg-primary w-full border-spacing-3 sm:max-w-72 rounded-lg "
              src={docInfo?.image}
              alt=""
            />
          </div>

          {/* doc info , name degree experience */}
          <div className="flex-1 border border-gray-300 rounded-lg p-4 bg-white">
            {/* Name with verification */}
            <p className="text-sm font-light">
              {docInfo?.name}
              <img
                src={assets.verified_icon}
                alt=""
                className="inline ml-1 w-3 h-3"
              />
            </p>

            {/* Degree and speciality */}
            <div className="my-2">
              <p className="text-xs text-gray-600">
                {docInfo?.degree} - {docInfo?.speciality}
              </p>
              <button className="text-xs mt-1 px-2 py-0.5 bg-gray-100 rounded-full">
                {docInfo?.experience} years experience
              </button>
            </div>

            {/* doctor about section */}
            <div className="border border-gray-200 rounded p-2 mt-2">
              <p className="text-xs">
                About{" "}
                <img src={assets.info_icon} alt="" className="inline w-3 h-3" />
              </p>
              <p className="text-xs text-gray-600 mt-1">{docInfo?.about}</p>
            </div>
            <p className="text-gary-500 font-medium mt-2">
              Appointment fee:{" "}
              <span className="text-gray-600">
                {currencySymbol}
                {docInfo?.fees}
              </span>
            </p>
          </div>
        </div>
        {/* Booking Slots */}
        <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
          <p>Booking Slots</p>
          <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
            {docSlots.length &&
              docSlots.map((item, index) => (
                <div
                  onClick={() => setSlotIndex(index)}
                  className={`text-center py-6 min-w-16 rounded-lg cursor-pointer transition-colors duration-200 
    ${
      slotIndex === index
        ? "bg-primary text-white"
        : "bg-gray-100 hover:bg-gray-200"
    }`}
                  key={index}
                >
                  <p className="font-medium">
                    {item[0] && daysOfweek[new Date(item[0].dateTime).getDay()]}
                  </p>
                  <p className="text-sm">
                    {item[0] && item[0].dateTime.getDate()}
                  </p>
                </div>
              ))}
          </div>
        </div>
        <div>
          <button onClick={() => alert("Appointment booked")} className="mt-20 mx-[400px] px-8 py-3  bg-primary hover:bg-primary-dark rounded-lg text-white font-medium shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 transform hover:-translate-y-1">
          Book Appointment
        </button>

        </div>
        {/* listing related doctors */}
        <RelatedDoctors DocId={DocId} speciality={docInfo?.speciality} />
      </div>
    )
  );
};

export default Appointment;
