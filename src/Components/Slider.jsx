import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import img1 from '../assets/banner1.jpg';
import img2 from '../assets/banner2.jpg';
import img3 from '../assets/banner3.jpg';
import img4 from '../assets/banner4.jpg';
import img5 from '../assets/banner5.jpg';

export default function Slider() {
  const images = [img1, img2, img3, img4, img5];

  return (
    <div className="w-full h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-screen">
      <Swiper
        spaceBetween={0}
        pagination={{ clickable: true }}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        modules={[Pagination, Autoplay]}
        className="w-full h-full"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index} className="w-full h-full">
            <img
              src={img}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
        ))}

        {/* Custom bullet colors */}
        <style jsx>{`
          .swiper-pagination-bullet {
            background-color: #facc15 !important; /* default yellow */
          }
          .swiper-pagination-bullet-active {
            background-color: #f59e0b !important; /* active yellow */
          }
        `}</style>
      </Swiper>
    </div>
  );
}
