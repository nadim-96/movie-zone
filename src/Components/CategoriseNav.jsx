import React from 'react'

export const CategoriseNav = ({categorise,selectCategories,setSelectCategories}) => {
  return (
    <div className='flex flex-wrap justify-start gap-3 md:gap-5 lg:gap-7 py-10 font-monts'>
        {categorise.map(cat => (
            <button 
            key={cat}
            onClick={()=> setSelectCategories (cat)}
            className= {`px-4 py-2 rounded-full font-medium transition-all duration-300 

                ${selectCategories === cat ? "bg-yellow-500 text-black" : "border border-yellow-500 text-gray-300 hover:bg-yellow-500 hover:text-black"}
                
                
                
                `}
            
            
            
           
                 > {cat}
            </button>
        ))}
    </div>
  )
}

