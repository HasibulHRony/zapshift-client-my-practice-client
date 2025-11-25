import React from 'react'
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import amazon from '../../assets/brands/amazon.png'
import amazonVector from '../../assets/brands/amazonVector.png'
import casio from '../../assets/brands/casio.png'
import moonstar from '../../assets/brands/moonstar.png'
import randstad from '../../assets/brands/randstad.png'
import star from '../../assets/brands/star.png'
import startPeople from '../../assets/brands/startPeople.png'
import { Autoplay } from 'swiper/modules';

export const Brands = () => {
    const brandsLogos = [amazon, amazonVector, casio, moonstar, randstad, star, startPeople]
    return (
        <Swiper
            // spaceBetween={5}
            slidesPerView={3}
            centeredSlides={true}
            grabCursor={true}
            autoplay={{
                delay: 1000,
                disableOnInteraction: false
            }}
            modules={[Autoplay]}
            loop={true}

        >
            {
                brandsLogos.map((logo, index)=><SwiperSlide key={index}><img src={logo}></img></SwiperSlide>)
            }
        </Swiper>
    )
}
