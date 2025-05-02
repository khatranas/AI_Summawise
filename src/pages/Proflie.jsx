import {
  Calendar,
  CheckCircle,
  Clock,
  Key,
  Mail,
  Package,
  PaintRoller,
  User,
  X,
} from "lucide-react";
import moment from "moment/moment";
import { useState } from "react";
import Avatar from "react-avatar";
import { toast } from "react-toastify";
import ButtonMUI from "../common/Button/Button";
import { axiosApi } from "../network/api/api";
import { useGetProfileQuery } from "../network/api/authen";
import {
  useUpdatePasswordMutation,
  useUpdateProfileMutation,
} from "../network/api/profile";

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
      await updatePassword({ oldPassword: currentPassword, newPassword })
        .unwrap()
        .then(() => {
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
      await updateProfile({ payload, uuid: data?._id })
        .unwrap()
        .then(() => {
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
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 pt-28">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-300">
        <div className="relative h-48 bg-gradient-to-r from-purple-400 to-primaryColor">
          <div className="absolute -bottom-12 left-8 border-4 border-white rounded-full">
            <Avatar
              name={data?.name || "Jane Doe"}
              size="100"
              round={true}
              src={data?.profileImage || "/placeholder.svg?height=96&width=96"}
            />
          </div>
        </div>
        {/* Profile Info */}
        <div className="p-10 pt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Left - User info */}
          <div className="sm:col-span-2 space-y-6">
            <h1 className="text-4xl font-extrabold text-gray-800">
              {data?.name || "Jane Doe"}
            </h1>
            <p className="text-gray-600 leading-relaxed">
              {data?.description || "Chưa cập nhật mô tả."}
            </p>

            <div className="space-y-4">
              <div className="flex items-center text-gray-700">
                <User className="w-5 h-5 mr-3 text-primaryColor" />
                <span>{data?.name || "Jane Doe"}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Mail className="w-5 h-5 mr-3 text-primaryColor" />
                <span>{data?.email || "example@example.com"}</span>
              </div>
              <div className="flex items-start text-gray-700">
                <Calendar className="w-5 h-5 mr-3 text-primaryColor mt-1" />
                <div>
                  <div>
                    Ngày tham gia:{" "}
                    {data?.joinDate
                      ? moment(data?.joinDate).format("DD/MM/YYYY")
                      : "N/A"}
                  </div>
                  {data?.package === "premium" && (
                    <div className="mt-1">
                      Ngày hết hạn:{" "}
                      {data?.completedAt
                        ? moment(data?.completedAt)
                            .add(1, "year")
                            .format("DD/MM/YYYY")
                        : moment(data?.joinDate)
                            .add(1, "year")
                            .format("DD/MM/YYYY")}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center text-gray-700">
                <Package className="w-5 h-5 mr-3 text-primaryColor" />
                <span className="font-semibold">
                  {data?.package === "free"
                    ? "Gói miễn phí"
                    : data?.package === "premium"
                    ? "Gói VIP"
                    : "Gói doanh nghiệp"}
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex space-x-4 pt-4">
              <button
                onClick={() => setShowChangeProfileModal(true)}
                className="flex items-center px-5 py-2 bg-white hover:bg-gray-100 border border-gray-300 rounded-xl shadow-sm text-gray-700 transition duration-300"
              >
                <PaintRoller className="w-5 h-5 mr-2 text-primaryColor" />
                Cập nhật thông tin cá nhân
              </button>
              <button
                onClick={() => setShowPasswordModal(true)}
                className="flex items-center px-5 py-2 bg-white hover:bg-gray-100 border border-gray-300 rounded-xl shadow-sm text-gray-700 transition duration-300"
              >
                <Key className="w-5 h-5 mr-2 text-primaryColor" />
                Đổi mật khẩu
              </button>
            </div>
          </div>

          {/* Right - Activities */}
          <div>
            <h2 className="text-xl font-semibold text-primaryColor mb-4">
              Hoạt động gần đây
            </h2>
            <div className="space-y-4">
              <button
                onClick={() => handleHistory(data?._id)}
                className="block w-full text-left px-5 py-4 bg-indigo-50 hover:bg-primaryColor hover:text-white text-indigo-700 rounded-xl shadow-md transition duration-300 font-medium"
              >
                Xem lịch sử thanh toán
              </button>
              <div className="bg-indigo-50 p-4 rounded-xl shadow-md">
                <p className="text-sm text-gray-700">
                  Truy cập nhanh các tính năng nâng cao, ưu tiên xử lý không xếp
                  hàng chờ.
                </p>
              </div>
              <div className="bg-indigo-50 p-4 rounded-xl shadow-md">
                <h3 className="font-semibold text-gray-800">Chia sẻ</h3>
                <p className="text-sm text-gray-700 mt-1">
                  Chia sẻ các bài quiz hấp dẫn cùng bạn bè!
                </p>
              </div>
              <div className="bg-indigo-50 p-4 rounded-xl shadow-md">
                <h3 className="font-semibold text-gray-800">Hẹn giờ làm bài</h3>
                <p className="text-sm text-gray-700 mt-1">
                  Đặt lịch tự động lúc 8h tối thứ 7 hàng tuần.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Đổi mật khẩu */}
      {showPasswordModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 p-4">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 animate-fadeIn">
            <h2 className="text-2xl font-bold mb-4 text-primaryColor">
              Đổi mật khẩu
            </h2>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mật khẩu hiện tại
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primaryColor"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mật khẩu mới
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primaryColor"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Xác nhận mật khẩu mới
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primaryColor"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <ButtonMUI
                  option="tertiary"
                  onClick={() => setShowPasswordModal(false)}
                >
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

      {/* Modal Cập nhật thông tin */}
      {showChangeProfileModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 p-4">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 animate-fadeIn">
            <h2 className="text-2xl font-bold mb-4 text-primaryColor">
              Cập nhật thông tin cá nhân
            </h2>
            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tên
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primaryColor"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mô tả
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="4"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primaryColor"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <ButtonMUI
                  option="tertiary"
                  onClick={() => setShowChangeProfileModal(false)}
                >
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
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 p-4">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-3xl p-6 animate-fadeIn">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-primaryColor">
                Lịch sử thanh toán
              </h2>
              <button
                onClick={() => setShowHistoryModal(false)}
                className="text-gray-600 hover:text-red-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            {history.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full table-auto border-collapse">
                  <thead>
                    <tr className="bg-indigo-50 text-gray-700 text-left">
                      <th className="p-3 font-semibold">Mã đơn</th>
                      <th className="p-3 font-semibold">Số tiền</th>
                      <th className="p-3 font-semibold">Trạng thái</th>
                      <th className="p-3 font-semibold">Ngày tạo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((order) => (
                      <tr
                        key={order.orderId}
                        className="border-b hover:bg-gray-50 transition"
                      >
                        <td className="p-3 text-gray-800 font-medium">
                          {order.orderId}
                        </td>
                        <td className="p-3 text-primaryColor font-semibold">
                          {order.amount.toLocaleString()} Vnđ
                        </td>
                        <td className="p-3">
                          {order.status === "completed" ? (
                            <span className="flex items-center text-green-600 font-medium">
                              <CheckCircle className="w-5 h-5 mr-2" />
                              Thành công
                            </span>
                          ) : (
                            <span className="flex items-center text-red-500 font-medium">
                              <Clock className="w-5 h-5 mr-2" />
                              Thất bại
                            </span>
                          )}
                        </td>
                        <td className="p-3 text-gray-600">
                          {moment(order.createdAt).format("DD/MM/YYYY HH:mm")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center text-gray-500">
                Không có lịch sử thanh toán.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
