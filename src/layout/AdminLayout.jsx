import { Outlet, NavLink } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";
import logo from "../assets/image/sumawise.png";
import Footer from "../components/systems/pages/home/Footer";

export default function AdminLayout() {
  // Giả lập trạng thái đăng nhập (true: đã đăng nhập, false: chưa đăng nhập)
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const userEmail = "khatran@gmail.com"; // Giả lập email user

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      {/* Navbar Fixed */}
      <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-lg">
        <div className="container mx-auto flex items-center justify-between py-2">
          <NavLink to="/" className="flex items-center space-x-2">
            <img src={logo} alt="Logo" className="h-20 w-auto" />
            <div className="flex flex-col">
              <strong className="text-2xl font-bold text-primaryColor">Summawise</strong>
            </div>
          </NavLink>
          <div className="hidden lg:flex flex-1 justify-start space-x-6 text-lg ml-16 font-sans">
            <NavLink to="/" className={({ isActive }) => (isActive ? "text-primaryColor" : "hover:text-neutral-400")}>
              Trang chủ
            </NavLink>
            <NavLink to="/summaryText" className={({ isActive }) => (isActive ? "text-primaryColor " : "hover:text-neutral-400")}>
              Tóm tắt văn bản
            </NavLink>
            {/* <NavLink to="/info" className={({ isActive }) => (isActive ? "text-primaryColor" : "hover:text-neutral-400")}>
              Thông tin cá nhân
            </NavLink> */}
          </div>

          {/* Nếu chưa đăng nhập */}
          {!isAuthenticated ? (
            <NavLink to="/login" className="text-primaryColor border border-primaryColor px-4 py-2 rounded-lg hover:bg-primaryColor hover:text-white">
              Đăng nhập
            </NavLink>
          ) : (
            /* Nếu đã đăng nhập, hiển thị dropdown */
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center space-x-1 focus:outline-none">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M12 19.2c-2.5 0-4.71-1.28-6-3.2c.03-2 4-3.1 6-3.1s5.97 1.1 6 3.1a7.23 7.23 0 0 1-6 3.2M12 5a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-3A10 10 0 0 0 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10c0-5.53-4.5-10-10-10" />
                </svg>
                <span>{userEmail}</span>
              </Menu.Button>

              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-1">
                  <Menu.Item>
                    {({ active }) => (
                      <NavLink
                        to="/info"
                        className={`block px-4 py-2 text-sm ${active ? "bg-gray-100 text-primaryColor" : ""}`}
                      >
                        Tài khoản của tôi
                      </NavLink>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => {
                          setIsAuthenticated(false); // Đăng xuất
                        }}
                        className={`block w-full text-left px-4 py-2 text-sm ${active ? "bg-gray-100 text-primaryColor" : ""}`}
                      >
                        Đăng xuất
                      </button>
                    )}
                  </Menu.Item>
                </Menu.Items>
              </Transition>
            </Menu>
          )}
        </div>
      </div>

      <Outlet />
      <Footer />
    </div>
  );
}
