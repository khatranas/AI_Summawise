import { useState, useEffect } from "react";
import { Upload, message } from "antd";
import { LoadingOutlined, PlusOutlined } from "@ant-design/icons";
import { useForm } from "react-hook-form";
import Button from "../common/Button";
import { useGetProfileQuery } from "../network/api/profile";
import { axiosApi } from "../network/api/api";
import { formatDate } from "../utils/format";
import { Avatar, Box } from "@mui/material";

export function Profile() {
    const { register, handleSubmit } = useForm();
    const [isEditable, setIsEditable] = useState(false);
    const [imageUrl, setImageUrl] = useState(null);
    const [loading, setLoading] = useState(false);
    const { data } = useGetProfileQuery();

    const handleEdit = () => setIsEditable(true);
    const handleSave = async (data) => {
        try {
            const response = await axiosApi.postProfile({
                name: data.name,
                password: data.password,
            });
            console.log('response', response)
            message.success("Thông tin hồ sơ đã được cập nhật!");
            setIsEditable(false);
        } catch (error) {
            message.error("Cập nhật thất bại, vui lòng thử lại.");
        }
    };

    const handleChange = (info) => {
        if (info.file.status === "uploading") {
            setLoading(true);
            return;
        }
        if (info.file.status === "done") {
            const newImageUrl = URL.createObjectURL(info.file.originFileObj);
            setImageUrl(newImageUrl);
            setLoading(false);
            message.success("Tải ảnh lên thành công!");
        } else if (info.file.status === "error") {
            setLoading(false);
            message.error("Tải ảnh lên thất bại!");
        }
    };

    const beforeUpload = (file) => {
        const isJpgOrPng = file.type === "image/jpeg" || file.type === "image/png";
        if (!isJpgOrPng) {
            message.error("Bạn chỉ có thể tải lên file JPG hoặc PNG!");
            return false;
        }
        const isLt1M = file.size / 1024 / 1024 < 1;
        if (!isLt1M) {
            message.error("Dung lượng ảnh phải nhỏ hơn 1MB!");
            return false;
        }
        return true;
    };

    const stringToColor = (string) => {
        let hash = 0;
        for (let i = 0; i < string.length; i++) {
            hash = string.charCodeAt(i) + ((hash << 5) - hash);
        }
        let color = "#";
        for (let i = 0; i < 3; i++) {
            const value = (hash >> (i * 8)) & 0xff;
            color += ("00" + value.toString(16)).slice(-2);
        }
        return color;
    };

    const name = data?.name || "";
    const firstLetter = name.charAt(0).toUpperCase();

    return (
        <section className="relative bg-neutral-100 py-16 min-h-screen flex justify-center items-center">
            <div className="bg-white h-[70%] p-8 w-[70%] max-w-full mt-20">
                <div className="font-medium text-2xl">Hồ sơ của tôi</div>
                <div className="text-[#555]">Quản lý thông tin hồ sơ để bảo mật tài khoản</div>
                <hr className="mt-5 mb-10" />
                <form onSubmit={handleSubmit(handleSave)}>
                    <div className="grid grid-cols-[70%_auto_30%] px-28 items-center">
                        <div className="grid grid-cols-1 gap-8">
                            <div>
                                <label className="font-medium text-gray-600">Tên:</label>
                                <input
                                    {...register("name")}
                                    disabled={!isEditable}
                                    className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primaryColor"
                                    defaultValue={data?.name}
                                />
                            </div>
                            <div>
                                <label className="font-medium text-gray-600">Email:</label>
                                <input
                                    {...register("email")}
                                    disabled={!isEditable}
                                    className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primaryColor"
                                    defaultValue={data?.email}
                                />
                            </div>
                            <div>
                                <label className="font-medium text-gray-600">Mật khẩu:</label>
                                <input
                                    {...register("password")}
                                    type="password"
                                    disabled={!isEditable}
                                    className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primaryColor"
                                    defaultValue={data?.password}

                                />
                            </div>
                            {/* <div>
                                <label className="font-medium text-gray-600">Đơn vị học tập/ làm việc:</label>
                                <input
                                    type="text"
                                    value={unit}
                                    onChange={(e) => setUnit(e.target.value)}
                                    disabled={!isEditable}
                                    className="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-primaryColor"
                                />
                            </div> */}
                            <div>
                                <label className="font-medium text-gray-600">Ngày tham gia:</label>
                                <input
                                    type="text"
                                    value={formatDate(data?.joinDate)}
                                    disabled
                                    className="border rounded-lg px-3 py-2 w-full bg-gray-200 cursor-not-allowed"
                                />
                            </div>
                        </div>
                        <div className="h-full border-l-2 border-neutral-100 mx-8"></div>
                        <div className="flex flex-col items-center gap-3">
                            {/* <Upload
                                name="avatar"
                                listType="picture-circle"
                                className="avatar-uploader"
                                showUploadList={false}
                                beforeUpload={beforeUpload}
                                onChange={handleChange}
                            >
                                {imageUrl ? (
                                    <img src={imageUrl} alt="avatar" className="w-28 h-28 rounded-full border-4 border-primaryColor" />
                                ) : (
                                    <div>
                                        {loading ? <LoadingOutlined /> : <PlusOutlined />}
                                        <div style={{ marginTop: 8 }}>Chọn Ảnh</div>
                                    </div>
                                )}
                            </Upload> */}
                            <Avatar sx={{ bgcolor: stringToColor(name), width: 70, height: 70 }}>
                                <Box>
                                    <Avatar sx={{ bgcolor: "white", color: stringToColor(name), width: 20, height: 20, fontSize: 12 }}>
                                        {firstLetter}
                                    </Avatar>
                                </Box>
                            </Avatar>
                            <h4 className="text-xl font-medium text-gray-900">{data?.name}</h4>
                            <div className="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg"
                                    className="text-[#999] w-4 h-4"
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                    <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
                                    <path d="M6 21v-2a4 4 0 0 1 4 -4h4" />
                                    <path d="M15 19l2 2l4 -4" />
                                </svg>
                                <span className="text-[#999] text-sm ml-1">Thành viên bạc</span>
                            </div>
                        </div>
                    </div>
                    <div className="mt-10 flex justify-end space-x-4">
                        {!isEditable ? (
                            <Button onClick={handleEdit} className="px-4 py-2 w-auto bg-primaryColor text-white rounded-lg hover:bg-blue-600 transition">
                                Chỉnh sửa
                            </Button>
                        ) : (
                            <button type="submit" className="px-4 py-2 w-auto bg-primaryColor text-white rounded-lg hover:bg-blue-600 transition">
                                Lưu
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </section>
    );
}

export default Profile;
