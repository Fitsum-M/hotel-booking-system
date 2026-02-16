import React, { useState } from 'react'
import { useUser } from '@clerk/clerk-react'

const HotelReg = ({ room, onClose }) => {
  const { user } = useUser()
  const [contact, setContact] = useState('')

  const handleRegister = () => {
    const bookingData = {
      hotelName: room.hotel.name,
      userName: user?.fullName,
      contact: contact,
      date: new Date().toLocaleDateString(),
      price: room.pricePerNight
    }
    console.log("Booking Registered:", bookingData)
    
    onClose() 
    alert("Registration Successful!")
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <h2 className="text-2xl font-playfair font-semibold mb-6">Confirm Booking</h2>
        
        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-500 uppercase">Hotel Name</label>
            <p className="font-medium text-gray-800">{room?.hotel?.name}</p>
          </div>

          <div>
            <label className="text-xs text-gray-500 uppercase">Person Name</label>
            <p className="font-medium text-gray-800">{user?.fullName}</p>
          </div>

          <div>
            <label className="text-xs text-gray-500 uppercase">Contact Number</label>
            <input 
              type="text" 
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Enter your phone number"
              className="w-full border-b border-gray-300 py-2 outline-none focus:border-black transition-all"
            />
          </div>

          <div className="flex gap-3 mt-8">
            <button 
              onClick={onClose}
              className="flex-1 py-3 border border-gray-300 rounded-full hover:bg-gray-50 transition-all"
            >
              Cancel
            </button>
            <button 
              onClick={handleRegister}
              className="flex-1 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-all"
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HotelReg