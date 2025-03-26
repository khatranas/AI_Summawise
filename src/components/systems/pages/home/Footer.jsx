import { Globe, Mail, Phone } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import logo from '../../../../assets/image/sumawise.png'

const Footer = () => {
  const navigate = useNavigate()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t-2 border-primaryColor bg-gradient-to-b from-white via-sky-50 to-sky-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-600 dark:text-gray-300 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-cyan-400 opacity-10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500 opacity-10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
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
                className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primaryColor transition duration-300"
              >
                <Globe className="w-5 h-5 mr-2" />
                www.summawise.com
              </a>
              <a
                href="tel:0845089756"
                className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primaryColor transition duration-300"
              >
                <Phone className="w-5 h-5 mr-2" />
                0845089756
              </a>
              <a
                href="mailto:info@summawise.com"
                className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primaryColor transition duration-300"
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
                    className="text-gray-600 dark:text-gray-400 hover:text-primaryColor transition duration-300"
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
                    className="text-gray-600 dark:text-gray-400 hover:text-primaryColor transition duration-300"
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
              className="px-6 py-3 text-sm font-medium text-white bg-primaryColor rounded-full shadow-md hover:bg-primaryDark transition-all duration-300"
            >
              Đăng ký ngay
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-primaryColor/20 py-6">
        <div className="container mx-auto px-6 flex justify-center items-center text-sm text-center">
          <p className="text-gray-500 dark:text-gray-400">
            &copy; {year} Summawise. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
