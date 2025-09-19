'use client'
import { Swiper, SwiperSlide } from 'swiper/react';
import React, { useRef, useState } from 'react';


import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Image from 'next/image';
import banner1 from '../../../../public/images/banner1.jpg'
import Link from 'next/link';

export default function MainSlider(){
    return <>
        <section className='flex justify-center align-middle my-5 mx-auto h-[300] ' >
        <div className="flex flex-col shadow rounded w-1/4 p-5">
                <Link href="/">Woman's Fashion</Link>
                <Link href="/">Men's Fashion</Link>
                <Link href="/">Electronics</Link>
                <Link href="/">Home & Lifestyle</Link>
                <Link href="/">Medicine</Link>
                <Link href="/">Sports & Outdoor</Link>
                <Link href="/">Baby’s & Toys</Link>
                <Link href="/">Groceries & Pets</Link>
                <Link href="/">Health & Beauty</Link>
        </div>
        
        <div className='w-3/4 mx-auto'>
        <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
            <Image alt="banner1" src={"/images/banner1.jpg"} width={500} height={300} className='mx-auto'/>
        </SwiperSlide>
        
      </Swiper>
        </div>
        </section>
    </>
}