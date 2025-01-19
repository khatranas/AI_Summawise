import React from 'react'
import { Banner } from '../components/systems/pages/home/Banner'
import { Header } from '../components/systems/pages/home/Header'

export const Home = () => {
    return (
        <div className='h-screen bg-white p-4'>
            <Header />
            <Banner />
        </div>
    )
}
