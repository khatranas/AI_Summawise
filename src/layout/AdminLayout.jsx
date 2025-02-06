import { Outlet, Link } from "react-router-dom"; // Sử dụng Link để tạo các đường dẫn
import Logo from "../assets/image/sumawise.png";

export default function AdminLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <div className="bg-white shadow-md fixed w-full z-10">
        <div className="container mx-auto p-4 flex justify-between items-center">
          <img src={Logo} alt="Logo" className="h-10" />
          <div className="flex space-x-4">
            <Link
              to="/"
              className="text-gray-600 hover:text-gray-800 focus:text-primaryColor focus:outline-none"
            >
              Trang chủ
            </Link>
            <Link
              to="/summaryText"
              className="text-gray-600 hover:text-gray-800 focus:text-primaryColor focus:outline-none"
            >
              Tóm tắt văn bản
            </Link>
            {/* <Link
              to="/generateQuestions"
              className="text-gray-600 hover:text-gray-800 focus:text-primaryColor focus:outline-none"
            >
              Tạo câu hỏi ôn tập
            </Link> */}
            <Link
              to="/info"
              className="text-gray-600 hover:text-gray-800 focus:text-primaryColor focus:outline-none"
            >
              Thông tin cá nhân
            </Link>
            <Link
              to="/login"
              className="text-gray-600 hover:text-gray-800 focus:text-primaryColor focus:outline-none"
            >
              Đăng nhập
            </Link>
            <Link
              to="/signup"
              className="text-gray-600 hover:text-gray-800 focus:text-primaryColor focus:outline-none"
            >
              Đăng ký
            </Link>
          </div>
        </div>
      </div>
      <div className="mt-0 container mx-auto w-full">
        <Outlet />
      </div>
    </div>
  );
}
