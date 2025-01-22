import  { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Header = () => {
    const navigate = useNavigate();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleAvatarClick = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleLoginClick = () => {
        localStorage.removeItem('accessToken');
        navigate('/login');
    };

    const handleAccountInfoClick = () => {
        navigate('/info');
    };

    return (
        <div className="flex justify-end relative bg-primaryColor">
            <div className='p-2'>
                <img onClick={handleAvatarClick} src="https://storage.googleapis.com/pangocdp-images/p-act/public/c9385ae058a24a129175d183ec46711e.png" alt="Avatar" className="w-12 h-12 rounded-full border-2 border-white" />

<<<<<<< HEAD
                {isDropdownOpen && (
                    <div className="absolute right-7 mt-[3px] w-40 bg-white shadow-md rounded-lg border border-gray-300">
                        <ul className="text-sm">
                            <li>
                                <div
                                    onClick={handleLoginClick}
                                    className="block px-4 py-2 text-black hover:text-white hover:bg-primaryColor w-full text-left"
                                >
                                    Đăng nhập
                                </div>
                            </li>
                            <li>
                                <div
                                    onClick={handleAccountInfoClick}
                                    className="block px-4 py-2 text-black hover:text-white hover:bg-primaryColor w-full text-left"
                                >
                                    Thông tin tài khoản
                                </div>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
=======
            {isDropdownOpen && (
                <div className="absolute right-5 mt-[50px] w-40 bg-white shadow-md rounded-lg border border-gray-300">
                    <ul className="text-sm">
                        
                        <li>
                            <div
                                onClick={handleAccountInfoClick}
                                className="block px-4 py-2 text-black hover:text-white hover:bg-primaryColor w-full text-left"
                            >
                                Thông tin tài khoản
                            </div>
                        </li>
                        <li>
                            <div
                                onClick={handleLoginClick}
                                className="block px-4 py-2 text-black hover:text-white hover:bg-primaryColor w-full text-left"
                            >
                                Đăng xuất
                            </div>
                        </li>
                    </ul>
                </div>
            )}
>>>>>>> 5194f6012ad91c5675ab14bb0fa25564ba9b2990
        </div>
    );
};
