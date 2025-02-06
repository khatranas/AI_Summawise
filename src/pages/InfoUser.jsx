// import React, { useState } from 'react';
// import Button from '../Button';
// import { useNavigate } from 'react-router-dom';
// import iconEye from '../assets/icons/eye.svg';
// import iconEyeInvisible from '../assets/icons/eye-invisibles.svg';

// export const Profile = () => {
//     const navigate = useNavigate();
//     const [name, setName] = useState('Tran');
//     const [email, setEmail] = useState('tran1234@gmail.com');
//     const [password, setPassword] = useState('123456');
//     const [unit, setUnit] = useState('Đại học Văn Lang');
//     const [joinDate, setJoinDate] = useState('18/01/2025');
//     const [isEditable, setIsEditable] = useState(false);
//     const [toggleShowPassword, setToggleShowPassword] = useState(false);

//     const handleEdit = () => {
//         setIsEditable(true);
//     };

//     const handleSave = () => {
//         setIsEditable(false);
//         navigate('/');
//     };

//     const togglePasswordVisibility = () => {
//         setToggleShowPassword((prev) => !prev);
//     };

//     return (
//         <div className="min-h-screen flex items-center justify-center">
//             <div className="w-[90%] h-4/5 p-8 border border-gray-300 rounded-lg flex flex-col">
//                 <h3 className="text-center text-xl font-bold mb-16">Thông tin tài khoản</h3>
//                 <div className="grid grid-cols-3 gap-8 mb-10">
//                     <div className="flex flex-col items-center">
//                         <h3 className="text-center text-base">Ảnh đại diện</h3>
//                         <img
//                             src="https://storage.googleapis.com/pangocdp-images/p-act/public/c9385ae058a24a129175d183ec46711e.png"
//                             alt="Avatar"
//                             className="rounded-full w-28 h-28 mt-4 border-2 border-primaryColor"
//                         />
//                     </div>
//                     <div className="flex flex-col col-span-2">
//                         <div className="w-full mb-4">
//                             <label className="block mb-1">Tên:</label>
//                             <input
//                                 type="text"
//                                 value={name}
//                                 onChange={(e) => setName(e.target.value)}
//                                 disabled={!isEditable}
//                                 className="w-full p-2 mb-2 border rounded-md"
//                             />
//                         </div>
//                         <div className="w-full mb-4">
//                             <label className="block mb-1">Email:</label>
//                             <input
//                                 type="email"
//                                 value={email}
//                                 onChange={(e) => setEmail(e.target.value)}
//                                 disabled={!isEditable}
//                                 className="w-full p-2 mb-2 border rounded-md"
//                             />
//                         </div>
//                         <div className="w-full mb-4 relative">
//                             <label className="block mb-1">Password:</label>
//                             <div className="relative">
//                                 <input
//                                     type={toggleShowPassword ? 'text' : 'password'}
//                                     value={password}
//                                     onChange={(e) => setPassword(e.target.value)}
//                                     disabled={!isEditable}
//                                     className="w-full p-2 border rounded-md pr-12"
//                                 />
//                                 <div
//                                     className="absolute top-1/2 right-3 transform -translate-y-1/2 cursor-pointer"
//                                     onClick={togglePasswordVisibility}
//                                 >
//                                     {toggleShowPassword ? (
//                                         <img src={iconEyeInvisible} alt="eye-invisible" />
//                                     ) : (
//                                         <img src={iconEye} alt="eye" />
//                                     )}
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="w-full mb-4">
//                             <label className="block mb-1">Đơn vị học tập/ làm việc:</label>
//                             <input
//                                 type="text"
//                                 value={unit}
//                                 onChange={(e) => setUnit(e.target.value)}
//                                 disabled={!isEditable}
//                                 className="w-full p-2 mb-2 border rounded-md"
//                             />
//                         </div>
//                         <div className="w-full mb-4">
//                             <label className="block mb-1">Ngày tham gia:</label>
//                             <input
//                                 type="text"
//                                 value={joinDate}
//                                 disabled
//                                 className="w-full p-2 mb-2 border rounded-md"
//                             />
//                         </div>
//                     </div>
//                 </div>
//                 <div className="flex justify-end w-full mt-6">
//                     <Button
//                         onClick={handleEdit}
//                         className="px-4 py-2 bg-primaryColor text-white rounded-md mr-4 inline-flex justify-center items-center w-auto"
//                     >
//                         Chỉnh sửa thông tin
//                     </Button>
//                     <Button
//                         onClick={handleSave}
//                         className="px-4 py-2 border border-primaryColor text-primaryColor bg-white rounded-md inline-flex justify-center items-center w-auto"
//                     >
//                         Lưu
//                     </Button>
//                 </div>
//             </div>
//         </div>
//     );
// };

