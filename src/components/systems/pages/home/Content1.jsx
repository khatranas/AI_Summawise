import React from 'react'
import bg from '../../../../assets/img/bg.webp'

export const Content1 = () => {
    return (
        <div className='flex gap-10 p-20 font-serif'>
            <div className="flex flex-col items-center justify-center text-center">
                <div className="text-4xl text-primaryColor">Về Chúng Tôi</div>
                <div className="mt-10 text-center">
                    Tóm tắt văn bản và tạo câu hỏi ôn tập bằng AI là một cách đổi mới để nâng cao khả năng sử dụng tài liệu. Bằng cách tận dụng khả năng xử lý ngôn ngữ tự nhiên, AI có thể chắt lọc thông tin phức tạp thành những bản tóm tắt ngắn gọn, giúp người xem dễ dàng nắm bắt các khái niệm chính hơn. Ngoài ra, công nghệ có thể hình thành các câu hỏi sâu sắc nhằm khuyến khích tư duy phê phán, đảm bảo sự hiểu biết sâu sắc hơn về tài liệu. Cách tiếp cận này không chỉ giúp việc sử dụng tài liệu hiệu quả hơn mà còn thu hút người dùng theo cách năng động và dễ sử dụng nhất.
                </div>
            </div>
            <img src={bg} alt="img" className='rounded-2xl w-[50%]' />
        </div>
    )
}
