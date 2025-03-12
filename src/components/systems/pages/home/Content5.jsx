import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Content5() {
    const navigate = useNavigate();

    return (
        <div className="py-20 bg-gradient-to-r from-primary to-primary-dark text-black dark:text-white relative overflow-hidden transition-colors duration-300">
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-radial from-primary to-white dark:from-primary-dark dark:to-gray-900 opacity-20"></div>

            <div className="container mx-auto text-center relative z-10 px-4">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                    Bạn đã sẵn sàng tối ưu hóa việc sử dụng tài liệu của mình chưa?
                </h2>

                <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-black dark:text-gray-300">
                    Tham gia cùng SummaWise để tăng cường năng suất làm việc và tiết kiệm
                    thời gian quý báu của bạn.
                </p>

                <button
                    className="px-8 py-4 bg-white dark:bg-yellow-400 text-primary dark:text-gray-900 text-lg font-semibold rounded-full 
                     hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-yellow-400 transition-all duration-300 ease-in-out 
                     transform hover:scale-105 focus:outline-none focus:ring-2 
                     focus:ring-offset-2 focus:ring-offset-primary focus:ring-white
                     shadow-lg flex items-center justify-center mx-auto"
                    onClick={() => navigate("/login")}
                >
                    Bắt đầu dùng thử miễn phí
                    <ArrowRight className="ml-2 h-5 w-5" />
                </button>
            </div>
        </div>
    );
}
