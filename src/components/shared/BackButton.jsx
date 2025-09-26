import React from 'react'
import { IoArrowBackOutline } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom';

const BackButton = () => {

    const navigate = useNavigate();


  return (
    <button className='bg-[#0b2e04] text-[#f5f5f5] p-3 text-xl font-bold rounded-lg' onClick={() => navigate(-1)}>
        <IoArrowBackOutline  />
    </button>
  )
}

export default BackButton