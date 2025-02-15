import { useState } from "react";
import team5 from '../assets/img/team-5.png';
import Button from "../common/Button";

export function Profile() {
    const [name, setName] = useState("Jenna Stones");
    const [email, setEmail] = useState("jena@mail.com");
    const [password, setPassword] = useState("123456");
    const [unit, setUnit] = useState("University of Computer Science");
    const [joinDate] = useState("18/01/2025");
    const [isEditable, setIsEditable] = useState(false);

    const handleEdit = () => setIsEditable(true);
    const handleSave = () => setIsEditable(false);

    return (
        <section className="relative bg-neutral-100 py-16 min-h-screen flex justify-center items-center">
            <div className="bg-white h-[70%] p-8 w-[70%] max-w-full">
                <div className="font-medium text-2xl">Hồ sơ của tôi</div>
                <div className="text-[#555]">Quản lý thông tin hồ sơ để bảo mật tài khoản</div>
                <hr className="mt-5 mb-10" />
                <div className="grid grid-cols-[70%_auto_30%] px-28 items-center">
                    <div className="grid grid-cols-1 gap-8">
                        <div>
                            <label className="font-medium text-gray-600">Tên:</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={!isEditable}
                                className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primaryColor"
                            />
                        </div>
                        <div>
                            <label className="font-medium text-gray-600">Email:</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={!isEditable}
                                className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primaryColor"
                            />
                        </div>
                        <div>
                            <label className="font-medium text-gray-600">Mật khẩu:</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={!isEditable}
                                className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primaryColor"
                            />
                        </div>
                        <div>
                            <label className="font-medium text-gray-600">Đơn vị học tập/ làm việc:</label>
                            <input
                                type="text"
                                value={unit}
                                onChange={(e) => setUnit(e.target.value)}
                                disabled={!isEditable}
                                className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primaryColor"
                            />
                        </div>
                        <div>
                            <label className="font-medium text-gray-600">Ngày tham gia:</label>
                            <input
                                type="text"
                                value={joinDate}
                                disabled
                                className="border rounded-lg px-3 py-2 w-full bg-gray-200 cursor-not-allowed"
                            />
                        </div>
                    </div>

                    {/* Thanh phân cách đứng */}
                    <div className="h-full border-l-2 border-gray-300 mx-6"></div>

                    {/* Cột bên phải */}
                    <div className="flex flex-col items-center gap-3">
                        <img src={team5} alt="Profile" className="w-28 h-28 rounded-full border-4 border-primaryColor" />
                        <h4 className="text-xl font-medium text-gray-900">{name}</h4>
                        <Button className="border border-neutral-300 bg-white text-black w-fit px-5 py-2">
                            Chọn Ảnh
                        </Button>
                        <span className="text-[#999]">Dụng lượng file tối đa 1 MB <br /> Định dạng:.JPEG, .PNG</span>
                    </div>
                </div>


                {/* <div className="mt-6 flex justify-end space-x-4">
                    {!isEditable ? (
                        <Button onClick={handleEdit} className="px-4 py-2 w-auto bg-primaryColor text-white rounded-lg hover:bg-blue-600 transition">
                            Chỉnh sửa
                        </Button>
                    ) : (
                        <button onClick={handleSave} className="px-4 py-2 w-auto bg-white border border-primaryColor text-primaryColor rounded-lg hover:bg-blue-100 transition">
                            Lưu
                        </button>
                    )}
                </div> */}
            </div>
        </section>
    );
}

export default Profile;
