import React, { use } from 'react'
import 'swiper/css';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { ReviewCard } from './ReviewCard';

export const Reviews = ({ reviewsPromise }) => {
    const reviews = use(reviewsPromise)
    return (
        <div className='my-24'>
            <div className='text-center'>
                <h3 className='text-3xl text-center font-bold my-8'>Review</h3>
                <p className='mb-8'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consequatur amet corrupti delectus quisquam, labore possimus aliquid quo! Eum est consequatur placeat, saepe quasi aliquam, voluptatum totam sit reiciendis, non dolores?</p>
            </div>
            <>
                <Swiper
                    loop={true}
                    effect={'coverflow'}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={3}
                    coverflowEffect={{
                        rotate: 30,
                        stretch: '50%',
                        depth: 200,
                        modifier: 1,
                        scale: 0.75,
                        slideShadows: true,
                    }}
                    autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                    }}
                    pagination={true}
                    modules={[EffectCoverflow, Pagination, Autoplay]}
                    className="mySwiper"
                >
                    {
                        reviews.map(review => <SwiperSlide key={review.id}><ReviewCard review={review}></ReviewCard></SwiperSlide>)
                    }
                </Swiper>
            </>
        </div>
    )
}
