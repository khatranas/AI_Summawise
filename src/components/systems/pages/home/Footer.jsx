import logo from "../../../../assets/image/sumawise.png";

const Footer = () => {
    return (
        <footer className="bg-white text-primaryColor border-t-4 border-primaryColor">
            <div className="container mx-auto px-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8  py-10">
                <div>
                    <div className="flex items-center mb-4">
                        <img src={logo} alt="Logo" className="w-12 h-12" />
                        <div className="ml-3">
                            <strong className="text-xl">Summawise</strong>
                            <p className="text-sm text-gray-500">Tiết kiệm hơn với AI</p>
                        </div>
                    </div>
                    <p className="mb-2"><i className="bi-globe mr-2"></i><a href="#" className="text-gray-500 hover:text-primaryColor">www.summawise.com</a></p>
                    <p className="mb-2"><i className="bi-telephone mr-2"></i><a href="tel:0123-456-789" className="text-gray-500 hover:text-primaryColor">0845089756</a></p>
                    <p><i className="bi-envelope mr-2"></i><a href="mailto:info@summawise.com" className="text-gray-500 hover:text-primaryColor">info@summawise.com</a></p>
                </div>

                <div>
                    <h6 className="text-lg font-semibold mb-4">Về chúng tôi</h6>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-500 hover:text-primaryColor">Giới thiệu</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-primaryColor">Blog</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-primaryColor">Liên hệ</a></li>
                    </ul>
                </div>

                <div>
                    <h6 className="text-lg font-semibold mb-4">Tiện ích</h6>
                    <ul className="space-y-2">
                        <li><a href="/summaryText" className="text-gray-500 hover:text-primaryColor">Tóm tắt văn bản</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-primaryColor">Tạo câu hỏi trắc nghiệm</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-primaryColor">Công cụ bằng AI</a></li>
                    </ul>
                </div>

                <div>
                    <h6 className="text-lg font-semibold mb-4">Nhận thông báo</h6>
                    <p className="text-gray-500 mb-4">Cập nhật nhanh chóng các thông tin mới nhất từ Summawise</p>
                </div>
            </div>

            <div className="border-t-4 border-primaryColor py-3 flex flex-col items-center text-center text-primaryColor text-sm">
                <p>Bản quyền thuộc © Summawise 2025</p>
            </div>
        </footer>
    );
};

export default Footer;
