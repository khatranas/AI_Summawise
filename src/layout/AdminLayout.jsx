import { Outlet, NavLink } from "react-router-dom";
import logo from "../assets/image/sumawise.png";
import Footer from "../components/systems/pages/home/Footer";

export default function AdminLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      {/* Navbar Fixed */}
      <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
        <div className="container mx-auto flex items-center justify-between py-2">
          <NavLink to="/" className="flex items-center space-x-2">
            <img src={logo} alt="Logo" className="h-16 w-auto" />
            <div className="flex flex-col">
              <strong className="text-lg font-bold text-primaryColor">Summawise</strong>
              <small className="text-gray-500">Học cùng AI</small>
            </div>
          </NavLink>
          <div className="hidden lg:flex flex-1 justify-start space-x-6 text-gray-700 text-lg ml-10">
            <NavLink to="/" className={({ isActive }) => (isActive ? "text-primaryColor font-semibold" : "hover:text-primaryColor")}>
              Trang chủ
            </NavLink>
            <NavLink to="/summaryText" className={({ isActive }) => (isActive ? "text-primaryColor font-semibold" : "hover:text-primaryColor")}>
              Tóm tắt văn bản
            </NavLink>
            <NavLink to="/info" className={({ isActive }) => (isActive ? "text-primaryColor font-semibold" : "hover:text-primaryColor")}>
              Thông tin cá nhân
            </NavLink>
          </div>

          <div className="ml-auto flex space-x-4">
            <NavLink to="/sign-up" className="text-primaryColor border border-primaryColor px-4 py-2 rounded-lg hover:bg-primaryColor hover:text-white">
              Đăng ký
            </NavLink>
            <NavLink to="/login" className="bg-primaryColor text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Đăng nhập
            </NavLink>
          </div>
        </div>
      </div>
      <div className="mt-20 container mx-auto w-full">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
