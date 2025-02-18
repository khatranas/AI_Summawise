import React from 'react';
import OK from '../assets/image/ok.png';
import { NavLink } from 'react-router-dom';

export const ResultSignUp = () => {
    return (
        <div className="h-screen flex flex-col items-center justify-center bg-white text-center px-4">
            <img src={OK} alt="thanks" className="w-[80%] mb-6 h-[200px] object-cover rounded-xl" />
            <div className="text-3xl font-bold mb-2 mt-5">Cảm ơn bạn đã đăng ký</div>
            <div className="text-gray-600">Link xác nhận đã được gửi về email của bạn</div>
            <div className="mt-2">
                <NavLink
                    to="/"
                    className="text-primaryColor cursor-pointer hover:underline"
                >
                    Nếu chưa nhận được email, vui lòng liên hệ chúng tôi!
                </NavLink>
            </div>
        </div>
    );
};
