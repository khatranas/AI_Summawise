import React from 'react'
import featuresData from '../../../../data/features-data'
import { Card, Typography } from 'antd'

export const Content2 = () => {
    return (
        <div className="bg-neutral-200 p-20">
            <div className="container mx-auto grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuresData.map(({ title, description, icon }) => (
                    <div
                        key={title}
                        className="shadow-md p-10 transform transition-transform duration-300 hover:-translate-y-2 bg-white hover:border hover:border-primaryColor rounded-lg text-center"
                    >
                        <img src={icon} alt={title} className=" w-20 h-20 mb-5 mx-auto" />
                        <div className="text-2xl font-bold mb-5">{title}</div>
                        <div>{description}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}
