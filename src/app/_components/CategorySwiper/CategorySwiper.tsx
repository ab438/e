"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle';
import { Autoplay } from 'swiper/modules'
import { CategoryType } from '@/types/category.type';
import  Image  from 'next/image';
export default function CategorySwiper({data} : {data : CategoryType[]}) {
  console.log(data);
  
  return (
    <>
        <div className='container w-[80%] mx-auto'>
            <h1 className='text-slate-500 font-semibold my-2'>Shop Popular Categories</h1>
            <Swiper
                spaceBetween={0}
                slidesPerView={7}
                onSlideChange={() => console.log('slide change')}
                onSwiper={(swiper) => console.log(swiper)}
                modules={[Autoplay]}
                autoplay = {{delay : 2000}}
                >
                {data?.map((category: CategoryType) =>  <SwiperSlide key={category._id}><Image src={category.image} width={500} height={500} alt='text' className='h-[150px] object-cover w-full'/>
                <p className='text-center font-bold'>{category.name}</p>
                </SwiperSlide>)}
            </Swiper>
        </div>
    </>
  )
}
