import { Menu, Transition } from '@headlessui/react'
import { Avatar } from '@mui/material'
import Cookies from 'js-cookie'
import { Fragment, useEffect, useRef, useState } from 'react'
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom'
import { toast } from 'react-toastify'
import Logo from '../assets/image/sumawise.jpg'
import Footer from '../components/systems/pages/home/Footer'
import { axiosApi } from '../network/api/api'
import { useGetProfileQuery } from '../network/api/authen'

export default function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { data } = useGetProfileQuery()
  const [searchParams, setSearchParams] = useSearchParams()
  const hasCheckedPayment = useRef(false)
  const [loadingPayment, setLoadingPayment] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const vnpTxnRef = searchParams.get('vnp_TxnRef')
    const vnpSecureHash = searchParams.get('vnp_SecureHash')
    const vnpAmount = searchParams.get('vnp_Amount')
    const vnpOrderInfo = searchParams.get('vnp_OrderInfo')
    const vnpResponseCode = searchParams.get('vnp_ResponseCode')

    if (vnpTxnRef && !hasCheckedPayment.current) {
      hasCheckedPayment.current = true
      handleCheckPayment({
        vnp_TxnRef: vnpTxnRef,
        vnp_ResponseCode: vnpResponseCode || '00',
        vnp_SecureHash: vnpSecureHash,
        vnp_Amount: vnpAmount,
        vnp_OrderInfo: vnpOrderInfo,
      })
    }
  }, [searchParams])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  const handleCheckPayment = async (params) => {
    setLoadingPayment(true)
    try {
      const response = await axiosApi.paymentAuthentic(params)
      if (response?.success) {
        toast.success('Thanh toán thành công!')
      } else {
        toast.error('Thanh toán thất bại.')
      }
      setSearchParams({})
      navigate('/')
    } catch {
      toast.error('Đã xảy ra lỗi khi kiểm tra thanh toán.')
    } finally {
      setLoadingPayment(false)
    }
  }

  const handleLogout = () => {
    localStorage.clear()
    sessionStorage.clear()
    Cookies.remove('accessToken')
    navigate('/login')
    toast.info('Đã đăng xuất khỏi hệ thống')
  }

  // Define navigation items based on user package
  const getNavItems = () => {
    const navItems = [
      { path: '/', label: 'Trang chủ' }
    ]

    // All users get access to the summary features
    navItems.push({
      label: 'Tóm tắt',
      children: [
        { path: '/summary-doc', label: 'Tóm tắt văn bản' },
        { path: '/summary-file', label: 'Tóm tắt tài liệu' },
        { path: '/summary-img', label: 'Tóm tắt hình ảnh' },
        { path: '/sumarize-youtube', label: 'Tóm tắt từ youtube' },
      ],
    })

    // Premium and Business users get quiz and document reading features
    if (data?.package === 'premium' || data?.package === 'business') {
      navItems.push(
        {
          label: 'Trắc nghiệm',
          children: [
            { path: '/quiz-doc', label: 'Tạo trắc nghiệm từ văn bản' },
            { path: '/quiz-file', label: 'Tạo trắc nghiệm từ tài liệu' },
            { path: '/quiz-img', label: 'Tạo trắc nghiệm từ hình ảnh' },
          ],
        },
        {
          label: 'Đọc văn bản',
          children: [
            { path: '/read-doc', label: 'Đọc văn bản từ văn bản' },
            { path: '/read-file', label: 'Đọc văn bản từ tài liệu' },
            { path: '/read-img', label: 'Đọc văn bản từ hình ảnh' },
          ],
        }
      )
    }

    // Only Business users get file search feature
    if (data?.package === 'business') {
      navItems.push({ path: '/search-file', label: 'Tìm kiếm từ file' })
    }

    return navItems
  }

  // Get base navigation items
  const baseNavItems = getNavItems()

  // Add dynamic navigation items based on current route
  const dynamicNavItems = []
  if (location.pathname === '/info')
    dynamicNavItems.push({ path: '/info', label: 'Tài khoản của tôi' })
  if (location.pathname === '/result')
    dynamicNavItems.push({ path: '/result', label: 'Kết quả bài làm' })

  const navItems = [...baseNavItems, ...dynamicNavItems]

  return (
    <div className="min-h-screen flex flex-col bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300">
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 dark:bg-gray-800/80 shadow-md border-b border-gray-200 dark:border-gray-700 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between py-3 px-4 lg:px-0">
          <div className="flex items-center space-x-16">
            <NavLink to="/" className="flex items-center space-x-2">
              <img
                src={Logo || '/placeholder.svg'}
                alt="Logo"
                className="w-16 h-14 mr-2 rounded-xl"
              />
              <h1 className="text-2xl font-bold text-primaryColor tracking-wide">
                SUMMAWISE
              </h1>
            </NavLink>

            {/* Desktop Navigation */}
            {data?.email && (
              <nav className="hidden lg:flex space-x-8 text-base font-medium">
                {baseNavItems.map((item, index) =>
                  item.children ? (
                    <Menu as="div" key={index} className="relative">
                      <Menu.Button className="flex items-center space-x-1 pb-1 transition-colors duration-300 text-gray-600 dark:text-gray-300 hover:text-primaryColor">
                        {item.label}
                        <svg
                          className="w-4 h-4 ml-1"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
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
                        <Menu.Items className="absolute mt-2 w-56 origin-top-left bg-white dark:bg-gray-800 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                          {item.children.map((subItem) => (
                            <Menu.Item key={subItem.path}>
                              {({ active }) => (
                                <NavLink
                                  to={subItem.path}
                                  className={`block px-4 py-2 text-sm ${active
                                      ? 'bg-gray-100 dark:bg-gray-700 text-primaryColor'
                                      : 'text-gray-700 dark:text-gray-200'
                                    }`}
                                >
                                  {subItem.label}
                                </NavLink>
                              )}
                            </Menu.Item>
                          ))}
                        </Menu.Items>
                      </Transition>
                    </Menu>
                  ) : (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `transition-colors duration-300 pb-1 ${isActive
                          ? 'text-primaryColor border-b-2 border-primaryColor'
                          : 'text-gray-600 dark:text-gray-300 hover:text-primaryColor'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ),
                )}
              </nav>
            )}
          </div>

          {/* User Info + Actions */}
          <div className="flex items-center space-x-4">
            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-primaryColor"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            {data?.name ? (
              <Menu as="div" className="relative">
                <Menu.Button className="relative font-bold flex items-center space-x-2 hover:text-primaryColor transition">
                  <div className="relative">
                    <Avatar
                      sx={{
                        bgcolor:
                          data?.package === 'premium' ? '#06B6D4' :
                            data?.package === 'business' ? '#0E7490' : '#64748B',
                        width: 44,
                        height: 44,
                        fontSize: '1rem',
                        color: '#fff',
                        border:
                          data?.package === 'premium' ? '3px solid gold' :
                            data?.package === 'business' ? '3px solid #3B82F6' :
                              '2px solid #D1D5DB',
                        boxShadow:
                          data?.package === 'premium' ? '0 0 15px rgba(255, 215, 0, 0.9)' :
                            data?.package === 'business' ? '0 0 15px rgba(59, 130, 246, 0.9)' :
                              'none',
                      }}
                    >
                      {data?.name?.[0]?.toUpperCase() || 'U'}
                    </Avatar>
                    {data?.package === 'premium' && (
                      <span
                        style={{
                          position: 'absolute',
                          top: -2,
                          right: -6,
                          backgroundColor: 'gold',
                          color: '#7C3AED',
                          borderRadius: '50%',
                          width: 20,
                          height: 20,
                          fontSize: 10,
                          fontWeight: 'bold',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '2px solid white',
                          boxShadow: '0 0 5px rgba(255, 215, 0, 0.7)',
                          zIndex: 10,
                        }}
                      >
                        VIP
                      </span>
                    )}
                    {data?.package === 'business' && (
                      <span
                        style={{
                          position: 'absolute',
                          top: -2,
                          right: -6,
                          backgroundColor: '#3B82F6',
                          color: 'white',
                          borderRadius: '50%',
                          width: 20,
                          height: 20,
                          fontSize: 10,
                          fontWeight: 'bold',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '2px solid white',
                          boxShadow: '0 0 5px rgba(59, 130, 246, 0.7)',
                          zIndex: 10,
                        }}
                      >
                        BIZ
                      </span>
                    )}
                  </div>
                  <span className="hidden md:block font-medium">
                    {data.email}
                  </span>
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
                  <Menu.Items className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg border dark:border-gray-700 overflow-hidden">
                    <Menu.Item>
                      {({ active }) => (
                        <NavLink
                          to="/info"
                          className={`block px-4 py-2 font-medium ${active
                              ? 'bg-gray-100 dark:bg-gray-700 text-primaryColor'
                              : 'text-gray-700 dark:text-white'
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
                          className={`block w-full text-left px-4 py-2 font-medium ${active
                              ? 'bg-gray-100 dark:bg-gray-700 text-primaryColor'
                              : 'text-gray-700 dark:text-white'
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
              <div className="flex items-center space-x-2">
                <NavLink
                  to="/register"
                  className="px-4 py-2 rounded-md font-medium bg-white text-neutral-800 border border-neutral-300 hover:bg-neutral-100 transition"
                >
                  Đăng ký
                </NavLink>
                <NavLink
                  to="/login"
                  className="px-4 py-2 rounded-md font-medium bg-primaryColor text-white hover:bg-primaryDark transition"
                >
                  Đăng nhập
                </NavLink>
              </div>

            )}
          </div>
        </div>

        {/* Mobile nav */}
        {isMobileMenuOpen && data?.email && (
          <nav className="lg:hidden px-4 pt-2 pb-4 space-y-2 text-base font-medium bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label} className="py-1">
                  <div className="font-semibold text-gray-800 dark:text-white mb-1">
                    {item.label}
                  </div>
                  <div className="pl-4 space-y-1">
                    {item.children.map((subItem) => (
                      <NavLink
                        key={subItem.path}
                        to={subItem.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `block py-1 ${isActive
                            ? 'text-primaryColor font-semibold'
                            : 'text-gray-600 dark:text-gray-300 hover:text-primaryColor'
                          }`
                        }
                      >
                        {subItem.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-1 ${isActive
                      ? 'text-primaryColor font-semibold'
                      : 'text-gray-600 dark:text-gray-300 hover:text-primaryColor'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-20 px-4 lg:px-0">
        {loadingPayment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white dark:bg-gray-800 p-5 rounded-md shadow-lg">
              Đang kiểm tra thanh toán...
            </div>
          </div>
        )}
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
