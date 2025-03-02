import { useNavigate } from "react-router-dom"
import logo from "../../../../assets/image/sumawise.png"
import { Globe, Phone, Mail } from "lucide-react"

const Footer = () => {
    const navigate = useNavigate()
    const year = new Date().getFullYear();

    return (
        <footer className="bg-gradient-to-b from-white to-gray-100 text-gray-600">
            <div className="border-t border-primaryColor mx-auto px-16 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center">
                            <img src={logo || "/placeholder.svg"} alt="Logo" className="w-12 h-12 mr-2" />
                            <div>
                                <h3 className="text-xl font-bold text-primaryColor">Summawise</h3>
                                <p className="text-sm text-gray-500">Tiết kiệm hơn với AI</p>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <a
                                href="#"
                                className="flex items-center text-gray-500 hover:text-primaryColor transition-colors duration-300"
                            >
                                <Globe className="w-5 h-5 mr-2" />
                                www.summawise.com
                            </a>
                            <a
                                href="tel:0845089756"
                                className="flex items-center text-gray-500 hover:text-primaryColor transition-colors duration-300"
                            >
                                <Phone className="w-5 h-5 mr-2" />
                                0845089756
                            </a>
                            <a
                                href="mailto:info@summawise.com"
                                className="flex items-center text-gray-500 hover:text-primaryColor transition-colors duration-300"
                            >
                                <Mail className="w-5 h-5 mr-2" />
                                info@summawise.com
                            </a>
                        </div>
                    </div>

                    <div>
                        <h6 className="text-lg font-semibold mb-4 text-primaryColor">Về chúng tôi</h6>
                        <ul className="space-y-2">
                            {["Giới thiệu", "Blog", "Liên hệ"].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-gray-500 hover:text-primaryColor transition-colors duration-300">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h6 className="text-lg font-semibold mb-4 text-primaryColor">Tiện ích</h6>
                        <ul className="space-y-2">
                            {[
                                { name: "Tóm tắt văn bản", href: "/summaryText" },
                                { name: "Tạo câu hỏi trắc nghiệm", href: "#" },
                                { name: "Công cụ bằng AI", href: "#" },
                            ].map((item) => (
                                <li key={item.name}>
                                    <a href={item.href} className="text-gray-500 hover:text-primaryColor transition-colors duration-300">
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h6 className="text-lg font-semibold mb-4 text-primaryColor">Nhận thông báo</h6>
                        <p className="text-gray-500 mb-4">Cập nhật nhanh chóng các thông tin mới nhất từ Summawise</p>
                        <button
                            onClick={() => navigate("/sign-up")}
                            className="px-8 py-2 text-white bg-primaryColor rounded-md hover:bg-white hover:text-primaryColor hover:border hover:border-primaryColor"
                        >
                            Đăng ký
                        </button>
                    </div>
                </div>
            </div>

            <div className="border-t border-primaryColor py-6">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 text-sm">Bản quyền thuộc &copy; Summawise {year}</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        {["Facebook", "Twitter", "Instagram"].map((social) => (
                            <a key={social} href="#" className="text-gray-400 hover:text-primaryColor transition-colors duration-300">
                                {social}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer

