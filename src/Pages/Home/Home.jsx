import React from 'react'
import { Banner } from './Banner/Banner'
import { HowItWorks } from '../../Components/HowItWorks/HowItWorks'
import { OurServices } from '../../Components/OurServices/OurServices'
import { Brands } from '../Brands/Brands'
import { Reviews } from './Reviews/Reviews'

const reviewsPromise = fetch('/reviews.json').then(res=>res.json())
export const Home = () => {
  
  return (
    <div>
      <Banner></Banner>
      <HowItWorks></HowItWorks>
      <OurServices></OurServices>
      <Brands></Brands>
      <Reviews reviewsPromise={reviewsPromise}></Reviews>
    </div>
  )
}
