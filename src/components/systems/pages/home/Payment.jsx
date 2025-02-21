import { Button } from "antd"
import { Check } from "lucide-react"

const plans = [
    {
        name: "Free",
        price: "$9",
        features: [
            "Tóm tắt văn bản",
            "Tóm tắt 10 bài/ngày",
            "Tạo 1 bộ câu hỏi",
        ],
    },
    {
        name: "Vip",
        price: "$29",
        features: [
            "Tóm tắt không giới hạn",
            "Tạo bộ câu hỏi không giới hạn",
            "Hỗ trợ ưu tiên",
        ],
    },
    {
        name: "Doanh nghiệp",
        price: "Tùy chỉnh",
        features: [
            "Tích hợp tùy chỉnh",
            "Quản lý tài khoản chuyên dụng",
            "Hỗ trợ qua điện thoại 24/7",
        ],
    },
]

export default function Payment() {
    return (
        <div className="py-20 bg-neutral-200">
            <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">
                    Chọn Gói Cước Cho Tài Khoản Của Bạn
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-lg shadow-md"
                        >
                            <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                            <p className="text-4xl font-bold mb-6">
                                {plan.price}
                                <span className="text-sm font-normal text-gray-500">
                                    /tháng
                                </span>
                            </p>
                            <ul className="mb-8">
                                {plan.features.map((feature, featureIndex) => (
                                    <li
                                        key={featureIndex}
                                        className="flex items-center mb-2"
                                    >
                                        <Check className="h-5 w-5 text-green-500 mr-2" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <button
                                className={`w-full py-2 px-4 rounded-lg transition-colors duration-300 border border-primaryColor ${index === 1
                                    ? "bg-primaryColor text-white hover:bg-white hover:text-primaryColor"
                                    : "bg-white text-primaryColor hover:bg-primaryColor hover:text-white"
                                    }`}
                            >
                                {index === 2 ? "Đăng ký" : "Bắt đầu"}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
