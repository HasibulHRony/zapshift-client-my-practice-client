import React from 'react'
import serviceImg from '../../assets/service.png'


export const OurServices = () => {
    return (
        <div className='p-6 my-6 bg-secondary rounded-4xl'>
            <div className=''>
                <h3 className='text-center font-bold text-2xl mt-8 text-white'>Our Services</h3>
                <p className='text-center text-white mt-4'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. <br />From personal packages to business shipments — we deliver on time, every time.</p>
            </div>
            <div className='grid grid-cols-2 md:grid-cols-3 gap-6 p-6 md:p-12'>
                <div className='p-4 rounded-2xl bg-white hover:bg-primary cursor-pointer'>
                    <img className='w-16 h-16 p-4 rounded-full bg-gray-200 mx-auto' src={serviceImg}/>
                    <h3 className='text-center text-secondary font-bold text-lg'>Express  & Standard Delivery</h3>
                    <p className='text-center'>We deliver parcels within 24/72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4/6 hours from pick-up to drop-off.</p>
                </div>
                <div className='p-4 rounded-2xl bg-white hover:bg-primary cursor-pointer'>
                    <img className='w-16 h-16 p-4 rounded-full bg-gray-200 mx-auto' src={serviceImg}/>
                    <h3 className='text-center text-secondary font-bold text-lg'>Express  & Standard Delivery</h3>
                    <p className='text-center'>We deliver parcels within 24/72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4/6 hours from pick-up to drop-off.</p>
                </div>
                <div className='p-4 rounded-2xl bg-white hover:bg-primary cursor-pointer'>
                    <img className='w-16 h-16 p-4 rounded-full bg-gray-200 mx-auto' src={serviceImg}/>
                    <h3 className='text-center text-secondary font-bold text-lg'>Express  & Standard Delivery</h3>
                    <p className='text-center'>We deliver parcels within 24/72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4/6 hours from pick-up to drop-off.</p>
                </div>
                <div className='p-4 rounded-2xl bg-white hover:bg-primary cursor-pointer'>
                    <img className='w-16 h-16 p-4 rounded-full bg-gray-200 mx-auto' src={serviceImg}/>
                    <h3 className='text-center text-secondary font-bold text-lg'>Express  & Standard Delivery</h3>
                    <p className='text-center'>We deliver parcels within 24/72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4/6 hours from pick-up to drop-off.</p>
                </div>
                <div className='p-4 rounded-2xl bg-white hover:bg-primary cursor-pointer'>
                    <img className='w-16 h-16 p-4 rounded-full bg-gray-200 mx-auto' src={serviceImg}/>
                    <h3 className='text-center text-secondary font-bold text-lg'>Express  & Standard Delivery</h3>
                    <p className='text-center'>We deliver parcels within 24/72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4/6 hours from pick-up to drop-off.</p>
                </div>
                <div className='p-4 rounded-2xl bg-white hover:bg-primary cursor-pointer'>
                    <img className='w-16 h-16 p-4 rounded-full bg-gray-200 mx-auto' src={serviceImg}/>
                    <h3 className='text-center text-secondary font-bold text-lg'>Express  & Standard Delivery</h3>
                    <p className='text-center'>We deliver parcels within 24/72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4/6 hours from pick-up to drop-off.</p>
                </div>
            </div>
        </div>
    )
}
