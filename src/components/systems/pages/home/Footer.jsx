import logo from "../../../../assets/image/sumawise.png";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-10">
            <div className="container mx-auto px-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div>
                    <div className="flex items-center mb-4">
                        <img src={logo} alt="Logo" className="w-12 h-12" />
                        <div className="ml-3">
                            <strong className="text-xl">Summawise</strong>
                            <p className="text-sm text-gray-400">Học tập cùng AI</p>
                        </div>
                    </div>
                    <p className="mb-2"><i className="bi-globe mr-2"></i><a href="#" className="text-gray-400 hover:text-white">www.summawise.com</a></p>
                    <p className="mb-2"><i className="bi-telephone mr-2"></i><a href="tel:0123-456-789" className="text-gray-400 hover:text-white">0123-456-789</a></p>
                    <p><i className="bi-envelope mr-2"></i><a href="mailto:info@summawise.com" className="text-gray-400 hover:text-white">info@summawise.com</a></p>
                </div>

                <div>
                    <h6 className="text-lg font-semibold mb-4">Về chúng tôi</h6>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-400 hover:text-white">Giới thiệu</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-white">Blog</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-white">Liên hệ</a></li>
                    </ul>
                </div>

                <div>
                    <h6 className="text-lg font-semibold mb-4">Tiện ích</h6>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-400 hover:text-white">Tóm tắt văn bản</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-white">Tạo câu hỏi trắc nghiệm</a></li>
                        <li><a href="#" className="text-gray-400 hover:text-white">Công cụ học tập AI</a></li>
                    </ul>
                </div>

                <div>
                    <h6 className="text-lg font-semibold mb-4">Nhận thông báo</h6>
                    <p className="text-gray-400 mb-4">Cập nhật nhanh chóng các công cụ học tập AI mới nhất</p>
                    <div className="flex border border-gray-500 rounded-md overflow-hidden">
                        <input type="email" placeholder="nhập email của bạn" className="flex-1 p-2 bg-gray-800 text-white outline-none" />
                        <button className="bg-blue-600 px-4 py-2"><i className="bi-send"></i></button>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col items-center text-center text-gray-400 text-sm">
                <p>Bản quyền © Summawise 2025</p>
                <div className="flex justify-center space-x-4 mt-2">
                    <a href="#" className="hover:text-white">Chính sách bảo mật</a>
                    <span>|</span>
                    <a href="#" className="hover:text-white">Điều khoản sử dụng</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
