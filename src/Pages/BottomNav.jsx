import React, { use } from "react";
import { FaHome } from "react-icons/fa";
import { MdOutlineShoppingCart, MdTableBar } from "react-icons/md";
import { CiCircleMore } from "react-icons/ci";
import { BiSolidDish } from "react-icons/bi";
import { useNavigate } from "react-router-dom";

const BottomNav = () => {


  const navigate = useNavigate();




  return (
    <div className="fixed bottom-0 right-0 left-0 bg-[#262626] p-2 h-16 flex justify-around items-center">
      <button onClick={() => navigate('/')} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#343434] text-[#f5f5f5] hover:bg-[#3d3d3d] transition">
        <FaHome size={20} />
        <span>Home</span>
      </button>

      <button onClick={() => navigate('/orders')} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#343434] text-[#f5f5f5] hover:bg-[#3d3d3d] transition">
        <MdOutlineShoppingCart size={20} />
        <span>Orders</span>
      </button>

      <button onClick={() => navigate('/tables')} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#343434] text-[#f5f5f5] hover:bg-[#3d3d3d] transition">
        <MdTableBar size={20} />
        <span>Tables</span>
      </button>

      <button onClick={() => navigate('/more')} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#343434] text-[#f5f5f5] hover:bg-[#3d3d3d] transition">
        <CiCircleMore size={20} />
        <span>More</span>
      </button>


      <button className="absolute bottom-6 bg-[#F6B100] text-[#f5f5f5] rounded-full p-3 items-center">
        <BiSolidDish size={30}/>
      </button>
    </div>
  );
};

export default BottomNav;
