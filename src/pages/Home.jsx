import React from 'react'
import { Banner } from '../components/systems/pages/home/Banner'
import { Header } from '../components/systems/pages/home/Header'
// import { Swiper } from '../components/systems/pages/home/Swiper'

export const Home = () => {
    return (
        <div className='h-screen bg-white p-5'>
            <Header />
            <Banner />
            {/* <Swiper /> */}
        </div>
    )
}
