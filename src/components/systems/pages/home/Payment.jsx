import { Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { axiosApi } from '../../../../network/api/api'
import { useGetProfileQuery } from '../../../../network/api/authen'

export default function Payment() {
  const { data } = useGetProfileQuery()
  const navigate = useNavigate()
  const [plans, setPlans] = useState([])

  useEffect(() => {
    getPricingPayment()
  }, [])

  const getPricingPayment = async () => {
    try {
      const response = await axiosApi.pricingGet()
      if (response && Array.isArray(response)) {
        const plansWithFeatures = response.map((plan) => {
          let features = []
          if (plan.name === 'Free') {
            features = [
              'Tóm tắt văn bản cơ bản',
              'Tóm tắt 10 bài/ngày',
              'Tạo 1 bộ câu hỏi',
              'Giới hạn độ dài video dưới 15 phút',
              'Không hỗ trợ tải xuống file',
            ]
          } else if (plan.name === 'Vip') {
            features = [
              'Tóm tắt không giới hạn số lượng & thời lượng',
              'Tạo bộ câu hỏi không giới hạn',
              'Hỗ trợ ưu tiên qua email',
              'Tải xuống file PDF/Word',
              'Không có quảng cáo',
              'Phân tích nội dung nâng cao',
            ]
          } else if (plan.name === 'Doanh nghiệp') {
            features = [
              'Tích hợp tùy chỉnh API & hệ thống',
              'Quản lý tài khoản chuyên dụng',
              'Hỗ trợ trực tiếp qua điện thoại 24/7',
              'Báo cáo & thống kê chi tiết',
              'Phân quyền người dùng & quản lý nhóm',
              'Đào tạo và onboarding cho đội nhóm',
            ]
          }
          return { ...plan, features }
        })
        setPlans(plansWithFeatures)
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Lỗi tải dữ liệu'
      toast.error(errorMessage)
    }
  }

  const onSubmit = async (amount) => {
    if (!data?._id) {
      toast.error('Bạn phải đăng nhập tài khoản!')
      return
    }
    if (data?.package !== 'free') {
      toast.error('Bạn đã có gói dịch vụ. Không thể mua thêm.')
      return
    }

    if (amount === 0) {
      navigate('/sign-up')
      return
    }

    try {
      const response = await axiosApi.paymentAccount({
        amount,
        userId: data._id,
      })

      if (response?.paymentUrl) {
        window.location.href = response.paymentUrl
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message
      toast.error(
        errorMessage ?? 'Nâng cấp tài khoản thất bại, vui lòng thử lại.',
      )
    }
  }

  return (
    <div className="py-20 bg-gradient-to-b from-neutral-100 via-white to-neutral-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center mb-16 text-primaryColor dark:text-white">
          Chọn Gói Cước Cho Tài Khoản
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {plans.map((plan, index) => {
            const amount = plan.price
            const isFeatured = index === 1

            return (
              <div
                key={index}
                className={`relative p-8 rounded-3xl border transition-all duration-500 group overflow-hidden transform hover:scale-[1.03]
                  ${
                    isFeatured
                      ? 'bg-gradient-to-br from-[#7C3AED] to-[#A78BFA] text-white shadow-2xl'
                      : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-white border-gray-200 dark:border-gray-700 shadow-md'
                  }`}
              >
                {/* Ribbon Tag */}
                {isFeatured && (
                  <div className="absolute top-4 right-4 z-10 flex items-center space-x-1 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow-md animate-bounce">
                    <svg
                      className="w-4 h-4 text-yellow-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.122-6.545L.487 6.91l6.562-.955L10 0l2.951 5.955 6.562.955-4.757 4.635 1.122 6.545z" />
                    </svg>
                    <span>Phổ biến</span>
                  </div>
                )}

                <div className="relative z-0 flex flex-col h-full">
                  <h3
                    className={`text-2xl font-bold mb-4 ${
                      isFeatured
                        ? 'text-white'
                        : 'text-primaryColor dark:text-primaryDark'
                    }`}
                  >
                    {plan.name}
                  </h3>

                  <p
                    className={`text-5xl font-extrabold mb-6 ${
                      isFeatured
                        ? 'text-white'
                        : 'text-gray-900 dark:text-white'
                    }`}
                  >
                    {plan.price.toLocaleString()} VND
                    <span
                      className={`text-sm font-medium block mt-2 ${
                        isFeatured
                          ? 'text-purple-200'
                          : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      /tháng
                    </span>
                  </p>

                  <ul className="mb-8 space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center text-sm md:text-base"
                      >
                        <Check
                          className={`h-5 w-5 mr-3 ${
                            isFeatured
                              ? 'text-green-200'
                              : 'text-green-500 dark:text-green-400'
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => onSubmit(amount)}
                    className={`w-full mt-auto py-3 px-4 rounded-xl font-semibold transition-all duration-300 ease-in-out group-hover:scale-105
                      ${
                        isFeatured
                          ? 'bg-white text-primaryColor hover:bg-purple-200'
                          : 'bg-primaryColor text-white hover:bg-purple-600 dark:bg-primaryDark dark:hover:bg-purple-600'
                      }`}
                  >
                    {index === 0 ? 'Bắt đầu' : 'Đăng ký'}
                  </button>
                </div>

                {isFeatured && (
                  <div className="absolute inset-0 rounded-3xl border-4 border-yellow-400 opacity-10 animate-pulse pointer-events-none" />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
