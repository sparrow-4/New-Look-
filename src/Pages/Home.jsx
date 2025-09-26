import React from 'react'
import BottomNav from './BottomNav'
import Greetings from '../components/home/Greetings'
import MiniCard from '../components/home/MiniCard'
import { BsCashCoin } from 'react-icons/bs'
import { GrInProgress } from 'react-icons/gr'
import RecentOrders from '../components/home/RecentOrders'
import PopularDish from '../components/home/PopularDish'

const Home = () => {
  return (
    <section className='bg-[#1f1f1f] h-[calc(101.2vh-5rem)] overflow-hidden flex gap-3'>
        {/* Left Side */}
        <div className="flex-[3] bg-[#1a1a1a]">
            <Greetings />
            <div className='flex items-center w-full gap-3 px-8 mt-8'>
            <MiniCard  title=" Total Earnings" icon={<BsCashCoin />} number={786} footerNum={1.6}/>
            <MiniCard  title=" in progress" icon={<GrInProgress />} number={75} footerNum={3.2}/>
        </div>
        <RecentOrders />
        </div>
        
        {/* right Side */}
         <div className="flex-[2] ">
            <PopularDish />

         </div>

        <BottomNav /> 


    </section>
  )
}

export default Home