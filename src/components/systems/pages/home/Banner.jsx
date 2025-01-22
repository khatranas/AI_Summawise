import React from 'react'
import Button from '../../../../Button';
import { useNavigate } from 'react-router-dom';

export const Banner = () => {
    const navigate = useNavigate()

    // const Test = async () => {
    //     const payload = {
    //         email: "string123123@yopmail.com",
    //         password: "string"
    //     }
    //     const handleLogin = await axiosApi.login(payload)
    //     console.log("🚀 ~ Test ~ handleLogin:", handleLogin)
    // }

    return (
        <div className="grid grid-cols-2 gap-8 items-center p-4">
            <div>
                <h2 className="text-6xl font-bold">SummaWise</h2>
                <div className="flex flex-col justify-center">
                    <h2 className="text-5xl font-bold my-4 leading-tight">
                        Ôn tập cấp tốc cho kì thi<br />
                    </h2>
                    <p className="mt-2 text-gray-600">Khám phá kho đề ôn tập chỉ với 1.000đ/ngày</p>
                </div>
                <Button onClick={() => navigate('/generateQuestions')} className="mt-4 text-white font-bold rounded-3xl px-5 bg-primaryColor inline-flex justify-center items-center w-auto">
                    Học ngay
                </Button>
            </div>
            <div className="flex justify-center">
                <img
                    className="w-full h-full object-contain rounded-md"
                    src="https://cdn.s99.vn/ss1/prod/product/e3fb25f77ed8e4b57082480b637c5c16.jpg"
                    alt="banner"
                />
            </div>
        </div>
    )
}
