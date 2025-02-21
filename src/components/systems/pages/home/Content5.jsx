import { useNavigate } from "react-router-dom"
import { ArrowRight } from "lucide-react"

export default function Content5() {
    const navigate = useNavigate()

    return (
        <div className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-pattern opacity-10"></div>
            <div className="container mx-auto text-center relative z-10 px-4">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                    Bạn đã sẵn sàng tối ưu hóa việc sử dụng tài liệu của mình chưa?
                </h2>
                <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-gray-100">
                    Tham gia cùng SummaWise để tăng cường năng suất làm việc và tiết kiệm thời gian quý báu của bạn.
                </p>
                <button
                    className="px-8 py-4 bg-white text-primary text-lg font-semibold rounded-full 
                               hover:bg-gray-100 transition-all duration-300 ease-in-out 
                               transform hover:scale-105 focus:outline-none focus:ring-2 
                               focus:ring-offset-2 focus:ring-offset-primary focus:ring-white
                               shadow-lg flex items-center justify-center mx-auto"
                    onClick={() => navigate("/login")}
                >
                    Bắt đầu dùng thử miễn phí
                    <ArrowRight className="ml-2 h-5 w-5" />
                </button>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-white opacity-10"></div>
        </div>
    )
}

