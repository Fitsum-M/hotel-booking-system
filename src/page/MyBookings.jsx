import React from 'react'
import { assets } from '../assets/assets'

const MyBookings = () => {
  // Mock data - in a real app, this comes from your API/Backend
  const bookingHistory = [
    { id: 1, hotel: "Grand Hyatt", date: "Feb 10, 2026", status: "Confirmed", price: 250 },
    { id: 2, hotel: "Royal Plaza", date: "Jan 15, 2026", status: "Completed", price: 180 },
  ]

  return (
    <div className="min-h-screen bg-slate-50 px-6 md:px-16 lg:px-24 pt-32 pb-20">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-playfair font-semibold mb-2">My Bookings</h1>
        <p className="text-gray-500 mb-10">Review your past stays and upcoming reservations.</p>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {bookingHistory.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {bookingHistory.map((booking) => (
                <div key={booking.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-gray-100 p-3 rounded-lg">
                      <img src={assets.logo} className="h-6 grayscale opacity-50" alt="" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-800">{booking.hotel}</h3>
                      <p className="text-sm text-gray-500">Booked on {booking.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end md:gap-12 w-full md:w-auto">
                    <p className="font-semibold text-gray-800">${booking.price}</p>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-20 text-center">
              <p className="text-gray-400">You have no booking history yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MyBookings