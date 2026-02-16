import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  roomsDummyData,
  roomCommonData,
  facilityIcons,
  assets,
} from '../assets/assets'
import HotelReg from '../components/HotelReg' 

const RoomDetails = () => {
  const { id } = useParams()
  const room = roomsDummyData.find((r) => r._id === id)

  
  const [showReg, setShowReg] = useState(false)

  if (!room) {
    return <p className="p-10 text-center">Room not found</p>
  }

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-10">
      <h2 className="text-2xl font-semibold mb-4">{room.roomType}</h2>
      <p className="text-gray-500 mb-6">{room.hotel.address}</p>

      {/* Images */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {room.images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="room"
            className="h-40 w-full object-cover rounded"
          />
        ))}
      </div>

      {/* Room Info */}
      <div className="flex flex-col md:flex-row justify-between gap-8">
        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-3">Amenities</h3>
          <div className="flex gap-4 flex-wrap mb-6">
            {room.amenities.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <img src={facilityIcons[item]} alt={item} className="h-5" />
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>

          <h3 className="font-semibold text-lg mb-3">What this place offers</h3>
          <div className="space-y-3">
            {roomCommonData.map((item, index) => (
              <div key={index} className="flex gap-3">
                <img src={item.icon} className="h-5" alt="" />
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-gray-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        
        <div className="border rounded-lg p-6 w-full md:w-80 h-fit shadow-sm bg-white">
          <p className="text-xl font-semibold mb-2">
            ${room.pricePerNight} <span className="text-sm font-normal">/night</span>
          </p>

          <button 
            onClick={() => setShowReg(true)}
            className="w-full bg-black text-white py-3 rounded mt-4 cursor-pointer hover:bg-gray-800 transition-all active:scale-95"
          >
            Book Now
          </button>
        </div>
      </div>

      
      {showReg && (
        <HotelReg 
          room={room} 
          onClose={() => setShowReg(false)} 
        />
      )}
    </div>
  )
}

export default RoomDetails
