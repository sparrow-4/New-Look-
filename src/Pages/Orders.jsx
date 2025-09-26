import { BottomNavigation } from '@mui/material'
import React from 'react'
import BottomNav from './BottomNav'
import Ordercards from '../components/Orders/Ordercards'



const Orders = () => {
  return (
   <section className='bg-[#1f1f1f] h-[calc(101.2vh-5rem)] overflow-hidden '>
     <div className='flex items-center justify-between px-6 py-4 mt-2 '>
       <h1 className='text-[#f5f5f5] text-2xl font-bold tracking-wider'>Orders</h1>
       <div className='flex items-center justify-around gap-4'>
        <button className='text-[#ababab] text- rounded-lg px-5 py-2 font-semibold'>All</button>
        <button className='text-[#ababab] text- rounded-lg px-5 py-2 font-semibold bg-[#383838]'>In Progress</button>
        <button className='text-[#ababab] text- rounded-lg px-5 py-2 font-semibold'>Ready</button>
        <button className='text-[#ababab] text- rounded-lg px-5 py-2 font-semibold'>Completed</button>

       </div>
     </div>
    <div className='px-10 py-4'>
      <Ordercards />
    </div>
    
    <BottomNav />
   </section>
  )
}

export default Orders