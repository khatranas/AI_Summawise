import React, { useState } from 'react';
import Button from '../Button';
import { useNavigate } from 'react-router-dom';
import iconEye from '../assets/icons/eye.svg';
import iconEyeInvisible from '../assets/icons/eye-invisibles.svg';

export const Profile = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('Tran');
    const [email, setEmail] = useState('tran1234@gmail.com');
    const [password, setPassword] = useState('123456');
    const [unit, setUnit] = useState('Đại học Văn Lang');
    const [joinDate, setJoinDate] = useState('18/01/2025');
    const [isEditable, setIsEditable] = useState(false);
    const [toggleShowPassword, setToggleShowPassword] = useState(false);

    const handleEdit = () => {
        setIsEditable(true);
    };

    const handleSave = () => {
        setIsEditable(false);
        navigate('/');
    };

    const togglePasswordVisibility = () => {
        setToggleShowPassword((prev) => !prev);
    };

    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-[90%] h-4/5 p-8 border border-gray-300 rounded-lg flex flex-col">
                <h3 className="text-center text-xl font-bold mb-16">Thông tin tài khoản</h3>
                <div className="grid grid-cols-3 gap-8 mb-10">
                    <div className="flex flex-col items-center">
                        <h3 className="text-center text-base">Ảnh đại diện</h3>
                        <img
                            src="https://storage.googleapis.com/pangocdp-images/p-act/public/c9385ae058a24a129175d183ec46711e.png"
                            alt="Avatar"
                            className="rounded-full w-28 h-28 mt-4 border-2 border-primaryColor"
                        />
                    </div>
                    <div className="flex flex-col col-span-2">
                        <div className="w-full mb-4">
                            <label className="block mb-1">Tên:</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={!isEditable}
                                className="w-full p-2 mb-2 border rounded-md"
                            />
                        </div>
                        <div className="w-full mb-4">
                            <label className="block mb-1">Email:</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={!isEditable}
                                className="w-full p-2 mb-2 border rounded-md"
                            />
                        </div>
                        <div className="w-full mb-4 relative">
                            <label className="block mb-1">Password:</label>
                            <div className="relative">
                                <input
                                    type={toggleShowPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={!isEditable}
                                    className="w-full p-2 border rounded-md pr-12"
                                />
                                <div
                                    className="absolute top-1/2 right-3 transform -translate-y-1/2 cursor-pointer"
                                    onClick={togglePasswordVisibility}
                                >
                                    {toggleShowPassword ? (
                                        <img src={iconEyeInvisible} alt="eye-invisible" />
                                    ) : (
                                        <img src={iconEye} alt="eye" />
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="w-full mb-4">
                            <label className="block mb-1">Đơn vị học tập/ làm việc:</label>
                            <input
                                type="text"
                                value={unit}
                                onChange={(e) => setUnit(e.target.value)}
                                disabled={!isEditable}
                                className="w-full p-2 mb-2 border rounded-md"
                            />
                        </div>
                        <div className="w-full mb-4">
                            <label className="block mb-1">Ngày tham gia:</label>
                            <input
                                type="text"
                                value={joinDate}
                                disabled
                                className="w-full p-2 mb-2 border rounded-md"
                            />
                        </div>
                    </div>
                </div>
                <div className="flex justify-end w-full mt-6">
                    <Button
                        onClick={handleEdit}
                        className="px-4 py-2 bg-primaryColor text-white rounded-md mr-4 inline-flex justify-center items-center w-auto"
                    >
                        Chỉnh sửa thông tin
                    </Button>
                    <Button
                        onClick={handleSave}
                        className="px-4 py-2 border border-primaryColor text-primaryColor bg-white rounded-md inline-flex justify-center items-center w-auto"
                    >
                        Lưu
                    </Button>
                </div>
            </div>
        </div>
    );
};
