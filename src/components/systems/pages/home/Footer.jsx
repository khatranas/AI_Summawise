import { Facebook, Globe, Instagram, Mail, Phone, Twitter } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import logo from '../../../../assets/image/sumawise.png'

const Footer = () => {
  const navigate = useNavigate()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-600 dark:text-gray-300 relative overflow-hidden">
      {/* Background lighting effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-400 opacity-10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-fuchsia-500 opacity-10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo + Info */}
          <div className="space-y-6">
            <div className="flex items-center">
              <img
                src={logo || '/placeholder.svg'}
                alt="Logo"
                className="w-14 h-14 mr-3 rounded-xl shadow-md"
              />
              <div>
                <h3 className="text-2xl font-bold text-primaryColor">
                  Summawise
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Tiết kiệm hơn với AI
                </p>
              </div>
            </div>
            <div className="space-y-3 text-sm">
              <a
                href="#"
                className="flex items-center text-gray-500 hover:text-primaryColor transition duration-300"
              >
                <Globe className="w-5 h-5 mr-2" />
                www.summawise.com
              </a>
              <a
                href="tel:0845089756"
                className="flex items-center text-gray-500 hover:text-primaryColor transition duration-300"
              >
                <Phone className="w-5 h-5 mr-2" />
                0845089756
              </a>
              <a
                href="mailto:info@summawise.com"
                className="flex items-center text-gray-500 hover:text-primaryColor transition duration-300"
              >
                <Mail className="w-5 h-5 mr-2" />
                info@summawise.com
              </a>
            </div>
          </div>

          {/* Về chúng tôi */}
          <div>
            <h6 className="text-lg font-semibold mb-4 text-primaryColor">
              Về chúng tôi
            </h6>
            <ul className="space-y-3 text-sm">
              {['Giới thiệu', 'Blog', 'Liên hệ'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="hover:text-primaryColor transition duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tiện ích */}
          <div>
            <h6 className="text-lg font-semibold mb-4 text-primaryColor">
              Tiện ích
            </h6>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'Tóm tắt văn bản', href: '/summaryText' },
                { name: 'Tạo câu hỏi trắc nghiệm', href: '#' },
                { name: 'Công cụ bằng AI', href: '#' },
              ].map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="hover:text-primaryColor transition duration-300"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nhận thông báo */}
          <div>
            <h6 className="text-lg font-semibold mb-4 text-primaryColor">
              Nhận thông báo
            </h6>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
              Cập nhật nhanh thông tin mới nhất từ Summawise.
            </p>
            <button
              onClick={() => navigate('/sign-up')}
              className="px-6 py-3 text-sm font-medium text-white bg-primaryColor rounded-full shadow-md hover:bg-purple-600 transition-all duration-300"
            >
              Đăng ký ngay
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-primaryColor/20 py-6">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="text-gray-500 dark:text-gray-400">
            &copy; {year} Summawise. All rights reserved.
          </p>
          <div className="flex space-x-5 mt-4 md:mt-0">
            <a
              href="#"
              className="hover:text-primaryColor transition-all duration-300"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="hover:text-primaryColor transition-all duration-300"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="hover:text-primaryColor transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
