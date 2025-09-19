"use client"
import React from 'react'
import img1 from "../../../../public/images/slider-image-1.jpeg"
import img2 from "../../../../public/images/slider-image-2.jpeg"
import img3 from "../../../../public/images/slider-image-3.jpeg"
import img4 from "../../../../public/images/grocery-banner.png"
import img5 from "../../../../public/images/grocery-banner-2.jpeg"
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle';
import { Autoplay } from 'swiper/modules'
export default function MainSlider() {
  return (
    <div className='container w-[80%] mx-auto  my-4 flex'>
        <div className="w-3/4">
            <Swiper
                spaceBetween={0}
                slidesPerView={1}
                onSlideChange={() => console.log('slide change')}
                onSwiper={(swiper) => console.log(swiper)}
                modules={[Autoplay]}
                autoplay = {{delay : 2000}}
                >
                <SwiperSlide><Image src={img1} alt='text' className='h-[400px] object-cover w-full'/></SwiperSlide>
                <SwiperSlide><Image src={img3} alt='text' className='h-[400px] object-cover w-full'/></SwiperSlide>
                <SwiperSlide><Image src={img5} alt='text' className='h-[400px] object-cover w-full'/></SwiperSlide>
            </Swiper>
        </div>
        <div className="w-1/4">
            <Image src={img2} alt='text' className='h-[200px] object-cover w-full'/>
            <Image src={img3} alt='text' className='h-[200px] object-cover w-full'/>
        </div>
    </div>
  )
}
