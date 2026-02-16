import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const HotelCard = ({ room, index }) => {
 
  if (!room) return null; 

  return (
    <Link 
      to={'/rooms/' + room._id} 
      onClick={() => scrollTo(0, 0)} 
    >
      <div className="relative">
        <img 
          src={room.images?.[0]} 
          alt="" 
          className='relative max-w-70 w-full rounded-xl overflow-hidden bg-white text-gray-500/90 shadow-[0px_4px_4px_rgba(0,0,0,0.05)]' 
        />

        {index % 2 === 0 && (
          <p className='px-3 py-1 absolute top-3 left-3 text-xs bg-white text-gray-800 font-medium rounded-full'>
            Best Seller
          </p>
        )}
      </div>

      <div className='p-4 pt-5'>
        <div className='flex items-center justify-between'>
          <p className='font-playfair text-xl font-medium text-gray-800'>
            {room.hotel?.name} 
          </p>
          <div className='flex items-center gap-1'>
            <img src={assets.starIconFilled} alt="star-icon" className="h-4" /> 
            <span>4.5</span>
          </div>
        </div>

        <div className='flex items-center gap-1 text-sm'>
          <img src={assets.locationIcon} alt="location-icon" className="h-4" />
          <span>{room.hotel?.address}</span> 
        </div>

        <div className='flex items-center justify-between mt-4'>
           <p>
             <span className='text-xl text-gray-800'>${room.pricePerNight}</span>
           </p>
        </div>
      </div>
    </Link>
  )
}

export default HotelCard