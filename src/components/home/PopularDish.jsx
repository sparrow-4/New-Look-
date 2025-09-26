import React from 'react'
import { popularDishes } from "../../Pages/index.js";

const PopularDish = () => {
  return (
    <div className='mt-6 pr-6'>
      <div className='bg-[#1a1a1a] w-full rounded-lg'>
        <div className='flex justify-between items-center px-6 py-4 border-b border-gray-700'>
          <h1 className='text-white font-semibold text-lg'>Popular Dish</h1>
          <a href="#" className='text-[#025cca] text-sm font-semibold'>
            View all
          </a>
        </div>

        <div className="flex flex-col gap-4 py-4 overflow-y-auto h-[70vh] scrollbar-hide">
          {popularDishes.map((dish) => (
            <div
              key={dish.id}
              className="flex items-center gap-4 bg-[#1f1f1f] rounded-[15px] px-6 py-4 mx-6"
            >
                <h1 className='text-[#f5f5f5] font-bold text-xl mr-5 '>{dish.id < 10 ? `0${dish.id}` : dish.id } </h1>
              <img
                src={dish.image}
                alt={dish.name}
                className="w-[50px] h-[50px] rounded-full object-cover"
              />
              <div className='flex flex-col gap-1'>
                <h1 className="text-[#f5f5f5] font-semibold tracking-wide">{dish.name}</h1>
                <p className="text-[#ababab] text-sm"> <span className='text-[#f5f5f5] font-semibold '>orders:</span>
                  {dish.numberOfOrders} 
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PopularDish
