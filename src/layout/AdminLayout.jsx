import { Outlet, NavLink, useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import { Fragment, useEffect, useRef } from "react";
// import logo from "../assets/image/sumawise.png";
import Footer from "../components/systems/pages/home/Footer";
import { useCookies } from 'react-cookie';
import { useGetProfileQuery } from "../network/api/authen";
import { Avatar } from "@mui/material";
import { toast } from "react-toastify";
import { axiosApi } from "../network/api/api";

export default function AdminLayout() {
  const [cookies, removeCookie] = useCookies(['accessToken']);
  const navigate = useNavigate();
  const { data } = useGetProfileQuery();
  const [searchParams, setSearchParams] = useSearchParams();
  const hasCheckedPayment = useRef(false);
  const location = useLocation();

  useEffect(() => {
    const vnpTxnRef = searchParams.get("vnp_TxnRef");
    const vnpSecureHash = searchParams.get("vnp_SecureHash");
    const vnpAmount = searchParams.get("vnp_Amount");
    const vnpOrderInfo = searchParams.get("vnp_OrderInfo");

    if (vnpTxnRef && !hasCheckedPayment.current) {
      hasCheckedPayment.current = true;
      checkPaymentStatus({
        vnp_TxnRef: vnpTxnRef,
        vnp_ResponseCode: "00",
        vnp_SecureHash: vnpSecureHash,
        vnp_Amount: vnpAmount,
        vnp_OrderInfo: vnpOrderInfo,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const checkPaymentStatus = async (params) => {
    try {
      const response = await axiosApi.paymentAuthentic(params);
      if (response?.success === true) {
        toast.success("Thanh toán thành công");
        setSearchParams({});
        navigate("/")
      } else {
        toast.error("Thanh toán thất bại.");
        navigate("/")
      }
    } catch {
      toast.error("Đã xảy ra lỗi khi kiểm tra thanh toán.");
    }
  };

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
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-primaryColor border-b-2 border-primaryColor" : "hover:text-primaryColor transition duration-300"
              }
            >
              Trang chủ
            </NavLink>
            <NavLink
              to="/summaryText"
              className={({ isActive }) =>
                isActive ? "text-primaryColor border-b-2 border-primaryColor" : "hover:text-primaryColor transition duration-300"
              }
            >
              Tóm tắt văn bản
            </NavLink>
            <NavLink
              to="/quiz"
              className={({ isActive }) =>
                isActive ? "text-primaryColor border-b-2 border-primaryColor" : "hover:text-primaryColor transition duration-300"
              }
            >
              Tạo câu hỏi ôn tập
            </NavLink>

            {location.pathname === "/info" && (
              <NavLink
                to="/info"
                className={({ isActive }) =>
                  isActive ? "text-primaryColor border-b-2 border-primaryColor" : "hover:text-primaryColor transition duration-300"
                }
              >
                Tài khoản của tôi
              </NavLink>
            )}

            {location.pathname === "/result" && (
              <NavLink
                to="/result"
                className={({ isActive }) =>
                  isActive ? "text-primaryColor border-b-2 border-primaryColor" : "hover:text-primaryColor transition duration-300"
                }
              >
                Kết quả bài làm
              </NavLink>
            )}
          </nav>

          {data?.name ? (
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center space-x-2 text-gray-700 hover:text-primaryColor transition">
                {data?.package == "premium" ? (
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
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="gold"
                      className="absolute bottom-1 right-1 translate-x-1/4 translate-y-1/4 bg-white rounded-full p-0.5 shadow-md"
                    >
                      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                      <path d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z" />
                    </svg>
                  </div>
                ) :
                  (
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
                  )}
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
                className="px-5 py-2 rounded-lg text-primaryColor font-semibold hover:bg-primaryColor hover:text-white transition duration-300"
              >
                Đăng ký
              </NavLink>
              <NavLink
                to="/login"
                className="px-5 py-2 rounded-lg bg-primaryColor text-white font-semibold"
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