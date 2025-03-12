import {
  Outlet,
  NavLink,
  useNavigate,
  useSearchParams,
  useLocation,
} from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import { Fragment, useEffect, useRef, useState } from "react";
import Footer from "../components/systems/pages/home/Footer";
import { useCookies } from "react-cookie";
import { useGetProfileQuery } from "../network/api/authen";
import { Avatar } from "@mui/material";
import { toast } from "react-toastify";
import { axiosApi } from "../network/api/api";

export default function AdminLayout() {
  const [cookies, setCookie, removeCookie] = useCookies([
    "accessToken",
    "darkMode",
  ]);
  const navigate = useNavigate();
  const { data } = useGetProfileQuery();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const hasCheckedPayment = useRef(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loadingPayment, setLoadingPayment] = useState(false);

  useEffect(() => {
    const dark = cookies.darkMode === "true";
    setIsDarkMode(dark);
    document.body.classList.toggle("dark", dark);
  }, [cookies.darkMode]);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    setCookie("darkMode", newMode.toString(), { path: "/" });
    document.body.classList.toggle("dark", newMode);
  };

  // Handle Payment Checking
  useEffect(() => {
    const vnpTxnRef = searchParams.get("vnp_TxnRef");
    const vnpSecureHash = searchParams.get("vnp_SecureHash");
    const vnpAmount = searchParams.get("vnp_Amount");
    const vnpOrderInfo = searchParams.get("vnp_OrderInfo");

    if (vnpTxnRef && !hasCheckedPayment.current) {
      hasCheckedPayment.current = true;
      handleCheckPayment({
        vnp_TxnRef: vnpTxnRef,
        vnp_ResponseCode: "00",
        vnp_SecureHash: vnpSecureHash,
        vnp_Amount: vnpAmount,
        vnp_OrderInfo: vnpOrderInfo,
      });
    }
  }, [searchParams]);

  const handleCheckPayment = async (params) => {
    setLoadingPayment(true);
    try {
      const response = await axiosApi.paymentAuthentic(params);
      if (response?.success) {
        toast.success("Thanh toán thành công!");
      } else {
        toast.error("Thanh toán thất bại.");
      }
      setSearchParams({});
      navigate("/");
    } catch {
      toast.error("Đã xảy ra lỗi khi kiểm tra thanh toán.");
    } finally {
      setLoadingPayment(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    removeCookie("accessToken", { path: "/" });
    navigate("/login");
  };

  const firstLetter = data?.name?.[0]?.toUpperCase() || "U";

  const navItems = [
    { path: "/", label: "Trang chủ" },
    { path: "/summaryText", label: "Tóm tắt văn bản" },
    { path: "/quiz", label: "Tạo câu hỏi ôn tập" },
  ];

  if (location.pathname === "/info") {
    navItems.push({ path: "/info", label: "Tài khoản của tôi" });
  }

  if (location.pathname === "/result") {
    navItems.push({ path: "/result", label: "Kết quả bài làm" });
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/60 dark:bg-gray-800/60 shadow-md border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto flex items-center justify-between py-4">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-3">
            <span className="text-3xl font-extrabold text-primaryColor tracking-wide">
              SUMMAWISE
            </span>
          </NavLink>

          {/* Navigation */}
          <nav className="hidden lg:flex space-x-8 text-lg font-semibold">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `${isActive
                    ? "text-primaryColor border-b-2 border-primaryColor"
                    : "hover:text-primaryColor"
                  } transition duration-300`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* User Info */}
          {data?.name ? (
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center space-x-2 text-gray-700 dark:text-white hover:text-primaryColor transition">
                <div className="relative inline-block">
                  <Avatar
                    sx={{
                      bgcolor: "#FF6600",
                      width: 50,
                      height: 50,
                      fontSize: "1.2rem",
                      border: "3px solid gold",
                    }}
                  >
                    {firstLetter}
                  </Avatar>

                  {data.package === "premium" && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="gold"
                      className="absolute bottom-1 right-1 translate-x-1/4 translate-y-1/4 bg-white rounded-full p-0.5 shadow-md"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M8.243 7.34l-6.38 .925a1 1 0 0 0 -.44 1.684l4.622 4.499-1.09 6.355a1 1 0 0 0 1.464 .944l5.706 -3 5.693 3a1 1 0 0 0 1.352 -1.1l-1.091 -6.355 4.624 -4.5a1 1 0 0 0 -.633 -1.62l-6.38 -.926-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z" />
                    </svg>
                  )}
                </div>

                <span className="font-semibold">{data.email}</span>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="-mt-2"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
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
                <Menu.Items className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-xl border dark:border-gray-700">
                  <Menu.Item>
                    {({ active }) => (
                      <NavLink
                        to="/info"
                        className={`block px-4 py-2 font-semibold ${active
                          ? "bg-gray-100 dark:bg-gray-700 text-primaryColor"
                          : "text-gray-700 dark:text-white"
                          }`}
                      >
                        Tài khoản của tôi
                      </NavLink>
                    )}
                  </Menu.Item>

                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={handleLogout}
                        className={`block w-full text-left px-4 py-2 font-semibold ${active
                          ? "bg-gray-100 dark:bg-gray-700 text-primaryColor"
                          : "text-gray-700 dark:text-white"
                          }`}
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
                className="px-5 py-2 rounded-lg text-primaryColor font-semibold  hover:text-primaryDark"
              >
                Đăng ký
              </NavLink>
              <NavLink
                to="/login"
                className="px-5 py-2 rounded-lg hover:bg-primaryDark bg-primaryColor text-white font-semibold"
              >
                Đăng nhập
              </NavLink>
            </div>
          )}

          <button
            onClick={toggleDarkMode}
            className="px-3 py-2 bg-gray-200 rounded-full text-black dark:bg-gray-600 dark:text-white transition"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? "🌙" : "☀️"}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 mt-16 dark:text-black">
        {loadingPayment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              Đang kiểm tra thanh toán...
            </div>
          </div>
        )}
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
