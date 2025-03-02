import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
// import logo from "../assets/image/sumawise.png";
import Footer from "../components/systems/pages/home/Footer";
import { useCookies } from 'react-cookie';
import { useGetProfileQuery } from "../network/api/authen";
import { Avatar } from "@mui/material";

export default function AdminLayout() {
  const [cookies, removeCookie] = useCookies(['accessToken']);
  const navigate = useNavigate();
  const { data } = useGetProfileQuery();

  const handleLogout = () => {
    localStorage.clear();
    if (cookies.accessToken) {
      removeCookie('accessToken', { path: '/' });
    }
    navigate('/login');
  };

  const name = data?.name || "U";
  const firstLetter = name.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/60 shadow-md border-b border-gray-200">
        <div className="container mx-auto flex items-center justify-between py-4 px-7">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-3">
            {/* <img src={logo} alt="Logo" className="h-16 w-auto" /> */}
            <span className="text-3xl font-extrabold text-primaryColor tracking-wide">SUMMAWISE</span>
          </NavLink>

          {/* Navigation Links */}
          <nav className="hidden lg:flex space-x-8 text-lg font-semibold text-black">
            <NavLink to="/" className="hover:text-primaryColor transition duration-300">
              Trang chủ
            </NavLink>
            <NavLink to="/summaryText" className="hover:text-primaryColor transition duration-300">
              Tóm tắt văn bản
            </NavLink>
            <NavLink to="/quiz" className="hover:text-primaryColor transition duration-300">
              Tạo câu hỏi ôn tập
            </NavLink>
          </nav>

          {/* User Profile & Auth */}
          {data?.name ? (
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center space-x-2 text-gray-700 hover:text-primaryColor transition">
                {/* Avatar */}
                <Avatar sx={{ bgcolor: "#FF6600", width: 40, height: 40, fontSize: "1.1rem" }}>
                  {firstLetter}
                </Avatar>
                <span className="font-semibold">{data?.email}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="-mt-2" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20l-4-4h8l-4 4z" />
                </svg>
              </Menu.Button>

              <Transition
                as={Fragment}
                enter="transition ease-out duration-150"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-100"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-xl border">
                  <Menu.Item>
                    {({ active }) => (
                      <NavLink to="/info" className={`block px-4 py-2 text-gray-700 font-semibold ${active ? "bg-gray-100 text-primaryColor" : ""}`}>
                        Tài khoản của tôi
                      </NavLink>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={handleLogout}
                        className={`block w-full text-left px-4 py-2 text-gray-700 font-semibold ${active ? "bg-gray-100 text-primaryColor" : ""}`}
                      >
                        Đăng xuất
                      </button>
                    )}
                  </Menu.Item>
                </Menu.Items>
              </Transition>
            </Menu>
          ) : (
            <div className="flex space-x-4">
              <NavLink
                to="/sign-up"
                className="px-5 py-2 rounded-lg border border-primaryColor text-primaryColor font-semibold hover:bg-primaryColor hover:text-white transition duration-300"
              >
                Đăng ký
              </NavLink>
              <NavLink
                to="/login"
                className="px-5 py-2 rounded-lg bg-primaryColor text-white font-semibold hover:bg-orange-600 transition duration-300"
              >
                Đăng nhập
              </NavLink>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
