import React from 'react'
import Video from '../../../../assets/video/video.mp4'
import { useNavigate } from 'react-router-dom'

export const Banner = () => {
    const navigate = useNavigate()

    return (
        <div className="relative w-full h-screen overflow-hidden">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
            >
                <source src={Video} type="video/mp4" />
                Trình duyệt của bạn không hỗ trợ thẻ video.
            </video>
            <div className="absolute inset-0 bg-black bg-opacity-40 backdrop-blur-sm"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <h1 className="text-white text-8xl font-bold transition-transform duration-500 transform hover:scale-105">
                    SUMMAWISE
                </h1>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-10">
                    <div
                        onClick={() => navigate('/summaryText')}
                        className="flex flex-col items-center justify-center text-white text-xl font-bold text-center border border-white px-28 py-20 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:border-primaryColor"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-12 h-12"
                        >
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                            <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" />
                            <path d="M9 17h6" />
                            <path d="M9 13h6" />
                        </svg>
                        <p className="mt-4">TÓM TẮT VĂN BẢN</p>
                    </div>
                    <div
                        onClick={() => navigate('/generate')}
                        className="flex flex-col items-center justify-center text-white text-xl font-bold text-center border border-white px-28 py-20 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:border-primaryColor"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-12 h-12"
                        >
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M15 21h-9a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6" />
                            <path d="M9 18h5" />
                            <path d="M19 22v.01" />
                            <path d="M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483" />
                        </svg>
                        <p className="mt-4">TẠO CÂU HỎI ÔN TẬP</p>
                    </div>
                    <div
                        onClick={() => navigate('/login')}
                        className="flex flex-col items-center justify-center text-white text-xl font-bold text-center border border-white px-36 py-20 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:border-primaryColor"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-12 h-12"
                        >
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M9 8v-2a2 2 0 0 1 2 -2h7a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2v-2" />
                            <path d="M3 12h13l-3 -3" />
                            <path d="M13 15l3 -3" />
                        </svg>
                        <p className="mt-4">ĐĂNG NHẬP</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
