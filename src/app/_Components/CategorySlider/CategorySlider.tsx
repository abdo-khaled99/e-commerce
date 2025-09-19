"use client"
import React, { useRef, useState } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Pagination, Navigation } from 'swiper/modules';
import { ICategory, ICategoryResponse } from "@/lib/interfaces/category"
import { getAllCategories } from "@/lib/services/category.services"
import Image from 'next/image';

export default function CategorySlider({data}:{data: ICategory[]}){
  
    console.log(data)
    return <div className='my-5 '>
        <Swiper
        // onSwiper={setSwiperRef}
        slidesPerView={4}
        //centeredSlides={true}
        spaceBetween={30}
        pagination={{
          type: 'fraction',
        }}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="mySwiper "
      >
        {data.map((category)=>{
            return <SwiperSlide key={category._id} className='my-8 p-5'>
                <Image
                    alt={category.name}
                    src={category.image} 
                    width={1200}
                    height={800}               
                />
                <h5 className='my-3'>{category.name}</h5>
            </SwiperSlide>
        })}
        
        
      </Swiper>
    </div>
}