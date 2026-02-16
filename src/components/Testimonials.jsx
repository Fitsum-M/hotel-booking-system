import React from 'react'
import { testimonials, assets } from '../assets/assets' 
import Title from './Title'

const Testimonials = () => {
  return (
    <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 pt-20 pb-30'>
     
      <Title 
        title="What Our Guests Say" 
        subTitle="Discover why discerning travelers consistently choose QuickStay for their exclusive and luxurious accommodations around the world." 
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full max-w-7xl">
        {testimonials.map((testimonial) => (
          <div 
            key={testimonial.id} 
            className="bg-white p-6 rounded-xl shadow w-full md:max-w-[350px]"
          >
         
            <div className="flex items-center gap-3">
              <img 
                className="w-12 h-12 rounded-full object-cover" 
                src={testimonial.image} 
                alt={testimonial.name} 
              />
              <div>
                <p className="font-playfair text-xl text-gray-800">{testimonial.name}</p>
                <p className="text-gray-500 text-sm">{testimonial.address}</p>
              </div>
            </div>

          
            <div className='flex items-center gap-1 mt-4'>
                
                {[...Array(5)].map((_, index) => (
                    <img 
                        key={index} 
                        src={index < testimonial.rating ? assets.starIconFilled : assets.starIconOutline} 
                        alt="star" 
                        className='h-3.5' 
                    />
                ))}
            </div>

          
            <p className='text-gray-600 text-sm mt-4 leading-relaxed'>
                "{testimonial.review}"
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonials