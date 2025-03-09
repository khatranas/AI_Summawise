import { useState } from "react";
import { Calendar, Mail, Package, User, Key, PaintRoller, CheckCircle, Clock, X } from "lucide-react";
import { useGetProfileQuery } from "../network/api/authen";
import moment from "moment/moment";
import Avatar from "react-avatar";
import { useUpdatePasswordMutation, useUpdateProfileMutation } from "../network/api/profile";
import { toast } from "react-toastify";
import ButtonMUI from "../common/Button/Button";
import { axiosApi } from "../network/api/api";

export default function Profile() {
    const { data, refetch } = useGetProfileQuery();
    const [updatePassword] = useUpdatePasswordMutation();
    const [updateProfile] = useUpdateProfileMutation();

    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [showChangeProfileModal, setShowChangeProfileModal] = useState(false);
    // State for password change
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // State for profile update
    const [name, setName] = useState(data?.name || "");
    const [description, setDescription] = useState(data?.description || "");

    // State for seen payment history
    const [showHistoryModal, setShowHistoryModal] = useState(false);
    const [history, setHistory] = useState([]);

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            toast.error("Mật khẩu mới không khớp");
            return;
        }
        try {
            await updatePassword({ oldPassword: currentPassword, newPassword }).unwrap().then(() => {
                toast.success("Đổi mật khẩu thành công");
                setShowPasswordModal(false);
                setCurrentPassword("");
                setNewPassword("");
            });
            setShowPasswordModal(false);
        } catch (err) {
            toast.error(err.data.message);
        }
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        const payload = { name, description };
        try {
            await updateProfile({ payload, uuid: data?._id }).unwrap().then(() => {
                toast.success("Cập nhật thông tin cá nhân thành công");
                refetch();
                setShowChangeProfileModal(false);
            });
        } catch (err) {
            toast.error(err.data.message);
        }
    };

    const handleHistory = async (_id) => {
        setShowHistoryModal(true);
        try {
            const response = await axiosApi.paymentHistory(_id);
            if (response) {
                setHistory(response);
            }
        } catch {
            toast.error("Đã xảy ra lỗi, hãy thử lại!");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 mt-20 to-indigo-100 p-4">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
                <div className="relative h-48 bg-gradient-to-r from-purple-400 to-primaryColor">
                    <div className="absolute -bottom-12 left-8">
                        <Avatar
                            name={data?.name || "Jane Doe"}
                            size="96"
                            round={true}
                            src={data?.profileImage || "/placeholder.svg?height=96&width=96"}
                        />
                    </div>
                </div>

                <div className="p-8 py-16 sm:flex">
                    <div className="sm:w-2/3 pr-8">
                        <h1 className="text-3xl font-bold text-gray-800">{data?.name || "Jane Doe"}</h1>
                        <p className="text-gray-500 mt-4">{data?.description}</p>
                        <div className="mt-6 flex flex-col space-y-4 text-gray-600">
                            <div className="flex items-center">
                                <User className="w-5 h-5 mr-2" />
                                <span>{data?.name || "Jane Doe"}</span>
                            </div>
                            <div className="flex items-center">
                                <Mail className="w-5 h-5 mr-2" />
                                <span>{data?.email || "example@example.com"}</span>
                            </div>
                            <div className="flex items-center">
                                <Calendar className="w-5 h-5 mr-2" />
                                <span>{data?.joinDate ? moment(data?.joinDate).format("DD/MM/YYYY") : "N/A"}</span>
                            </div>
                            <div className="flex items-center">
                                <Package className="w-5 h-5 mr-2" />
                                <span>{data?.package === "free" ? "Gói miễn phí" : "Gói Premium"}</span>
                            </div>
                        </div>
                        <div className="flex space-x-[10px] mt-[20px]">
                            <div className="flex items-center p-[8px_16px] hover:bg-gray-100 rounded-lg border border-gray-200 cursor-pointer" onClick={() => setShowChangeProfileModal(true)}>
                                <PaintRoller className="w-5 h-5 mr-2" />
                                <span className="cursor-pointer">Đổi tài khoản</span>
                            </div>
                            <div className="flex items-center p-[8px_16px] hover:bg-gray-100 rounded-lg border border-gray-200 cursor-pointer" onClick={() => setShowPasswordModal(true)}>
                                <Key className="w-5 h-5 mr-2" />
                                <span className="cursor-pointer">Đổi mật khẩu</span>
                            </div>
                        </div>
                    </div>

                    <div className="sm:w-1/3 mt-8 sm:mt-0">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Hoạt động gần đây</h2>
                        <div className="space-y-4">
                            <button
                                onClick={() => handleHistory(data?._id)}
                                className="p-4 w-full text-left text-gray-600 bg-gray-50 hover:bg-primaryColor hover:text-white transition rounded-lg font-medium shadow-md"
                            >
                                Xem lịch sử thanh toán
                            </button>
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <p className="text-sm text-gray-600 mt-1">Giúp sử dụng nhiều chức năng hơn, được ưu tiên sử dụng không phải ở hàng chờ</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-medium text-gray-700">Chia sẻ</h3>
                                <p className="text-sm text-gray-600 mt-1">Chia sẻ bài quiz chủ đề</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-medium text-gray-700">Hẹn giờ làm bài tập</h3>
                                <p className="text-sm text-gray-600 mt-1">Đặt lịch hẹn lúc 8h tối thứ 7 hàng tuần</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal Đổi mật khẩu */}
            {showPasswordModal && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
                    <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
                        <h2 className="text-2xl font-semibold mb-4">Đổi mật khẩu</h2>
                        <form onSubmit={handlePasswordSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Mật khẩu hiện tại</label>
                                <input
                                    type="password"
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Mật khẩu mới</label>
                                <input
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Xác nhận mật khẩu mới</label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                />
                            </div>
                            <div className="flex justify-end space-x-4">
                                <ButtonMUI option="tertiary" onClick={() => setShowPasswordModal(false)}>
                                    Hủy
                                </ButtonMUI>
                                <ButtonMUI type="submit" option="primary" isLoading={false}>
                                    Lưu
                                </ButtonMUI>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Đổi thông tin cá nhân */}
            {showChangeProfileModal && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
                    <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
                        <h2 className="text-2xl font-semibold mb-4">Cập nhật thông tin cá nhân</h2>
                        <form onSubmit={handleProfileSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Tên</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Mô tả</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                    rows="4"
                                />
                            </div>
                            <div className="flex justify-end space-x-4">
                                <ButtonMUI option="tertiary" onClick={() => setShowChangeProfileModal(false)}>
                                    Hủy
                                </ButtonMUI>
                                <ButtonMUI type="submit" option="primary" isLoading={false}>
                                    Lưu
                                </ButtonMUI>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Lịch sử thanh toán */}
            {showHistoryModal && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
                    <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-semibold">Lịch sử thanh toán</h2>
                            <button onClick={() => setShowHistoryModal(false)} className="text-gray-600 hover:text-red-600">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        {history.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-gray-100 text-gray-700 text-left">
                                            <th className="p-3">Mã đơn</th>
                                            <th className="p-3">Số tiền</th>
                                            <th className="p-3">Trạng thái</th>
                                            <th className="p-3">Ngày tạo</th>
                                            <th className="p-3">Ngày hết hạn</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {history.map((order) => (
                                            <tr key={order.orderId} className="border-b hover:bg-gray-50">
                                                <td className="p-3 text-gray-700 font-medium">{order.orderId}</td>
                                                <td className="p-3 text-blue-600 font-semibold">
                                                    {order.amount.toLocaleString()} Vnđ
                                                </td>
                                                <td className="p-3 flex items-center space-x-2">
                                                    {order.status === "completed" ? (
                                                        <span className="flex items-center text-green font-medium">
                                                            <CheckCircle className="w-5 h-5 mr-1" />
                                                            Thành công
                                                        </span>
                                                    ) : (
                                                        <span className="flex items-center text-red font-medium">
                                                            <Clock className="w-5 h-5 mr-1" />
                                                            Thất bại
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="p-3 text-gray-600">
                                                    {moment(order.createdAt).format("DD/MM/YYYY HH:mm")}
                                                </td>
                                                <td className="p-3 text-gray-600">
                                                    {order.completedAt ? moment(order.completedAt).add(1, 'year').format("DD/MM/YYYY HH:mm") : "--/--"}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-center text-gray-500">Không có lịch sử thanh toán.</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}