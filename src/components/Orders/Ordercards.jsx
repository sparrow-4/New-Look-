import React from 'react'
import { FaCheckDouble, FaCircle } from 'react-icons/fa'

const Ordercards = () => {
  return (
   <div className='w-[450px] bg-[#262626] rounded-lg p-4  gap-4'>
          <div className='flex items-center gap-4 '>
             <button className='bg-[#f6b100] text-xl p-3  rounded-lg'>TH</button>
           <div className='flex  items-center justify-between w-[100%]'>
               <div>
                   <h1 className='text-[#f5f5f5] text-lg font-semibold tracking-wide'>thooyib</h1>
                   <p className='text-[#f5f5f5] text-sm'>#101/ Dine in</p>
   
               </div>
              
               <div className='flex flex-col items-end gap-2 '>
                   <p className='text-green-600 bg-[#2e4a40] px-2 py-1 rounded-lg '><FaCheckDouble className='inline mr-2' /> Ready</p>
                   <p className='text-[#f5f5f5] text-sm'> <FaCircle className='inline mr-2 text-green-600' />ready to serve</p>
   
               </div>
           </div>
          </div>
           <div className='flex items-center justify-between px-12 py-2 text-[#ababab]'>
            <p>January 1, 2023 08.32 AM</p>
            <p>8 Items</p>

           </div>
        <hr className='w-full mt-4 border-t-1 border-[#6d6c6c]'/>
        <div  className='flex justify-between items-center mt-4 px-6'>
          <h1 className='text-[#f5f5f5] text-lg font-semibold'>Total</h1>
          <p className="text-[#f5f5f5] text-lg font-semibold  ">₹ 250.00</p>
        </div>

       </div>
  )
}

export default Ordercards