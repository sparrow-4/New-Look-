import React from 'react'
import { FaCheckDouble } from 'react-icons/fa'
import { FaCircle } from 'react-icons/fa6'

const OrdersList = () => {
  return (
    <div className='flex items-center gap-4 mb-2'>
        <button className='bg-[#f6b100] text-xl p-3  rounded-lg'>TH</button>
        <div className='flex  items-center justify-between w-[100%]'>
            <div>
                <h1 className='text-[#f5f5f5] text-lg font-semibold tracking-wide'>thooyib</h1>
                <p className='text-[#f5f5f5] text-sm'>8 items</p>

            </div>
            <div>
                <h1 className='text-[#f6b100] text-lg font-semibold tracking-wide border border-[#f6b100] rounded-lg p-1'>Table no:3</h1>
            </div>
            <div className='flex flex-col items-start gap-2 '>
                <p className='text-green-600 px-4'><FaCheckDouble className='inline mr-2' /> Ready</p>
                <p className='text-[#f5f5f5] text-sm'> <FaCircle className='inline mr-2 text-green-600' />ready to serve</p>

            </div>
        </div>
    </div>
  )
}

export default OrdersList