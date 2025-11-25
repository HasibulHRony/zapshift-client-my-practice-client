import React from 'react'
import deliveryVan from '../../assets/delivery-van.png'

export const HowItWorks = () => {
    return (
        <div>
            <h2 className='text-secondary text-center font-bold text-xl my-6'>How It Works</h2>
            <div className='m-4 mt-0 p-4 mx-auto md:m-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>

                <div className='p-4 bg-white rounded-2xl shadow-xl'>
                    <img className='h-12 w-12 mt-4' src={deliveryVan} alt="" />
                    <h3 className='font-semibold text-secondary mt-4'>Booking Pick & Drop</h3>
                    <p className='text-sm my-4'>From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
                <div className='p-4 bg-white rounded-2xl shadow-xl'>
                    <img className='h-12 w-12 mt-4' src={deliveryVan} alt="" />
                    <h3 className='font-semibold text-secondary mt-4'>Cash On Delivery</h3>
                    <p className='text-sm my-4'>From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
                <div className='p-4 bg-white rounded-2xl shadow-xl'>
                    <img className='h-12 w-12 mt-4' src={deliveryVan} alt="" />
                    <h3 className='font-semibold text-secondary mt-4'>Booking SME & Corporate</h3>
                    <p className='text-sm my-4'>From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
                <div className='p-4 bg-white rounded-2xl shadow-xl'>
                    <img className='h-12 w-12 mt-4' src={deliveryVan} alt="" />
                    <h3 className='font-semibold text-secondary mt-4'>Delivery Hub</h3>
                    <p className='text-sm my-4'>From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
            </div>
        </div>
    )
}