import { Avatar, Typography, Button } from "@material-tailwind/react";
import {
    MapPinIcon,
    BriefcaseIcon,
    BuildingLibraryIcon,
} from "@heroicons/react/24/solid";
import { Footer } from "@/widgets/layout";
import team5 from '../assets/img/team-5.png'

export function Profile() {
    return (
        <>
            <section className="relative block h-[50vh]">
                <div className="bg-profile-background absolute top-0 h-full w-full bg-[url('/img/background-3.png')] bg-cover bg-center scale-105" />
                <div className="absolute top-0 h-full w-full bg-[#3289FF]/60 bg-cover bg-center" />
            </section>
            <section className="relative bg-white py-16">
                <div className="relative mb-6 -mt-40 flex w-full px-4 min-w-0 flex-col break-words bg-white">
                    <div className="container mx-auto">
                        <div className="flex flex-col lg:flex-row justify-between">
                            <div className="relative flex gap-6 items-start">
                                <div className="-mt-20 w-40">
                                    <Avatar
                                        src={team5}
                                        alt="Profile picture"
                                        variant="circular"
                                        className="h-full w-full"
                                    />
                                </div>
                                <div className="flex flex-col mt-2">
                                    <Typography variant="h4" color="blue-gray">
                                        Jenna Stones
                                    </Typography>
                                    <Typography variant="paragraph" color="gray" className="!mt-0 font-normal">jena@mail.com</Typography>
                                </div>
                            </div>

                            <div className="mt-10 mb-10 flex lg:flex-col justify-between items-center lg:justify-end lg:mb-0 lg:px-4 flex-wrap lg:-mt-5">
                                <Button className="bg-gray-900 w-fit lg:ml-auto">Conntect</Button>
                                <div className="flex justify-start py-4 pt-8 lg:pt-4">
                                    <div className="mr-4 p-3 text-center">
                                        <Typography
                                            variant="lead"
                                            color="blue-gray"
                                            className="font-bold uppercase"
                                        >
                                            22
                                        </Typography>
                                        <Typography
                                            variant="small"
                                            className="font-normal text-blue-gray-500"
                                        >
                                            Friends
                                        </Typography>
                                    </div>
                                    <div className="mr-4 p-3 text-center">
                                        <Typography
                                            variant="lead"
                                            color="blue-gray"
                                            className="font-bold uppercase"
                                        >
                                            10
                                        </Typography>
                                        <Typography
                                            variant="small"
                                            className="font-normal text-blue-gray-500"
                                        >
                                            Photos
                                        </Typography>
                                    </div>
                                    <div className="p-3 text-center lg:mr-4">
                                        <Typography
                                            variant="lead"
                                            color="blue-gray"
                                            className="font-bold uppercase"
                                        >
                                            89
                                        </Typography>
                                        <Typography
                                            variant="small"
                                            className="font-normal text-blue-gray-500"
                                        >
                                            Comments
                                        </Typography>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="-mt-4 container space-y-2">
                            <div className="flex items-center gap-2">
                                <MapPinIcon className="-mt-px h-4 w-4 text-blue-gray-500" />
                                <Typography className="font-medium text-blue-gray-500">
                                    Los Angeles, California
                                </Typography>
                            </div>
                            <div className="flex items-center gap-2">
                                <BriefcaseIcon className="-mt-px h-4 w-4 text-blue-gray-500" />
                                <Typography className="font-medium text-blue-gray-500">
                                    Solution Manager - Creative Tim Officer
                                </Typography>
                            </div>
                            <div className="flex items-center gap-2">
                                <BuildingLibraryIcon className="-mt-px h-4 w-4 text-blue-gray-500" />
                                <Typography className="font-medium text-blue-gray-500">
                                    University of Computer Science
                                </Typography>
                            </div>
                        </div>
                        <div className="mb-10 py-6">
                            <div className="flex w-full flex-col items-start lg:w-1/2">
                                <Typography className="mb-6 font-normal text-blue-gray-500">
                                    An artist of considerable range, Jenna the name taken by
                                    Melbourne-raised, Brooklyn-based Nick Murphy writes,
                                    performs and records all of his own music, giving it a
                                    warm, intimate feel with a solid groove structure. An
                                    artist of considerable range.
                                </Typography>
                                <Button variant="text">Show more</Button>
                            </div>
                        </div>
                    </div>


                </div>
            </section>
            <div className="bg-white">
                <Footer />
            </div>

        </>
    );
}

export default Profile;

