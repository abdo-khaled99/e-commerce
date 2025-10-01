'use client'
import React, { useRef, useState } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Pagination, Navigation } from 'swiper/modules';
import Image from 'next/image';
import { notFound } from "next/navigation"

export default function DetailsSlider({images}:{images:string[]}){

    if(!images){
         return notFound()}

    return <div>
        <Swiper 
            autoplay={
                { delay: 1000, disableOnInteraction: false}
            }
            modules={[Pagination, Navigation]}  
            pagination={{ clickable: true }}
             
            className="mySwiper"
            loop={true}      
        >
            {images.map((image,i)=>{
                return <SwiperSlide key={i} className=''>
                    <Image
                        alt=""
                        src={image} 
                        width={200}
                        height={100}               
                    />
                    
                    </SwiperSlide>
                    })}

        </Swiper>
    </div>
}
   