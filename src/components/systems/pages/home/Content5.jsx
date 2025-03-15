import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Content5() {
  const navigate = useNavigate()

  return (
    <div className="py-20 relative overflow-hidden bg-gradient-to-r from-[#7C3AED] via-[#A78BFA] to-[#7C3AED] transition-colors duration-300 text-white">
      {/* Layer background blur + light effect */}
      <div className="absolute inset-0">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-purple-400 opacity-30 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-fuchsia-500 opacity-20 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto text-center relative z-10 px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-xl">
          Bạn đã sẵn sàng tối ưu hóa việc sử dụng tài liệu của mình chưa?
        </h2>

        <p className="text-lg md:text-2xl mb-10 max-w-3xl mx-auto text-white/80">
          Tham gia cùng{' '}
          <span className="font-semibold text-yellow-300">SummaWise</span> để
          tăng cường năng suất làm việc và tiết kiệm thời gian quý báu của bạn.
        </p>

        <button
          className="group px-10 py-4 bg-white text-primaryColor text-lg font-semibold rounded-full 
                     hover:bg-yellow-300 hover:text-primary-dark transition-all duration-300 ease-in-out 
                     transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/50
                     shadow-xl hover:shadow-2xl flex items-center justify-center mx-auto relative overflow-hidden"
          onClick={() => navigate('/login')}
        >
          <span className="relative z-10">Bắt đầu dùng thử miễn phí</span>
          <ArrowRight className="ml-2 h-5 w-5 relative z-10" />

          {/* Glow Animation */}
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-pink-500 opacity-0 group-hover:opacity-10 transition duration-500 rounded-full blur-lg"></div>
        </button>
      </div>
    </div>
  )
}
