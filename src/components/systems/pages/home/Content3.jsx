import { Carousel } from 'antd'
import React from 'react'
import { reviews } from '../../../../data/team-data'
import backgroundImage from "../../../../assets/img/background-1.jpg"

const Content3 = () => {
    return (
        <div className="relative reviews-section py-20">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat filter blur-lg"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            ></div>
            <div className="absolute inset-0 bg-white opacity-10"></div>
            <div className="relative container mx-auto px-4">
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-bold text-white font-serif">
                        Người dùng nói về chúng tôi
                    </h2>
                </div>
                <Carousel
                    autoplay
                    dots={true}
                    slidesToShow={3}
                    responsive={[
                        { breakpoint: 900, settings: { slidesToShow: 2 } },
                        { breakpoint: 640, settings: { slidesToShow: 1 } },
                    ]}
                >
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className="px-4 py-20 transform transition-transform duration-300 hover:-translate-y-2"
                        >
                            <div className="bg-white p-8 rounded-lg shadow-lg">
                                <div className="flex items-center mb-4">
                                    <img
                                        src={review.image}
                                        alt={review.name}
                                        className="w-12 h-12 rounded-full mr-3"
                                    />
                                    <div>
                                        <h4 className="font-semibold text-gray-800">
                                            {review.name}
                                        </h4>
                                    </div>
                                </div>
                                <p className="text-gray-700">"{review.review}"</p>
                                <div className="mt-4 text-yellow-500">
                                    {"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}
                                </div>
                            </div>
                        </div>
                    ))}
                </Carousel>
            </div>
        </div>
    )
}

export default Content3