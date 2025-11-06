import React from 'react'
import Navber from '../Components/Navber.jsx'
import Slider from '../Components/Slider.jsx'
import MovieGallary from '../Components/MovieGallary.jsx'
import { Toaster } from 'react-hot-toast'
function Home() {
  return (
    <>
    <Navber></Navber>
    <Slider></Slider>
    <main>
      <MovieGallary></MovieGallary>
      <Toaster position='top-right'></Toaster>
    </main>
    </>
  )
}

export default Home