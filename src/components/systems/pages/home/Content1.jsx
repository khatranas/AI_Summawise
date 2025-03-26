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
          className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-[#0E7490] to-[#06B6D4] text-transparent bg-clip-text"
        >
          Về Chúng Tôi
        </motion.h2>

        <ul className="mt-6 space-y-6 text-lg md:text-xl leading-relaxed text-gray-700 dark:text-gray-300">
          {[
            {
              icon: '✅',
              text: 'Tóm tắt văn bản và tạo câu hỏi ôn tập bằng AI là một cách đổi mới để nâng cao khả năng sử dụng tài liệu.',
            },
            {
              icon: '🧠',
              text: 'Tận dụng AI để chắt lọc thông tin phức tạp thành bản tóm tắt ngắn gọn, giúp người xem nắm bắt khái niệm chính dễ dàng hơn.',
            },
            {
              icon: '🚀',
              text: 'Công nghệ hình thành câu hỏi sâu sắc khuyến khích tư duy phê phán, giúp sử dụng tài liệu hiệu quả và hấp dẫn hơn.',
            },
          ].map((item, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2 + 0.4,
                ease: 'easeOut',
              }}
              viewport={{ once: false, amount: 0.3 }}
              className="flex items-start gap-4 group"
            >
              <span>{item.icon}</span>
              <p>{item.text}</p>
            </motion.li>
          ))}
        </ul>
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
          className="overflow-hidden rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700"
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
