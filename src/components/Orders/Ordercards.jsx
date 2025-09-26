import React from 'react'

const Ordercards = () => {
  return (
    <div>
        <div className='flex items-cennter '>
             <div className='flex items-center justify-between px-6 py-4 mt-2 '>
       <h1 className='text-[#f5f5f5] text-2xl font-bold tracking-wider'>Orders</h1>
       <div className='flex items-center justify-around gap-4'>
        <button className='text-[#ababab] text- rounded-lg px-5 py-2 font-semibold'>All</button>
        <button className='text-[#ababab] text- rounded-lg px-5 py-2 font-semibold bg-[#383838]'>In Progress</button>
        <button className='text-[#ababab] text- rounded-lg px-5 py-2 font-semibold'>Ready</button>
        <button className='text-[#ababab] text- rounded-lg px-5 py-2 font-semibold'>Completed</button>

       </div>
       </div>

        </div>
    </div>
  )
}

export default Ordercards