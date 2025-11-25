import React from 'react'
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import banner1 from '../../../assets/banner/banner1.png'
import banner2 from '../../../assets/banner/banner2.png'
import banner3 from '../../../assets/banner/banner3.png'
import { FaArrowRight } from 'react-icons/fa';

export const Banner = () => {
    return (
        <div>
            <Carousel autoPlay={true} interval={1000} infiniteLoop={true}>
                <div className='relative'>
                    <img src={banner1} />
                    <div className='absolute top-0 left-16 mt-[460px]'>
                        <button className='font-semibold text-lg px-3 py-1 bg-primary rounded-2xl'>Track Your Parcel</button>
                        <button className='text-white mx-2 p-2 font-bold rounded-full -rotate-45 bg-black'><FaArrowRight /></button>
                        <button className='px-2 py-1 rounded-2xl font-bold cursor-pointer'>Be a Rider</button>
                    </div>
                    <p className="legend">Legend 1</p>
                </div>
                <div>
                    <img src={banner2} />
                    <div className='absolute top-0 left-16 mt-[460px]'>
                        <button className='font-semibold text-lg px-3 py-1 bg-primary rounded-2xl'>Track Your Parcel</button>
                        <button className='text-white mx-2 p-2 font-bold rounded-full -rotate-45 bg-black'><FaArrowRight /></button>
                        <button className='px-2 py-1 rounded-2xl font-bold cursor-pointer'>Be a Rider</button>
                    </div>
                    <p className="legend">Legend 2</p>
                </div>
                <div>
                    <img src={banner3} />
                    <div className='absolute top-0 left-16 mt-[460px]'>
                        <button className='font-semibold text-lg px-3 py-1 bg-primary rounded-2xl'>Track Your Parcel</button>
                        <button className='text-white mx-2 p-2 font-bold rounded-full -rotate-45 bg-black'><FaArrowRight /></button>
                        <button className='px-2 py-1 rounded-2xl font-bold cursor-pointer'>Be a Rider</button>
                    </div>
                    <p className="legend">Legend 3</p>
                </div>
            </Carousel>

            {/* <div className=''>
                <button className='font-semibold text-lg px-3 py-1 bg-primary rounded-2xl'>Track Your Parcel</button>
                <button className='text-white mx-2 p-2 font-bold rounded-full -rotate-45 bg-black'><FaArrowRight /></button>
                <button className='px-2 py-1 rounded-2xl font-bold cursor-pointer'>Be a Rider</button>
            </div> */}
        </div>
    )
}
