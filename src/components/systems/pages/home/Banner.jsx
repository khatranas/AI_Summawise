import { Button } from "antd";
import React from 'react'
import { Login } from "../../../../modules/api/api";

export const Banner = () => {
    const Test = async () => {
     const payload = {
       email: "string123123@yopmail.com",
       password: "string"
     }
    const handleLogin = await Login.login(payload)
    console.log("🚀 ~ Test ~ handleLogin:", handleLogin)

    }

    return (
        <div className="grid grid-cols-2 gap-8 items-center">
            <div>
                <h2 className="text-3xl font-bold">SummaWise</h2>
                <div className="flex flex-col justify-center">
                    <h2 className="text-6xl font-bold my-4 leading-tight">
                        Luyện cấp tốc <br />
                        <span className="block">cho kì thi Huyện</span>
                    </h2>
                    <p className="mt-2 text-gray-600">Khám phá kho đề ôn tập chỉ với 1.000đ/ngày</p>
                    <Button className="mt-4 w-36 text-white bg-red-500 flex">
                        Xem ngay
                        <svg xmlns="http://www.w3.org/2000/svg" className='ml-1 w-6 h-6' fill="none" viewBox="0 0 24 24"><path fill="currentColor" d="m10.837 12.36-.002-.353c0-1.472.086-2.814.216-3.688l.114-.544c.063-.288.146-.616.233-.784A1.815 1.815 0 0 1 13 6h.057c.433.014 1.343.394 1.343.408 1.464.614 4.288 2.468 5.593 3.79l.38.396c.098.108.21.235.28.334.23.306.346.685.346 1.064 0 .423-.13.816-.375 1.138l-.39.42-.087.09c-1.184 1.283-4.274 3.382-5.89 4.024l-.245.094c-.294.105-.705.23-.955.242a2 2 0 0 1-.91-.22 1.886 1.886 0 0 1-.808-.904c-.101-.262-.26-1.05-.26-1.064-.147-.794-.231-2.047-.243-3.451ZM3 12a1.51 1.51 0 0 1 1.503-1.518l3.7.327c.65 0 1.179.533 1.179 1.19 0 .66-.528 1.191-1.18 1.191l-3.699.328A1.51 1.51 0 0 1 3 12Z"></path></svg>
                    </Button>
                </div>
            </div>
            <div className="flex justify-center">
                <img
                    className="w-full h-full object-contain"
                    src="https://trangnguyen.edu.vn/assets/hero-38-7f61b9ea.png"
                    alt="banner"
                />
            </div>
            <Button onClick={Test} >
                sd
            </Button>
        </div>
    )
}
