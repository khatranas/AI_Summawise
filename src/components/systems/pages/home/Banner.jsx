import { useCookies } from 'react-cookie'
import { useNavigate } from 'react-router-dom'
import Video from '../../../../assets/video/video.mp4'
import { useGetProfileQuery } from '../../../../network/api/authen'

export const Banner = () => {
  const navigate = useNavigate()
  const { data } = useGetProfileQuery()
  const [cookies, removeCookie] = useCookies(['accessToken'])

  const handleLogout = () => {
    localStorage.clear()
    if (cookies.accessToken) {
      removeCookie('accessToken', { path: '/' })
    }
    navigate('/login')
  }

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center font-sans text-white">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={Video} type="video/mp4" />
        Trình duyệt của bạn không hỗ trợ thẻ video.
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-8">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-lg animate-fade-in">
          <span className="text-primary">Tóm Tắt Thông Minh</span> <br />
          Cá Nhân Hóa Nội Dung Tức Thì!
        </h1>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto px-4">
          {/* TÓM TẮT VĂN BẢN */}
          <div
            onClick={() => navigate('/summary-doc')}
            className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-10 md:p-16 flex flex-col items-center justify-center transition-all duration-500 hover:bg-primary hover:scale-105 hover:shadow-2xl cursor-pointer hover:border-primaryDark"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white mb-4 transition-colors duration-300 group-hover:text-white"
            >
              <path d="M14 3v4a1 1 0 0 0 1 1h4" />
              <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" />
              <path d="M9 17h6" />
              <path d="M9 13h6" />
            </svg>
            <p className="text-lg md:text-xl font-semibold group-hover:text-white">
              TÓM TẮT VĂN BẢN
            </p>
          </div>

          {/* TẠO CÂU HỎI ÔN TẬP */}
          <div
            onClick={() => navigate('/quiz-doc')}
            className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-10 md:p-16 flex flex-col items-center justify-center transition-all duration-500 hover:bg-primary hover:scale-105 hover:shadow-2xl cursor-pointer hover:border-primaryDark"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white mb-4 transition-colors duration-300 group-hover:text-white"
            >
              <path d="M15 21h-9a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6" />
              <path d="M9 18h5" />
              <path d="M19 22v.01" />
              <path d="M19 19a2.003 2.003 0 0 0 .914 -3.782a1.98 1.98 0 0 0 -2.414 .483" />
            </svg>
            <p className="text-lg md:text-xl font-semibold group-hover:text-white">
              TẠO CÂU HỎI ÔN TẬP
            </p>
          </div>

          {/* LOGIN/LOGOUT */}
          {!data?.email ? (
            <div
              onClick={() => navigate('/login')}
              className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-10 md:p-16 flex flex-col items-center justify-center transition-all duration-500 hover:bg-primary hover:scale-105 hover:shadow-2xl cursor-pointer hover:border-primaryDark"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white mb-4 transition-colors duration-300 group-hover:text-white"
              >
                <path d="M9 8v-2a2 2 0 0 1 2 -2h7a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2v-2" />
                <path d="M3 12h13l-3 -3" />
                <path d="M13 15l3 -3" />
              </svg>
              <p className="text-lg md:text-xl font-semibold group-hover:text-white">
                ĐĂNG NHẬP
              </p>
            </div>
          ) : (
            <div
              onClick={handleLogout}
              className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-10 md:p-16 flex flex-col items-center justify-center transition-all duration-500 hover:bg-primary hover:scale-105 hover:shadow-2xl cursor-pointer hover:border-primaryDark"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white mb-4 transition-colors duration-300 group-hover:text-white"
              >
                <path d="M9 8v-2a2 2 0 0 1 2 -2h7a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2v-2" />
                <path d="M3 12h13l-3 -3" />
                <path d="M13 15l3 -3" />
              </svg>
              <p className="text-lg md:text-xl font-semibold group-hover:text-white">
                ĐĂNG XUẤT
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
