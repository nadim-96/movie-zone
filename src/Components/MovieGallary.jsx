import React, { useEffect, useState } from 'react'
import { CategoriseNav } from './CategoriseNav';
import toast from 'react-hot-toast';
import MovieCard from './MovieCard';

const MovieGallery = () => {
    const [movies,setMovies] = useState([]);
    const [loading,setloading]= useState (true);
    const [selectCategories, setSelectCategories] = useState ("ALL");
    const [showAll,setShowAll] = useState (false);



    useEffect(() => {
        fetch('/Movies.json')
        .then(res => res.json())
        .then(data => setMovies (data))
        .catch(error => {
            console.log(error);
            toast.error("Failed to load movies!!!");
        })
        .finally(() => setloading(false));


    }, [])
    
    const categorise = ["ALL", ...new Set(movies.map(m => m.category))];
    const filteredMovies = selectCategories === "ALL" ? movies : movies.filter(m => m.category === selectCategories);
    const visiibleMovises = showAll ? filteredMovies : filteredMovies.slice(0,8);
    
    

  return (
    <div className='w-11/12 mx-auto py-16'>
        <h1 className=' text-lg lg:text-xl font-monts'>RECOMMENDED FOR YOU</h1>
        <CategoriseNav
         categorise={categorise}
          selectCategories = {selectCategories}
            setSelectCategories = {setSelectCategories} 
           
             
            > </CategoriseNav>
            {
                loading ? 
                (<div className='flex  items-center justify-center h-64'>
                    <span className="loading loading-dots loading-xl text-yellow-500"></span>
                </div>): filteredMovies.length > 0 ?
                (
                    <>
                    <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                        {visiibleMovises.map(movies => (
                            <MovieCard
                            key={movies.id}
                            movies={movies}
                            
                            ></MovieCard>
                        ))}
                    </div>

                        {
                            filteredMovies.length > 8 && (
                                <div className='flex justify-center mt-8'>
                                    <button
                                    className='py-2 px-6 bg-yellow-500 text-black font-semibold rounded-full hover:bg-yellow-400 transition-all duration-300'
                                    onClick={()=> setShowAll (!showAll)}
                                    
                                    >{showAll ? "Show Less" : "Show More "}</button>
                                </div>
                
                            )
                        }

                    </>
                ):  
                <p className='text-gray-400 text-center '>NO MOVIES FOUND</p>
            }
    </div>
  )
}

export default MovieGallery