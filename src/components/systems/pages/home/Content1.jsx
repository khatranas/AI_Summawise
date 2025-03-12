import bg from '../../../../assets/img/bg.webp'

export const Content1 = () => {
    return (
        <div className="flex flex-col md:flex-row items-center gap-10 p-10 md:p-20 md:px-36 bg-white dark:bg-gray-900 transition-colors duration-300">
            {/* Text Section */}
            <div className="p-6 md:p-10 flex-1 text-center italic">
                <h2 className="text-5xl md:text-7xl font-bold text-primaryColor dark:text-yellow-400 transition-colors duration-300">
                    Về Chúng Tôi
                </h2>

                <ul className="mt-10 text-lg md:text-xl text-left leading-relaxed text-gray-700 dark:text-gray-300 list-disc ml-6 space-y-4">
                    <li>
                        Tóm tắt văn bản và tạo câu hỏi ôn tập bằng AI là một cách đổi mới để nâng cao khả năng sử dụng tài liệu.
                    </li>
                    <li>
                        Bằng cách tận dụng khả năng xử lý ngôn ngữ tự nhiên, AI có thể chắt lọc thông tin phức tạp thành những bản tóm tắt ngắn gọn, giúp người xem dễ dàng nắm bắt các khái niệm chính hơn.
                    </li>
                    <li>
                        Ngoài ra, công nghệ có thể hình thành các câu hỏi sâu sắc nhằm khuyến khích tư duy phê phán, đảm bảo sự hiểu biết sâu sắc hơn về tài liệu. Cách tiếp cận này không chỉ giúp việc sử dụng tài liệu hiệu quả hơn mà còn thu hút người dùng theo cách năng động và dễ sử dụng nhất.
                    </li>
                </ul>
            </div>

            {/* Image Section */}
            <div className="flex-1">
                <img
                    src={bg}
                    alt="Về chúng tôi"
                    className="rounded-2xl shadow-xl w-full object-cover border border-gray-200 dark:border-gray-700 transition-all duration-300"
                />
            </div>
        </div>
    )
}
