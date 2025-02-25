import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
import logo from "../assets/image/sumawise.png";
import Footer from "../components/systems/pages/home/Footer";
import { useCookies } from 'react-cookie';
import { useGetProfileQuery } from "../network/api/authen";
import { Avatar, Box } from "@mui/material";

export default function AdminLayout() {
  const [cookies, removeCookie] = useCookies(['accessToken']);
  const navigate = useNavigate();


  const { data } = useGetProfileQuery();
  console.log("🚀 ~ Header ~ data:", data)

  const handleLogout = () => {
    localStorage.clear();
    if (cookies.accessToken) {
      removeCookie('accessToken', { path: '/login' });
    }
    navigate('/login');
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

  const name = data?.name || "U";
  const firstLetter = name.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      {/* Fixed Header */}
      <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-lg">
        <div className="container mx-auto flex items-center justify-between">
          <NavLink to="/" className="flex items-center space-x-2">
            <img src={logo} alt="Logo" className="h-20 w-auto" />
            <div className="flex flex-col">
              <strong className="text-3xl font-bold text-primaryColor">Summawise</strong>
            </div>
          </NavLink>

          <div className="hidden lg:flex flex-1 justify-start space-x-6 text-lg ml-16 font-bold">
            <NavLink to="/" className={({ isActive }) => (isActive ? "text-primaryColor" : "hover:text-primaryColor")}>
              Trang chủ
            </NavLink>
            <NavLink
              to="/summaryText"
              className={({ isActive }) => (isActive ? "text-primaryColor" : "hover:text-primaryColor")}
            >
              Tóm tắt văn bản
            </NavLink>
            {/* <NavLink
              to="/uploadFile"
              className={({ isActive }) => (isActive ? "text-primaryColor" : "hover:text-primaryColor")}
            >
              Tạo câu hỏi ôn tập
            </NavLink> */}
          </div>

          {data?.name ? (
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center space-x-1 text-neutral-400 focus:outline-none">
                <Avatar sx={{ bgcolor: stringToColor(name), border: "1px solid #FF6600" }}>
                  <Box>
                    <Avatar sx={{ bgcolor: "white", border: "1px solid #FF6600", color: stringToColor(name) }}>
                      {firstLetter}
                    </Avatar>
                  </Box>
                </Avatar>
                <div className=" text-primaryColor px-1">{data?.email}</div>
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrow-bar-down"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12 20l0 -10" /><path d="M12 20l4 -4" /><path d="M12 20l-4 -4" /><path d="M4 4l16 0" /></svg>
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
                      <NavLink to="/info" className={`block px-4 py-2 text-sm font-bold ${active ? "bg-gray-100 text-primaryColor" : ""}`}>
                        Tài khoản của tôi
                      </NavLink>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={handleLogout}
                        className={`block w-full text-left px-4 py-2 text-sm font-bold ${active ? "bg-gray-100 text-primaryColor" : ""}`}
                      >
                        Đăng xuất
                      </button>
                    )}
                  </Menu.Item>
                </Menu.Items>
              </Transition>
            </Menu>
          ) : (
            <>
              <NavLink
                to="/sign-up"
                className="text-primaryColor hover:border hover:border-primaryColor px-4 py-2 rounded-lg hover:text-primaryColor font-bold"
              >
                Đăng kí
              </NavLink>
              <NavLink
                to="/login"
                className="ml-3 font-bold hover:text-primaryColor hover:bg-white hover:border hover:border-primaryColor px-4 py-2 rounded-lg bg-primaryColor text-white"
              >
                Đăng nhập
              </NavLink>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-col flex-1 pt-20">
        <div className="flex-grow">
          <Outlet />
        </div>
        <Footer />
      </div>
    </div>

  );
}
