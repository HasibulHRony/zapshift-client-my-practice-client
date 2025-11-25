import React from 'react'
import logoImg from '../../assets/logo.png'
export const Logo = () => {
    return (
        <div className='flex items-end justify-center'>
            <img src={logoImg} alt="" />
            <h3 className='text-3xl font-bold -mx-3'>zapShift</h3>
        </div>
    )
}
