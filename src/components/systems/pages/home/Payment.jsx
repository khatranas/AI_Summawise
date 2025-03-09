import { axiosApi } from "../../../../network/api/api";
import { useGetProfileQuery } from "../../../../network/api/authen";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";

export default function Payment() {
    const { data } = useGetProfileQuery();
    const navigate = useNavigate();
    const [plans, setPlans] = useState([]);

    useEffect(() => {
        getPricingPayment();
    }, []);

    const getPricingPayment = async () => {
        try {
            const response = await axiosApi.pricingGet();
            if (response && Array.isArray(response)) {
                const plansWithFeatures = response.map((plan) => {
                    let features = [];
                    if (plan.name === "Explorer") {
                        features = [
                            "Tóm tắt văn bản",
                            "Tóm tắt 10 bài/ngày",
                            "Tạo 1 bộ câu hỏi",
                        ];
                    } else if (plan.name === "Elite") {
                        features = [
                            "Tóm tắt không giới hạn",
                            "Tạo bộ câu hỏi không giới hạn",
                            "Hỗ trợ ưu tiên",
                        ];
                    } else if (plan.name === "Enterprise Plus") {
                        features = [
                            "Tích hợp tùy chỉnh",
                            "Quản lý tài khoản chuyên dụng",
                            "Hỗ trợ qua điện thoại 24/7",
                        ];
                    }
                    return { ...plan, features };
                });
                setPlans(plansWithFeatures);
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || "Lỗi tải dữ liệu";
            toast.error(errorMessage);
        }
    };

    const onSubmit = async (amount) => {
        if (!data?._id) {
            toast.error("Bạn phải đăng nhập tài khoản!");
            return;
        }
        if (data?.package !== "free") {
            toast.error("Bạn đã có gói dịch vụ. Không thể mua thêm.");
            return;
        }

        if (amount === 0) {
            navigate("/sign-up");
            return;
        }

        try {
            const response = await axiosApi.paymentAccount({
                amount,
                userId: data._id,
            });

            if (response?.paymentUrl) {
                window.location.href = response.paymentUrl;
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message;
            toast.error(errorMessage ?? "Nâng cấp tài khoản thất bại, vui lòng thử lại.");
        }
    };

    return (
        <div className="py-20 bg-neutral-100">
            <div className="container mx-auto">
                <h2 className="text-3xl font-bold text-center mb-10">
                    CHỌN GÓI CƯỚC CHO TÀI KHOẢN CỦA BẠN
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => {
                        const amount = plan.price;

                        return (
                            <div
                                key={index}
                                className="bg-white p-8 rounded-lg shadow-md"
                            >
                                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                                <p className="text-4xl font-bold mb-6">
                                    {plan.price.toLocaleString()} VND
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
                                    onClick={() => onSubmit(amount)}
                                    className={`w-full py-2 px-4 rounded-lg transition-colors duration-300 border border-primaryColor ${index === 1
                                        ? "bg-primaryColor text-white hover:bg-white hover:text-primaryColor"
                                        : "bg-white text-primaryColor hover:bg-primaryColor hover:text-white"
                                        }`}
                                >
                                    {index === 0 ? "Bắt đầu" : "Đăng ký"}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}