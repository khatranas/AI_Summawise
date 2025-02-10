import { useState } from "react";
import { Avatar, Typography, Input } from "@material-tailwind/react";
import team5 from '../assets/img/team-5.png';
import Button from "../Button";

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
        <section className="relative bg-white py-16 min-h-screen flex justify-center items-center">
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-full">
                <div className="flex flex-col items-center gap-4">
                    <Avatar src={team5} alt="Profile picture" size="xl" className="border-2 border-blue-500" />
                    <Typography variant="h4" className="font-bold">{name}</Typography>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <Typography className="font-medium text-gray-600">Tên:</Typography>
                        <Input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={!isEditable}
                            className="border rounded-lg px-3 py-2 w-full"
                        />
                    </div>
                    <div>
                        <Typography className="font-medium text-gray-600">Email:</Typography>
                        <Input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={!isEditable}
                            className="border rounded-lg px-3 py-2 w-full"
                        />
                    </div>
                    <div>
                        <Typography className="font-medium text-gray-600">Mật khẩu:</Typography>
                        <Input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={!isEditable}
                            className="border rounded-lg px-3 py-2 w-full"
                        />
                    </div>
                    <div>
                        <Typography className="font-medium text-gray-600">Đơn vị học tập/ làm việc:</Typography>
                        <Input
                            type="text"
                            value={unit}
                            onChange={(e) => setUnit(e.target.value)}
                            disabled={!isEditable}
                            className="border rounded-lg px-3 py-2 w-full"
                        />
                    </div>
                    <div>
                        <Typography className="font-medium text-gray-600">Ngày tham gia:</Typography>
                        <Input
                            type="text"
                            value={joinDate}
                            disabled
                            className="border rounded-lg px-3 py-2 w-full bg-gray-200 cursor-not-allowed"
                        />
                    </div>
                </div>

                <div className="mt-6 flex justify-end space-x-4">
                    {!isEditable ? (
                        <Button onClick={handleEdit} className="px-4 py-2 w-auto bg-primaryColor text-white">
                            Chỉnh sửa
                        </Button>
                    ) : (
                        <Button onClick={handleSave} className="px-4 py-2 w-auto bg-white border border-primaryColor text-primaryColor">
                            Lưu
                        </Button>
                    )}
                </div>
            </div>
        </section>
    );
}

export default Profile;


