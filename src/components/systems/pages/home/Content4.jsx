import clsx from 'clsx'
import { BookOpen, FileText, Users } from 'lucide-react'
import { useRef } from 'react'

const Content4 = () => {
  const ref = useRef(null)

  const stats = [
    {
      icon: <Users className="w-24 h-24 text-white drop-shadow-lg" />,
      title: 'Người tham gia',
      value: '10,000+',
    },
    {
      icon: <BookOpen className="w-24 h-24 text-white drop-shadow-lg" />,
      title: 'Bài ôn tập',
      value: '5,000+',
    },
    {
      icon: <FileText className="w-24 h-24 text-white drop-shadow-lg" />,
      title: 'Lượt đánh giá',
      value: '1,000+',
    },
  ]

  return (
    <section
      ref={ref}
      className={clsx(
        'relative py-28 md:py-40 bg-gradient-to-r from-[#7C3AED] via-[#A78BFA] to-[#F0ABFC] text-white overflow-hidden',
      )}
    >
      {/* Hiệu ứng blur glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#7C3AED]/20 to-transparent blur-3xl opacity-40 pointer-events-none" />

      {/* Nội dung */}
      <div className="relative container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-wide drop-shadow-xl">
            Thành Tựu Nổi Bật
          </h2>
          <p className="mt-4 text-lg md:text-xl text-white/80 font-medium">
            Hơn 10,000 học viên tin dùng và đạt kết quả vượt trội
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-16 md:gap-28">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center text-center bg-white/10 backdrop-blur-xl rounded-2xl p-10 shadow-2xl hover:scale-105 transition-transform duration-500"
            >
              <div className="mb-6 bg-gradient-to-r from-[#C4B5FD] to-[#F0ABFC] p-6 rounded-full">
                {stat.icon}
              </div>
              <div className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-sm">
                {stat.value}
              </div>
              <div className="mt-4 text-xl md:text-2xl font-semibold text-white/90">
                {stat.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Content4
