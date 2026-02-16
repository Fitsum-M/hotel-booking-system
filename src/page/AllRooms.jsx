import React from 'react'
import { roomsDummyData, facilityIcons, assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const AllRooms = () => {
  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 py-10">
      <h2 className="text-2xl font-semibold mb-6">All Rooms</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roomsDummyData.map((room) => (
          <Link
            key={room._id}
            to={`/rooms/${room._id}`}
            className="border rounded-lg overflow-hidden hover:shadow-lg transition"
          >
            <img
              src={room.images[0]}
              alt="room"
              className="h-48 w-full object-cover"
            />

            <div className="p-4">
              <h3 className="font-semibold text-lg">{room.roomType}</h3>
              <p className="text-sm text-gray-500">{room.hotel.name}</p>

              <div className="flex gap-3 mt-3 flex-wrap">
                {room.amenities.map((item, index) => (
                  <img
                    key={index}
                    src={facilityIcons[item]}
                    alt={item}
                    title={item}
                    className="h-5"
                  />
                ))}
              </div>

              <div className="flex justify-between items-center mt-4">
                <p className="font-semibold">${room.pricePerNight}/night</p>
                <span className="text-sm text-blue-600">View Details</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default AllRooms
