import { Carousel } from 'antd'
import { reviews } from '../../../../data/team-data'

const Content3 = () => {
  return (
    <div className="relative reviews-section py-24 px-4 lg:px-0 font-sans bg-gradient-to-b from-white to-[#F0FDFE]">
      {/* Optional background, nếu cần image background thêm chiều sâu */}
      {/* <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      /> */}

      <div className="relative container mx-auto">
        <div className="text-center mb-16 font-semibold text-[#0E7490]">
          <h2 className="text-4xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#0E7490] via-[#06B6D4] to-[#A5F3FC]">
            Người dùng nói về chúng tôi
          </h2>
          <p className="text-xl md:text-2xl mt-4 text-gray-600 max-w-2xl mx-auto">
            Những trải nghiệm chân thực từ học viên sử dụng AI hỗ trợ học tập
          </p>
        </div>

        <Carousel
          autoplay
          dots={true}
          autoplaySpeed={5000}
          slidesToShow={3}
          responsive={[
            { breakpoint: 1024, settings: { slidesToShow: 2 } },
            { breakpoint: 640, settings: { slidesToShow: 1 } },
          ]}
        >
          {reviews.map((review, index) => (
            <div key={index} className="px-4 py-6 flex justify-center">
              <div className="relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-500 w-full max-w-sm group">
                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-[#0E7490] to-[#06B6D4] rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition duration-500" />

                <div className="relative p-8 flex flex-col items-center z-10">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md mb-4 transition-transform duration-500 group-hover:scale-105"
                  />
                  <h4 className="text-xl font-semibold text-gray-800 mb-1">
                    {review.name}
                  </h4>
                  <p className="text-sm text-[#0E7490] font-medium italic mb-4">
                    {review.course}
                  </p>
                  <p className="text-gray-600 text-center leading-relaxed mb-6 min-h-[100px]">
                    {review.review}
                  </p>
                  <div className="flex space-x-1 text-yellow-400 text-lg">
                    {'★'.repeat(review.rating)}
                    {'☆'.repeat(5 - review.rating)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  )
}

export default Content3
