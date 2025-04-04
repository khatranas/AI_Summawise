import { motion } from 'framer-motion'
import bg from '../../../../assets/img/bg.webp'

export const Content1 = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center gap-10 px-6 py-16 md:px-36 bg-white dark:bg-gray-900 transition-colors duration-300 font-sans relative overflow-hidden">
      {/* Vòng tròn blur động */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
        }}
        className="absolute -top-20 -left-20 w-72 h-72 bg-[#0E7490]/20 rounded-full blur-3xl dark:bg-[#06B6D4]/30 z-0"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
        }}
        className="absolute -bottom-20 -right-20 w-72 h-72 bg-[#0E7490]/20 rounded-full blur-3xl dark:bg-[#06B6D4]/30 z-0"
      />

      {/* Nội dung bên trái */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        viewport={{ once: false, amount: 0.3 }}
        className="relative z-10 p-6 md:p-10 flex-1 text-center md:text-left space-y-8"
      >
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-[#0E7490] to-[#06B6D4] text-transparent bg-clip-text tracking-wide"
        >
          Về Chúng Tôi
        </motion.h2>

        <div className="text-lg md:text-xl leading-relaxed text-gray-700 dark:text-gray-300">
          Chúng tôi là một đội ngũ sáng tạo, đam mê công nghệ và AI, với sứ mệnh
          mang đến những giải pháp tiên tiến giúp tối ưu hóa việc học và tiếp
          thu kiến thức. Bằng cách sử dụng trí tuệ nhân tạo, chúng tôi tạo ra
          những công cụ mạnh mẽ để giúp người dùng tóm tắt tài liệu và tạo ra
          các câu hỏi ôn tập một cách hiệu quả, dễ hiểu. Chúng tôi tin rằng việc
          sử dụng công nghệ AI trong giáo dục có thể giúp người học tiết kiệm
          thời gian và nâng cao hiệu quả học tập, đồng thời khuyến khích tư duy
          phản biện và sáng tạo. Chúng tôi đặc biệt chú trọng vào việc đơn giản
          hóa các khái niệm phức tạp, giúp người học dễ dàng nắm bắt thông tin
          cốt lõi mà không bị choáng ngợp. Với những sản phẩm sáng tạo và công
          nghệ tiên tiến, chúng tôi hy vọng có thể góp phần thay đổi cách thức
          học tập truyền thống, tạo ra những trải nghiệm học tập hấp dẫn và hiệu
          quả hơn cho cộng đồng.
        </div>
      </motion.div>

      {/* Hình ảnh bên phải */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        viewport={{ once: false, amount: 0.3 }}
        className="relative z-10 flex-1 flex justify-center items-center"
      >
        <motion.div
          whileHover={{ scale: 1.05, rotate: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="overflow-hidden rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 transform hover:scale-105 transition-transform"
        >
          <motion.img
            src={bg}
            alt="Về chúng tôi"
            className="w-full h-full object-cover transition-all duration-500"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
