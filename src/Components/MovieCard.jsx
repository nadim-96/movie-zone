import React from 'react'
import { FaRegEye } from "react-icons/fa";
import { FaHeartCircleCheck } from 'react-icons/fa6';
import { IoStarHalfOutline } from 'react-icons/io5';




const MovieCard = ({movies}) => {
  return (
    <div className=' font-monts transition-transform duration-300  hover:scale-105 '>
        <img src={movies.card_picture} alt={movies.title} 
        className='h-60 mx-auto object-contain rounded-lg '
        />
        <div className='px-5 py-5'>
            <div className='flex justify-between py-2'>
                <h3 className='font-bold'>{movies.title}</h3>
                <div className='flex items-center gap-2'>
                    <FaRegEye className='text-gray-500'/>
                    <FaHeartCircleCheck className='text-rose-700'/>
                </div>
            </div>
            <p className='text-sm text-gray-400'>{movies.released_date}</p>
            <div className='flex justify-between py-3'>
                <p className='text-sm text-black font-extrabold rounded px-2  bg-yellow-400'>{movies.platform}</p>
                <button className='text-sm text-gray-400 flex justify-center items-center gap-2'>
                    <IoStarHalfOutline className='text-yellow-400' />
                    {movies.rating}
                </button>
            </div>
        </div>
    </div>
  )
}

export default MovieCard