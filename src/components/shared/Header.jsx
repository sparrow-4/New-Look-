import React from 'react'
import logo from '../../assets/images/logo.png'
import { FaBell, FaSearch, FaUserCircle } from 'react-icons/fa'

const Header = () => {
  return (
    <header className='flex justify-between items-center py-4 px-8 bg-[#1a1a1a] shadow-md'>
        
        {/* logo section */}
        
        <div className='flex items-center gap-4 '>
             <img src={logo} className='h-10 w-10 ' alt="new look logo" />
             <h1 className='text-2xl font-semibold text-[#f5f5f5]'>NEW LOOK CAFE</h1>
        </div>

        {/* search section */}
        <div className='flex items-center gap-4 bg-[#1f1f1f] py-2 px-5 w-[500px] rounded-[20px]'>
            <FaSearch className='text-[#f5f5f5]'/>
            <input 
            type="text" 
            placeholder="Search..."
            className=' bg-[#1f1f1f] outline-none text-[#f5f5f5]' />
            
        </div>
        
        {/*LOGGED USER SECTION */}
        <div className='flex items-center gap-4'>
            <div className='bg-[#1f1f1f] p-2 rounded-[15px] coursor-pointer'>
                <FaBell className='text-[#f5f5f5] text-2xl'/>
            </div>
            <div className='flex items-center gap-2 cursor-pointer'>
                <FaUserCircle className='text-[#f5f5f5] text-2xl'/>
            </div>
            <div className='flex  flex-col items-start'>
                <h1 className='text-white  text-md font-semibold'>RAZI</h1>
                <p className='text-xs text-white'>Admin</p>

            </div>
        </div>

    </header>
  )
}

export default Header